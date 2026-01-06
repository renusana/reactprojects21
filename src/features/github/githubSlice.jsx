// Github profile finder:

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchGithub = createAsyncThunk(
    "github/fetch",
    async (username) => {
        const res = await axios.get(
            `https://api.github.com/users/${username}`
        );
        return res.data;
    }
);

// reducer
const githubSlice = createSlice({
    name: "github",
    initialState: { user: null, loading: false, error: null },
    extraReducers: (b) => {
        b.addCase(fetchGithub.pending, s => { s.loading = true; })
            .addCase(fetchGithub.fulfilled, (s, a) => {
                s.loading = false;
                s.user = a.payload;
            })
            .addCase(fetchGithub.rejected, s => {
                s.loading = false;
                s.error = "User not found";
            });
    },
});

export default githubSlice.reducer;
