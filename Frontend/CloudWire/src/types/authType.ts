export interface UserDtoLogin {
  email: string;
  password: string;
  deviceType: DeviceType;
}

export interface TokenResponseDto {
  accessToken: string;
  refreshToken: string;
  sessionId: string;
}

export interface RefreshTokenRequestDto {
  refreshToken: string;
  sessionId: string;
}

export interface SessionDto {
  sessionId: string;
  userId: string;
  deviceType: DeviceType;
  refreshToken?: string;
  createdAt: string;
  expiresAt: string;
}

export interface ChangePasswordDto {
  userId: string;
  currentPassword: string | null;
  newPassword: string | null;
}

export enum DeviceType {
  Web,
  Mobile,
  Desktop,
}
