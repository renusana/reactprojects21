// Weather info app:

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_KEY = "YOUR_API_KEY";

export const fetchWeather = createAsyncThunk(
    "weather/fetchWeather",
    async (city) => {
        const res = await axios.get(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
        );
        return res.data;
    }
);

// reducer

const weatherSlice = createSlice({
    name: "weather",
    initialState: { data: null, loading: false, error: null },
    extraReducers: (b) => {
        b.addCase(fetchWeather.pending, s => { s.loading = true; })
            .addCase(fetchWeather.fulfilled, (s, a) => {
                s.loading = false;
                s.data = a.payload;
            })
            .addCase(fetchWeather.rejected, s => {
                s.loading = false;
                s.error = "City not found";
            });
    },
});

export default weatherSlice.reducer;
