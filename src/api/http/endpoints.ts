export const endpoints = {
  register: "/accounts/register",
  login: "/accounts/login",
  profile: "/accounts/profile",
  myComplaints: "/complaints/mine",
  complaints: "/complaints",
  complaint: (id: string) => `/complaints/${encodeURIComponent(id)}`,
  followups: (id: string) =>
    `/complaint-followups/complaints/${encodeURIComponent(id)}`,

  // Supabase Auth, not the backend. Public values only.
  supabaseRefresh: "/auth/v1/token?grant_type=refresh_token",
} as const;
