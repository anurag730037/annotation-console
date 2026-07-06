"use client";

interface Props {
    search: string;
    status: string;
    type: string;
    onSearch: (value: string) => void;
    onStatus: (value: string) => void;
    onType: (value: string) => void;
}

export default function FilterBar({
    search,
    status,
    type,
    onSearch,
    onStatus,
    onType,
}: Props) {
    return (
        <div className="flex gap-4 mb-6">
            <input
                value={search}
                onChange={(e) => onSearch(e.target.value)}
                placeholder="Search tasks..."
                className="border p-2 rounded"
            />

            <select
                value={status}
                onChange={(e) => onStatus(e.target.value)}
                className="border p-2 rounded"
            >
                <option value="all" className="bg-white dark:bg-zinc-900">All Status</option>
                <option value="todo" className="bg-white dark:bg-zinc-900">Todo</option>
                <option value="QA" className="bg-white dark:bg-zinc-900">QA</option>
                <option value="done" className="bg-white dark:bg-zinc-900">Done</option>
            </select>

            <select
                value={type}
                onChange={(e) => onType(e.target.value)}
                className="border p-2 rounded"
            >
                <option value="all" className="bg-white dark:bg-zinc-900">All Types</option>
                <option value="image" className="bg-white dark:bg-zinc-900">Image</option>
                <option value="audio" className="bg-white dark:bg-zinc-900">Audio</option>
                <option value="text" className="bg-white dark:bg-zinc-900">Text</option>
            </select>
        </div>
    );
}