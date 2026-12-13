import { useQueryClient } from "@tanstack/react-query";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { api } from "@/api";
import { setUnauthorizedHandler } from "@/auth/queryClient";
import { tokenStorage } from "@/auth/tokenStorage";
import type {
  LoginInput,
  RegisterInput,
  Session,
  SessionUser,
} from "@/domain/session";

// Keeps the startup screen from flashing past.
const MIN_STARTUP_MS = 1000;

type AuthState =
  | { status: "loading" }
  | { status: "signedOut"; sessionExpired: boolean }
  | { status: "signedIn"; user: SessionUser };

type AuthContextValue = {
  status: AuthState["status"];
  user: SessionUser | null;
  // True after the server rejected the stored session.
  sessionExpired: boolean;
  login: (input: LoginInput) => Promise<void>;
  register: (input: RegisterInput) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const [state, setState] = useState<AuthState>({ status: "loading" });

  const startSession = useCallback(
    async (session: Session) => {
      await tokenStorage.set(session);
      // Nothing cached for another user may survive.
      queryClient.clear();
      setState({ status: "signedIn", user: session.user });
    },
    [queryClient]
  );

  const endSession = useCallback(
    async (sessionExpired: boolean) => {
      // A failed delete must not keep the person signed in.
      await tokenStorage.clear().catch(() => undefined);
      setState({ status: "signedOut", sessionExpired });
      queryClient.clear();
    },
    [queryClient]
  );

  // Read the stored session once, when the app starts.
  useEffect(() => {
    let isActive = true;

    async function restore() {
      const [session] = await Promise.all([
        tokenStorage.get().catch(() => null),
        wait(MIN_STARTUP_MS),
      ]);

      if (isActive) {
        setState(
          session === null
            ? { status: "signedOut", sessionExpired: false }
            : { status: "signedIn", user: session.user }
        );
      }
    }

    void restore();

    return () => {
      isActive = false;
    };
  }, []);

  // Only a signed-in session can expire.
  useEffect(() => {
    if (state.status !== "signedIn") {
      return undefined;
    }

    return setUnauthorizedHandler(() => {
      void endSession(true);
    });
  }, [state.status, endSession]);

  const value = useMemo<AuthContextValue>(
    () => ({
      status: state.status,
      user: state.status === "signedIn" ? state.user : null,
      sessionExpired:
        state.status === "signedOut" && state.sessionExpired,

      async login(input) {
        await startSession(await api.auth.login(input));
      },

      async register(input) {
        await startSession(await api.auth.register(input));
      },

      async logout() {
        // The local session ends even when the server can't be reached.
        await api.auth.logout().catch(() => undefined);
        await endSession(false);
      },
    }),
    [state, startSession, endSession]
  );

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const value = useContext(AuthContext);

  if (value === null) {
    throw new Error("useAuth must be used inside AuthProvider.");
  }

  return value;
}
