import React, { useContext, useState } from "react";
import { WeatherContext } from "../Weather";
import "./weatherbox.css";

export default function WeatherBox() {
  const { weather } = useContext(WeatherContext);

  if (!weather) {
    return null;
  }
  const localDate = new Date(weather.location.localtime);
  const formattedDate = localDate.toLocaleString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "short",
  });
  const formattedTime = localDate.toLocaleString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  const icons = weather.current.condition.icon;
  return (
    <>
      <div className="container">

  {/* Top Row */}
 
    
  

  {/* City */}
  <h1>{weather.location.name}</h1>

    {/* <h3 className="localtime">
      {formattedDate} {formattedTime}
    </h3> */}
  {/* Main Weather */}
  <div className="grid-items">
    <figure >
      <img className="logo" src={icons} alt={weather.location.name} />
    </figure>

    <div className="temp">
      <h2 >{weather.current.temp_c}° C</h2>
      <h2>{weather.current.condition.text}</h2>
    </div>
  </div>

  {/* Bottom Info */}
  <div className="temp2">
    <h3>Wind Coldness: {weather.current.windchill_c}</h3>
    <h3>Feels Like: {weather.current.feelslike_c}</h3>
  </div>

</div>
    </>
  );
}
