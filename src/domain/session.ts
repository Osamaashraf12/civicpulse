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
  // 11 digits. The mock checks it but does not store it.
  phoneNumber: string;
};
