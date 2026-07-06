export type TaskType = "image" | "audio" | "text" | "unknown";

export type TaskStatus = | "todo" | "in_progress" | "done" | "blocked";

export interface Assignee {
    id: string;
    name: string
}

export interface Task {
    id: string;
    title: string;
    type: TaskType;
    status: TaskStatus;
    assignee: Assignee | null;
    annotationCount: number;
    updatedAt: string;
    summary: string;
    meta?: Record<string, unknown>;
}