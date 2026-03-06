export interface NetworkRackDto {
  id: string;
  projectId: string;
  model: string;
  size: string;
  location: string;
  frontViewImageId: string;
  sideViewImageId: string;
  rearViewImageId: string;
  installationDate: string;
}

export interface RackPanelDto {
  id: string;
  networkRackId: string;
  type: string;
  portNumber: number;
  position: string;
}

export interface OutletDto {
  id: string;
  roomId: string;
  serveredById: string;
  technicalName: string;
  outletCount: number;
  //  OutletType Type
  nearPhotoId: string;
  farPhotoId: string;
  // OutletStatus Status
  installationDate: string;
}
