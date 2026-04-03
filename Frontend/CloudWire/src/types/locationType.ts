export interface LocalizationDto {
  id: string;
  name: string | null;
  description: string | null;
  address: string | null;
  city: string | null;
  contactEmail: string | null;
  contactPhone: string | null;
  createdAt: string;
}

export interface RoomDto {
  id: string;
  levelId: string;
  number: string;
  technicalName?: string;
  technicalCode?: string;
  outletCount: number;
  coordinatesOnPlan?: string;
  documentation?: string;
  installationWorkDescription?: string;
  roomPhotoId?: string;
}

export interface LevelsDto {
  id: string;
  projectId: string;
  levelNumber: number;
  technicalDescription: string | null;
  cableType: string | null;
  nvp: string | null;
  levelPlanFileAttachmentId?: string;
  createdAt: string;
}

export interface CreateLevelsDto {
  projectId: string;
  levelNumber: number;
  technicalDescription: string | null;
  cableType: string | null;
  nvp: string | null;
  levelPlanFileAttachmentId?: File;
  createdAt: string;
}

export interface CreateLocalizationDto {
  name: string | null;
  description: string | null;
  address: string | null;
  city: string | null;
  contactEmail: string | null;
  contactPhone: string | null;
}

export interface CreateRoomDto {
  levelId: string;
  number: string;
  technicalName?: string;
  technicalCode?: string;
  outletCount: number;
  coordinatesOnPlan?: string;
  documentation?: string;
  installationWorkDescription?: string;
  roomPhoto?: File;
}
