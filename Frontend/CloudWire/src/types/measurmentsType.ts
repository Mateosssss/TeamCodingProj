export enum MeasurementType {
  Correct = 0,
  Incorrect = 1,
  With_Error_Margin = 2,
}

export enum CertificationStatus {
  Pending = 0,
  Approved = 1,
  Rejected = 2,
}

export interface MeasurementDto {
  id: string;
  outletId: string;
  serviceWorkerId: string;
  attachmentId: string;
  type: MeasurementType;
  technicalDetails?: string;
  measuredAt: string;
  certification: CertificationStatus;
}

export const MeasurementTypeLabels: Record<MeasurementType, string> = {
  [MeasurementType.Correct]: "Poprawne",
  [MeasurementType.Incorrect]: "Niepoporawne",
  [MeasurementType.With_Error_Margin]: "Z marginesem błędu",
};

export const CertificationStatusLabels: Record<CertificationStatus, string> = {
  [CertificationStatus.Pending]: "W toku",
  [CertificationStatus.Approved]: "Zatwierdzone",
  [CertificationStatus.Rejected]: "Odrzucone",
};

export interface CreateMeasurmentsDto {
  outletId: string;
  serviceWorkerId: string;
  attachmentId: string;
  type: MeasurementType;
  technicalDetails?: string;
  measuredAt: string;
  certification: CertificationStatus;
}
