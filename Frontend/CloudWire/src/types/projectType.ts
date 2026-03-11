// implementacja helpers dla ProjectDto, CommentsDto, WorkStagesDto
export enum ProjectStatus {
  Planned = 0,
  InProgress = 1,
  Completed = 2,
  OnHold = 3,
  Cancelled = 4,
}
export enum CommentStatus {
  Open = 0,
  Resolved = 1,
  Closed = 2,
}

export enum WorkStatus {
  NotStarted = 0,
  InProgress = 1,
  Completed = 2,
  Delayed = 3,
}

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

export interface CommentsDto {
  id: string;
  entityType: CommentStatus;
  entityId: string;
  authorId: string;
  content: string;
  status: CommentStatus;
  createdAt: string;
}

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

export interface ExecutiveDocumentsDto {
  id: string;
  projectId: string;
  documentId: string;
  uploadedAt: string;
  recipientId: string;
}
