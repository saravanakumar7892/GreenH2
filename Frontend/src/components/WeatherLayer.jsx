import React, { useEffect } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';

const WeatherLayer = ({ activeLayer }) => {
  const mapApiKey = import.meta.env.VITE_MAP_API_KEY;
  const map = useMap();
  useEffect(() => {
    let layer;

    if (activeLayer === "temperature") {
      layer = L.tileLayer(
        `https://tile.openweathermap.org/map/temp_new/{z}/{x}/{y}.png?appid=${mapApiKey}`,
        { 
          attribution: '&copy; OpenWeatherMap',
          opacity: 1 
        }
      );
      layer.addTo(map);
    } else if (activeLayer === "precipitation") {
      layer = L.tileLayer(
        `https://tile.openweathermap.org/map/precipitation/{z}/{x}/{y}.png?appid=${mapApiKey}`,
        { 
          attribution: '&copy; OpenWeatherMap',
          opacity: 1  
        }
      );
      layer.addTo(map);
    } else if (activeLayer === "windSpeed") {
      layer = L.tileLayer(
        `https://tile.openweathermap.org/map/wind_new/{z}/{x}/{y}.png?appid=${mapApiKey}`,
        {
          attribution: '&copy; OpenWeatherMap',
          opacity: 1
        }
      );
  layer.addTo(map);
}

    return () => {
      if (layer) {
        map.removeLayer(layer);
      }
    };
  }, [activeLayer, map]);

  return null;
};

export default WeatherLayer;