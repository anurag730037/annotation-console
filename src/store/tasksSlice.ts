import { fetchTasks } from "@/features/tasks/tasksThunks";
import { Task } from "@/types/task";
import { createEntityAdapter, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { error } from "console";

const taskAdapter = createEntityAdapter<Task>({
    sortComparer: (a, b) =>
        new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime(),
});

const initialState = taskAdapter.getInitialState({
    loading: false,
    error: null as string | null,
    selectedTaskId: null as string | null,
    search: "",
    statusFilter: "all",
    typeFilter: "all",
    page: 1,
    limit: 5
})

const taskSlice = createSlice({
    name: 'tasks',
    initialState,
    reducers: {
        setTasks: taskAdapter.setAll,

        upsertTask: taskAdapter.upsertOne,

        selectTask(state, action: PayloadAction<string>) {
            state.selectedTaskId = action.payload;
        },

        setLoading(state, action: PayloadAction<boolean>) {
            state.loading = action.payload;
        },

        setError(state, action: PayloadAction<string | null>) {
            state.error = action.payload;
        },

        setSearch(state, action: PayloadAction<string>) {
            state.search = action.payload;
        },

        setStatusFilter(state, action: PayloadAction<string>) {
            state.statusFilter = action.payload
        },

        setTypeFilter(state, action: PayloadAction<string>) {
            state.typeFilter = action.payload
        },

        setPage(state, action: PayloadAction<number>) {
            state.page = action.payload
        },




    },

    extraReducers: (builder) => {
        builder.addCase(fetchTasks.pending, (state) => {
            state.loading = true;
            state.error = null;
        })

        builder.addCase(fetchTasks.fulfilled, (state, action) => {
            state.loading = false;
            taskAdapter.setAll(state, action.payload)
        })

        builder.addCase(fetchTasks.rejected, (state) => {
            state.loading = false;
            state.error = "Failed to fetch tasks";
        });
    }
})

export const {
    setTasks,
    upsertTask,
    selectTask,
    setLoading,
    setError,
    setSearch,
    setStatusFilter,
    setTypeFilter,
    setPage
} = taskSlice.actions;

export default taskSlice.reducer;

export const tasksSelectors = taskAdapter.getSelectors();