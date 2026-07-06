"use client";

import { useEffect, useState } from "react";
import { Task, TaskStatus } from "@/types/task";
import { useTaskSummary } from "@/hooks/useTaskSummary";

interface Props {
    task: Task | null;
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

export default function TaskDetail({ task }: Props) {
    const summary = useTaskSummary(task?.id ?? null);



    if (!task) {
        return (
            <div className="p-6 border border-gray-200 dark:border-zinc-800 rounded bg-gray-50 dark:bg-zinc-900 text-gray-500 dark:text-zinc-400 text-center">
                Select a task from the list to view details.
            </div>
        );
    }

    return (
        <div className="p-6 border border-gray-200 dark:border-zinc-800 rounded bg-white dark:bg-zinc-900 space-y-4">
            <div>
                <span className="text-xs text-gray-400 dark:text-zinc-500 font-mono">ID: {task.id}</span>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{task.title}</h2>
            </div>

            <div className="space-y-2 text-sm text-gray-750 dark:text-zinc-300">
                <div className="flex items-center gap-2">
                    <span className="font-semibold w-24 text-gray-900 dark:text-white">Status:</span>
                    <span className={`px-2 py-0.5 text-xs font-semibold rounded ${getStatusColor(task.status)}`}>
                        {task.status.replace("_", " ")}
                    </span>
                </div>
                <div>
                    <span className="font-semibold w-24 inline-block text-gray-900 dark:text-white">Type:</span>
                    <span className="capitalize">{task.type}</span>
                </div>
                <div>
                    <span className="font-semibold w-24 inline-block text-gray-900 dark:text-white">Annotations:</span>
                    <span>{task.annotationCount}</span>
                </div>
                <div>
                    <span className="font-semibold w-24 inline-block text-gray-900 dark:text-white">Assignee:</span>
                    <span>{task.assignee?.name || "Unassigned"}</span>
                </div>
            </div>

            <hr className="border-gray-200 dark:border-zinc-800" />

            <div>
                <h3 className="font-semibold text-sm text-gray-700 dark:text-zinc-300 mb-2">
                    AI Task Summary
                </h3>

                <div className="bg-gray-50 dark:bg-zinc-950 p-4 border border-gray-200 dark:border-zinc-800 rounded min-h-[120px]">
                    <pre className="whitespace-pre-wrap text-sm text-gray-700 dark:text-zinc-300">
                        {summary || "Waiting for summary..."}
                    </pre>
                </div>
            </div>
        </div>
    );
}


