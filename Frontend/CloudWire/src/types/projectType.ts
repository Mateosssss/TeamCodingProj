// implementacja helpers dla ProjectDto
export enum ProjectStatus {
  Planned = 0,
  InProgress = 1,
  Completed = 2,
  OnHold = 3,
  Cancelled = 4,
}

// mapper do wyświetlania statusu projektu w kartach i modalach
export const ProjectStatusLabels: Record<ProjectStatus, string> = {
  [ProjectStatus.Planned]: "Planowany",
  [ProjectStatus.InProgress]: "W trakcie",
  [ProjectStatus.Completed]: "Zakończony",
  [ProjectStatus.OnHold]: "Wstrzymany",
  [ProjectStatus.Cancelled]: "Anulowany",
};

// implementacja helpers dla CommentsDto

export enum CommentStatus {
  Open = 0,
  Resolved = 1,
  Closed = 2,
}

// mapper do wyświetlania statusu komentarza w kartach i modalach
export const CommentStatusLabels: Record<CommentStatus, string> = {
  [CommentStatus.Open]: "Otwarty",
  [CommentStatus.Resolved]: "Rozwiązany",
  [CommentStatus.Closed]: "Zamknięty",
};

// implementacja helpers dla WorkStagesDto
export enum WorkStatus {
  NotStarted = 0,
  InProgress = 1,
  Completed = 2,
  Delayed = 3,
}

// mapper do wyświetlania statusu pracy w kartach i modalach
export const WorkStatusLabels: Record<WorkStatus, string> = {
  [WorkStatus.NotStarted]: "Nie rozpoczęty",
  [WorkStatus.InProgress]: "W trakcie",
  [WorkStatus.Completed]: "Zakończony",
  [WorkStatus.Delayed]: "Opóźniony",
};

// ProjectDto
export interface ProjectDto {
  id: string;
  title: string;
  description: string;
  contactPhone: string;
  contactEmail: string;
  status: ProjectStatus;
  managerId: string;
  investorId: string;
  createdId: string;
  locationId: string;
}

// CommentsDto
export interface CommentsDto {
  id: string;
  entityType: CommentStatus;
  entityId: string;
  authorId: string;
  content: string;
  status: CommentStatus;
  createdAt: string;
}

// WorkStagesDto
export interface WorkStagesDto {
  id: string;
  projectId: string;
  stageName: string;
  description: string;
  assignedUserId: string;
  deadline: string;
  status: WorkStatus;
  CompletedAt: string;
  StartedAt: string;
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
  entityType: string;
  entityId: string;
  fileAttachmentId: string;
  uploadedByUserId: string;
  uploadedAt: string;
}
