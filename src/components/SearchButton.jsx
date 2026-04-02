import React, { useContext, useState } from "react";
import { WeatherContext } from "../Weather.jsx";
import search from "./Search.module.css";

export default function SearchButton() {
  const { getWeather } = useContext(WeatherContext);
  const [city, setCity] = useState("Punjab");
  return (
    <div className={search.searchbox}>
      <input
        className={search.inputbox}
        type="text"
        id="search"
        value={city}
        placeholder="Enter city"
        onChange={(event) => setCity(event.target.value)}
      />
      <button className={search.searchbutton} onClick={() => getWeather(city)}>
        Search
      </button>
    </div>
    
  );
}
