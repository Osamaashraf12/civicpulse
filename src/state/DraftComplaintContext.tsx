import {
    createContext,
    useCallback,
    useContext,
    useMemo,
    useState,
    type ReactNode,
} from "react";

import { DEFAULT_CATEGORY } from "@/domain/categoryConfig";
import type { ComplaintCategory, GeoPoint } from "@/domain/complaint";

// Same field names as NewComplaintInput. Location is null until chosen.
export type DraftComplaint = {
  description: string;
  photoUris: string[];
  location: GeoPoint | null;
  category: ComplaintCategory;
};

const EMPTY_DRAFT: DraftComplaint = {
  description: "",
  photoUris: [],
  location: null,
  category: DEFAULT_CATEGORY,
};

type DraftComplaintContextValue = {
  draft: DraftComplaint;
  setDescription: (description: string) => void;
  setPhotoUris: (photoUris: string[]) => void;
  setLocation: (location: GeoPoint | null) => void;
  setCategory: (category: ComplaintCategory) => void;
  resetDraft: () => void;
};

const DraftComplaintContext =
  createContext<DraftComplaintContextValue | null>(null);

type DraftComplaintProviderProps = {
  children: ReactNode;
};

// Keeps the unsent complaint while the person moves between screens.
export function DraftComplaintProvider({
  children,
}: DraftComplaintProviderProps) {
  const [draft, setDraft] = useState<DraftComplaint>(EMPTY_DRAFT);

  const setDescription = useCallback((description: string) => {
    setDraft((current) => ({ ...current, description }));
  }, []);

  const setPhotoUris = useCallback((photoUris: string[]) => {
    setDraft((current) => ({ ...current, photoUris }));
  }, []);

  const setLocation = useCallback((location: GeoPoint | null) => {
    setDraft((current) => ({ ...current, location }));
  }, []);

  const setCategory = useCallback((category: ComplaintCategory) => {
    setDraft((current) => ({ ...current, category }));
  }, []);

  const resetDraft = useCallback(() => {
    setDraft(EMPTY_DRAFT);
  }, []);

  const value = useMemo(
    () => ({
      draft,
      setDescription,
      setPhotoUris,
      setLocation,
      setCategory,
      resetDraft,
    }),
    [draft, setDescription, setPhotoUris, setLocation, setCategory, resetDraft]
  );

  return (
    <DraftComplaintContext.Provider value={value}>
      {children}
    </DraftComplaintContext.Provider>
  );
}

export function useDraftComplaint(): DraftComplaintContextValue {
  const value = useContext(DraftComplaintContext);

  if (value === null) {
    throw new Error(
      "useDraftComplaint must be used inside DraftComplaintProvider."
    );
  }

  return value;
}
