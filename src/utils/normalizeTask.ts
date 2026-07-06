import { Task, TaskStatus, TaskType } from "@/types/task";

type RawTask = Record<string, any>;

const normalizeStatus = (status: string): TaskStatus => {

    const s = status?.toLowerCase();

    if (["todo"].includes(s)) return "todo";

    if (["inprogress", "in_progress", "progress"].includes(s)) return "in_progress";

    if (["done", "completed", "qa"].includes(s)) return "done";

    if (["blocked", "onhold"].includes(s)) return "blocked";

    return "todo";

}

const normalizeType = (type: string): TaskType => {
    const t = type?.toLowerCase();

    if (["image", "audio", "text"].includes(t)) {
        return t as TaskType;
    }

    return "unknown";
};

const normalizeDate = (value: string): string => {
    if (typeof (value) === "number") {
        return new Date(value).toISOString();
    }

    return new Date(value).toISOString();
}

export const normalizeTask = (raw: RawTask): Task => {
    return {
        id: String(raw.id),
        title: String(raw.title ?? "Untitled Task"),
        type: normalizeType(raw.type),
        status: normalizeStatus(raw.status),
        assignee: raw.assignee ?? null,
        annotationCount: Number(raw.annotationCount ?? 0),
        updatedAt: normalizeDate(raw.updatedAt),
        meta: raw.meta ?? {},
    };
};