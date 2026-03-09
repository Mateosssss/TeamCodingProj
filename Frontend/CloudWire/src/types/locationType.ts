export interface LocalizationDto {
  id: string;
  name: string;
  description: string;
  address: string;
  contactEmail: string;
  contactPhone: string;
  createdAt: string;
}

export interface RoomDto {
  accessToken: string;
  refreshToken: string;
}

export interface LevelsDto {
  accessToken: string;
  refreshToken: string;
}
