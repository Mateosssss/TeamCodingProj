export enum OutletType {
  Electrical = 0,
  Data = 1,
  Telephone = 2,
  Other = 3,
}

export enum OutletStatus {
  Active = 0,
  Inactive = 1,
  UnderMaintenance = 2,
}

export interface NetworkRackDto {
  id: string;
  projectId: string;
  model?: string;
  size?: string;
  location?: string;
  frontViewImageId?: string;
  sideViewImageId?: string;
  rearViewImageId?: string;
  installationDate: string;
}

export interface RackPanelDto {
  id: string;
  networkRackId: string;
  type?: string;
  portNumber: number;
  position?: string;
}

export interface OutletDto {
  id: string;
  roomId: string;
  serveredById: string;
  technicalName?: string;
  outletCount: number;
  type: OutletType;
  nearPhotoUrl?: string;
  farPhotoUrl?: string;
  documentation?: string;
  status: OutletStatus;
  installationDate: string;
}

export const OutletTypeLabels: Record<OutletType, string> = {
  [OutletType.Electrical]: "Elektroniczny",
  [OutletType.Data]: "Data",
  [OutletType.Telephone]: "Telefon",
  [OutletType.Other]: "Inny",
};

export const OutletStatusLabels: Record<OutletStatus, string> = {
  [OutletStatus.Active]: "Aktywny",
  [OutletStatus.Inactive]: "Nieaktywny",
  [OutletStatus.UnderMaintenance]: "W trakcie konserwacji",
};

export interface CreateNetworkRackDto {
  projectId: string;
  model?: string;
  size?: string;
  location?: string;
  frontViewImageId?: File;
  sideViewImageId?: File;
  rearViewImageId?: File;
  installationDate: string;
}

export interface CreateRackPanelDto {
  networkRackId: string;
  type?: string;
  portNumber: number;
  position?: string;
}

export interface CreateOutletDto {
  roomId: string;
  servedById: string;
  technicalName?: string;
  outletCount: number;
  type: OutletType;
  nearPhotoId?: File;
  farPhotoId?: File;
  documentation?: string;
  status: OutletStatus;
  installationDate: string;
}
