import axios from "axios";
import { createContext, useEffect, useState } from "react";
import SearchButton from "./components/SearchButton";
import WeatherBox from "./components/WeatherBox";

const BASEURL="https://api.weatherapi.com/v1"
const appid=import.meta.env.VITE_WEATHER_API
export const WeatherContext = createContext();
export default function Weather() {
  const [weather, setWeather] = useState();
  const getWeather = async (city) => {
    try {
    
      const  result2=await axios.get(`${BASEURL}/current.json?key=${appid}&q=${city}`|| `${BASEURL}/current.json?key=${appid}&q=Punjab`)

      setWeather(result2.data);
    } catch (err) {
      alert(err);
    }
  };
  useEffect(()=>{
    getWeather("Punjab")
  },[])
  return (
    <>
      <WeatherContext.Provider value={{ weather, getWeather }}>
        <SearchButton />
        <WeatherBox />
      </WeatherContext.Provider>
    </>
  );
}
