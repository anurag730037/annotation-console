"use client";

import TaskDetail from "@/components/tasks/TaskDetail";
import TaskList from "@/components/tasks/TaskList";
import { fetchTasks } from "@/features/tasks/tasksThunks";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { selectAllTasks, selectPaginatedTasks, selectSelectedTask } from "@/store/tasksSelectors";
import { selectTask, setPage, setTasks } from "@/store/tasksSlice";
import { useEffect } from "react";
import FilterBar from "@/components/tasks/FilterBar";
import {
  setSearch,
  setStatusFilter,
  setTypeFilter,
} from "@/store/tasksSlice";
import Pagination from "@/components/tasks/Pagination";
import { useTaskFeed } from "@/hooks/useTaskFeed";
import { getTasks } from "@/lib/db";

export default function Home() {
  const dispatch = useAppDispatch();

  useTaskFeed();
  const allTasks = useAppSelector(selectAllTasks);
  const tasks = useAppSelector(selectPaginatedTasks);
  const loading = useAppSelector((state) => state.tasks.loading);
  const selectedTask = useAppSelector(selectSelectedTask);

  const page = useAppSelector((state) => state.tasks.page);
  const limit = useAppSelector((state) => state.tasks.limit);

  useEffect(() => {
    // dispatch(fetchTasks(1));

    async function loadTasks() {
      // Read Cached Tasks

      const cachedTasks = await getTasks();

      // If cache Exist, show it immediatly

      if (cachedTasks.length > 0) {
        dispatch(setTasks(cachedTasks))
      }

      // Fetch Fresh Data from API

      dispatch(fetchTasks(1))
    }

    loadTasks();
  }, [dispatch]);

  const search = useAppSelector((state) => state.tasks.search);
  const statusFilter = useAppSelector((state) => state.tasks.statusFilter);
  const typeFilter = useAppSelector((state) => state.tasks.typeFilter);

  return (
    <main className="max-w-5xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">
        Annotation Console
      </h1>

      {loading && tasks.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400">Loading tasks...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-lg font-semibold mb-4 text-gray-700 dark:text-gray-300">Tasks</h2>
            <FilterBar
              search={search}
              status={statusFilter}
              type={typeFilter}
              onSearch={(val) => dispatch(setSearch(val))}
              onStatus={(val) => dispatch(setStatusFilter(val))}
              onType={(val) => dispatch(setTypeFilter(val))}
            />
            <TaskList
              tasks={tasks}
              selectedTaskId={selectedTask?.id}
              onSelect={(id) => dispatch(selectTask(id))}
            />
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-4 text-gray-700 dark:text-gray-300">Task Details</h2>
            <TaskDetail task={selectedTask} />
          </div>
        </div>
      )}

      <Pagination
        page={page}
        total={allTasks.length}
        limit={limit}
        onPageChange={(page) => dispatch(setPage(page))}
      />
    </main>

  );
}
