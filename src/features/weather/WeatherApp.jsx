// Weather app components: - project 3

import { useDispatch, useSelector } from "react-redux";
import { fetchWeather } from "./weatherSlice";
import { useState } from "react";

export default function WeatherApp() {
    const [city, setCity] = useState("");
    const dispatch = useDispatch();
    const { data, loading, error } = useSelector(s => s.weather);

    return (
        <> 
            <h2>Weather App</h2>
            <input onChange={e => setCity(e.target.value)} />{" "}
            <button onClick={() => dispatch(fetchWeather(city))} style={{color: "white", backgroundColor: "green" }}>
                Get Weather
            </button>

            {loading && <p>Loading...</p>}
            {error && <p>{error}</p>}

            {data && (
                <p>{data.main.temp}°C - {data.weather[0].main}</p>
            )}
        </>
    );
}
