export type User = {
  uid: string;
  displayName?: string;
  customClaims?:{
    scopes: string[]
  }
  email: string;
  emailVerified: boolean;
  disabled: boolean;
  metadata: {
    lastSignInTime: string;
    creationTime: string;
    lastRefreshTime: string;
  },
  passwordHash: string;
  passwordSalt: string;
  tokensValidAfterTime: string;
  providerData: [
    {
      uid: string;
      email: string;
      providerId: string;
    }
  ]
}

export type ProfileResponseType = {
  success: boolean;
  user: User;
  error: null | string;
}