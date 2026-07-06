import { createSelector } from "@reduxjs/toolkit";
import { RootState } from "@/store/index";
import { tasksSelectors } from "./tasksSlice";

// 1. Memoized selector for filtering tasks
export const selectAllTasks = createSelector(
    [
        // Input 1: The full list of tasks
        (state: RootState) => tasksSelectors.selectAll(state.tasks),
        // Input 2: Search term
        (state: RootState) => state.tasks.search,
        // Input 3: Status filter
        (state: RootState) => state.tasks.statusFilter,
        // Input 4: Type filter
        (state: RootState) => state.tasks.typeFilter,
    ],
    (tasks, search, statusFilter, typeFilter) => {
        const searchLower = search.toLowerCase();

        return tasks.filter((task) => {
            const matchesSearch = task.title.toLowerCase().includes(searchLower);
            const matchesStatus = statusFilter === "all" || task.status === statusFilter;
            const matchesType = typeFilter === "all" || task.type === typeFilter;

            return matchesSearch && matchesStatus && matchesType;
        });
    }
);

// 2. Memoized selector for paginating tasks
export const selectPaginatedTasks = createSelector(
    [
        // Input 1: The already filtered tasks (reuses the selector above)
        selectAllTasks,
        // Input 2: Current page number
        (state: RootState) => state.tasks.page,
        // Input 3: Limit per page
        (state: RootState) => state.tasks.limit,
    ],
    (filteredTasks, page, limit) => {
        const start = (page - 1) * limit;
        const end = start + limit;
        return filteredTasks.slice(start, end);
    }
);

// 3. Keep your existing selector for selectSelectedTask
export const selectSelectedTask = (state: RootState) => {
    const id = state.tasks.selectedTaskId;
    if (!id) return null;
    return tasksSelectors.selectById(state.tasks, id);
};
