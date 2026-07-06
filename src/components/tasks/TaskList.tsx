"use client";

import { Task, TaskStatus } from "@/types/task";

interface Props {
    tasks: Task[];
    selectedTaskId?: string | null;
    onSelect: (id: string) => void;
}

const getStatusColor = (status: TaskStatus) => {
    switch (status) {
        case "todo":
            return "bg-gray-100 text-gray-800 dark:bg-zinc-800 dark:text-zinc-300";
        case "in_progress":
            return "bg-yellow-100 text-yellow-800 dark:bg-amber-950/30 dark:text-amber-300";
        case "done":
            return "bg-green-100 text-green-800 dark:bg-emerald-950/30 dark:text-emerald-300";
        case "blocked":
            return "bg-red-100 text-red-800 dark:bg-rose-950/30 dark:text-rose-300";
        default:
            return "bg-gray-100 text-gray-800 dark:bg-zinc-800 dark:text-zinc-300";
    }
};

export default function TaskList({
    tasks,
    selectedTaskId,
    onSelect,
}: Props) {
    if (tasks.length === 0) {
        return (
            <div className="p-8 text-center border border-dashed border-gray-300 dark:border-zinc-800 rounded text-gray-500 dark:text-zinc-400">
                No tasks available.
            </div>
        );
    }

    return (
        <div className="space-y-3">
            {tasks.map((task) => {
                const isSelected = task.id === selectedTaskId;
                return (
                    <div
                        key={task.id}
                        onClick={() => onSelect(task.id)}
                        className={`p-4 border rounded cursor-pointer transition-colors ${
                            isSelected
                                ? "bg-blue-50 border-blue-500 dark:bg-blue-950/20 dark:border-blue-500/80"
                                : "bg-white border-gray-200 dark:bg-zinc-900 dark:border-zinc-800 hover:bg-gray-50 dark:hover:bg-zinc-800/40"
                        }`}
                    >
                        <div className="flex items-start justify-between gap-4">
                            <h3 className="font-bold text-gray-900 dark:text-white">{task.title}</h3>
                            <span className={`px-2 py-0.5 text-xs font-semibold rounded ${getStatusColor(task.status)}`}>
                                {task.status.replace("_", " ")}
                            </span>
                        </div>

                        <div className="flex items-center justify-between mt-3 text-xs text-gray-500 dark:text-zinc-400">
                            <div>
                                <span className="capitalize mr-3">Type: {task.type}</span>
                                <span>Annotations: {task.annotationCount}</span>
                            </div>
                            <span>
                                {new Date(task.updatedAt).toLocaleDateString()}
                            </span>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

