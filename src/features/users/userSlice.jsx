// User list fetcher:

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchUsers = createAsyncThunk(
    "users/fetchUsers",
    async () => {
        const res = await axios.get(
            "https://jsonplaceholder.typicode.com/users"
        );
        return res.data;
    }
);

// reducer
const userSlice = createSlice({
    name: "users",
    initialState: { data: [], loading: false, error: null },
    extraReducers: (builder) => {
        builder
            .addCase(fetchUsers.pending, (s) => { s.loading = true; })
            .addCase(fetchUsers.fulfilled, (s, a) => {
                s.loading = false;
                s.data = a.payload;
            })
            .addCase(fetchUsers.rejected, (s) => {
                s.loading = false;
                s.error = "Failed to load users";
            });
    },
});

export default userSlice.reducer;
