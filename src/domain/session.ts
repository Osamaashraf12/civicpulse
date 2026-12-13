export type SessionUser = {
  id: string;
  name: string;
  email: string;
};

export type Session = {
  token: string;
  user: SessionUser;
};

export type LoginInput = {
  email: string;
  password: string;
};

export type RegisterInput = {
  name: string;
  email: string;
  password: string;
  // Needed by the real backend. The mock ignores it.
  phoneNumber?: string;
};
