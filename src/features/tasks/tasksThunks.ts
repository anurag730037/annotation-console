import { saveTasks } from "@/lib/db";
import { api } from "@/services/api";
import { normalizeTask } from "@/utils/normalizeTask";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const fetchTasks = createAsyncThunk("task/fetchTasks", async (page: number = 1) => {
    const response = await api.get(`/tasks?page=${page}`);

    await saveTasks(response.data.tasks.map(normalizeTask));

    return response.data.tasks.map(normalizeTask);
})