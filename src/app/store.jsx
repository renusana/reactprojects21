// To store all  multiple reducer

import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../features/users/userSlice";
import postReducer from "../features/posts/postSlice";
import weatherReducer from "../features/weather/weatherSlice";
import githubReducer from "../features/github/githubSlice";

export const store = configureStore({
    reducer: {
        users: userReducer,
        posts: postReducer,
        weather: weatherReducer,
        github: githubReducer,
    },
});

