// Post viewer (Thunk)

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchPosts = createAsyncThunk(
    "posts/fetchPosts",
    async () => {
        const res = await axios.get(
            "https://jsonplaceholder.typicode.com/posts"
        );
        return res.data;
    }
);

// reducer
const postSlice = createSlice({
    name: "posts",
    initialState: { posts: [], loading: false, error: null },
    extraReducers: (b) => {
        b.addCase(fetchPosts.pending, s => { s.loading = true; })
            .addCase(fetchPosts.fulfilled, (s, a) => {
                s.loading = false;
                s.posts = a.payload;
            })
            .addCase(fetchPosts.rejected, s => {
                s.loading = false;
                s.error = "Failed to load posts";
            });
    },
});

export default postSlice.reducer;
