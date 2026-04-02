// TODO: zakutalizować pod nową bazę
// TODO: sprawić czy się z gadza z backend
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
  id: string;
  levelId: string;
  number: number;
  technicalName?: string;
  technicalCode?: string;
  outletCount: number;
  coordinatesOnPlan?: string;
  description?: string;
}

export interface LevelsDto {
  id: string;
  projectId: string;
  levelNumber: number;
  technicalDescription: string;
  cableType: string;
  levelPlanFileAttachmentId?: string;
  createdAt: string;
}

export interface CreateLevelsDto {
  projectId: string;
  levelNumber: string;
  technicalDescription: string;
  cableType: string;
  levelPlanFileAttachmentId?: string;
  createdAt: string;
}

export interface CreateLocalizationDto {
  name: string;
  description: string;
  address: string;
  contactPhone: string;
  contactEmail: string;
}

export interface CreateRoomDto {
  levelId: string;
  number: number;
  technicalName?: string;
  technicalCode?: string;
  outletCount: number;
  coordinatesOnPlan?: string;
  description?: string;
}
