// implementacja helpers dla ProjectDto
export enum ProjectStatus {
  Planned = 0,
  InProgress = 1,
  Completed = 2,
  OnHold = 3,
  Cancelled = 4,
}
// implementacja helpers dla CommentsDto
export enum CommentStatus {
  Open = 0,
  Resolved = 1,
  Closed = 2,
}
// implementacja helpers dla WorkStagesDto
export enum WorkStatus {
  NotStarted = 0,
  InProgress = 1,
  Completed = 2,
  Delayed = 3,
}

export enum EntityType {
  Outlet = 0,
  Room = 1,
  Floor = 2,
  Stage = 3,
  Project = 4,
}

// ProjectDto
export interface ProjectDto {
  id: string;
  title: string | null;
  description: string | null;
  contactPhone: string | null;
  contactEmail: string | null;
  address: string | null;
  city: string | null;
  client: string | null;
  status: ProjectStatus;
  managerId: string;
  investorId: string;
  createdId: string;
  locationId: string;
}

// CommentsDto
export interface CommentsDto {
  id: string;
  entityType: EntityType;
  entityId: string;
  authorId: string;
  content: string | null;
  status: CommentStatus;
  createdAt: string;
}

// WorkStagesDto
export interface WorkStagesDto {
  id: string;
  projectId: string;
  stageName?: string;
  description?: string;
  assignedUserId: string;
  deadline: string;
  status: WorkStatus;
  CompletedAt?: string;
  StartedAt?: string;
}

// ExecutiveDocumentsDto
export interface ExecutiveDocumentsDto {
  id: string;
  projectId: string;
  documentId: string;
  uploadedAt: string;
  recipientId: string;
}

// AddonsDto
export interface AddonsDto {
  id: string;
  entityType?: string;
  entityId: number;
  fileAttachmentId: string;
  uploadedByUserId: string;
  uploadedAt: string;
}

// mapper do wyświetlania statusu projektu w kartach i modalach
export const ProjectStatusLabels: Record<ProjectStatus, string> = {
  [ProjectStatus.Planned]: "Planowany",
  [ProjectStatus.InProgress]: "W trakcie",
  [ProjectStatus.Completed]: "Zakończony",
  [ProjectStatus.OnHold]: "Wstrzymany",
  [ProjectStatus.Cancelled]: "Anulowany",
};

// mapper do wyświetlania statusu komentarza w kartach i modalach
export const CommentStatusLabels: Record<CommentStatus, string> = {
  [CommentStatus.Open]: "Otwarty",
  [CommentStatus.Resolved]: "Rozwiązany",
  [CommentStatus.Closed]: "Zamknięty",
};

// mapper do wyświetlania statusu pracy w kartach i modalach
export const WorkStatusLabels: Record<WorkStatus, string> = {
  [WorkStatus.NotStarted]: "Nie rozpoczęty",
  [WorkStatus.InProgress]: "W trakcie",
  [WorkStatus.Completed]: "Zakończony",
  [WorkStatus.Delayed]: "Opóźniony",
};

// mapper do wyświetlania statusu typu entity w kartach i modalach
export const EntityTypeLabels: Record<EntityType, string> = {
  [EntityType.Outlet]: "Punkt sprzedaży",
  [EntityType.Room]: "Pomieszczenie",
  [EntityType.Floor]: "Piętro",
  [EntityType.Stage]: "Scena",
  [EntityType.Project]: "Projekt",
};

export interface CreateProjectDto {
  title: string | null;
  description: string | null;
  contactPhone: string | null;
  contactEmail: string | null;
  address: string | null;
  city: string | null;
  client: string | null;
  managerId: string;
  investorId: string;
  locationId: string;
}

export interface CreateCommentsDto {
  entityType: EntityType;
  entityId: string;
  authorId: string;
  content: string | null;
  status: CommentStatus;
}

export interface CreateWorkStagesDto {
  projectId: string;
  stageName: string | null;
  description: string | null;
  assignedUserId: string;
  deadline: string;
  startedAt?: string;
}

export interface CreateExecutiveDocumentsDto {
  projectId: string;
  documentId: string;
  uploadedAt: string;
  recipientId: string;
}

export interface CreateAddonsDto {
  entityType?: string;
  entityId: number;
  fileAttachmentId: string;
  uploadedByUserId: string;
}
