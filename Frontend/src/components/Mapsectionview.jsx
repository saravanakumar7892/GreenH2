import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "../stylesheets/mapsection.css";
import L from "leaflet";
import WeatherLayer from "./WeatherLayer";
import TemperatureLegend from "./TemperatureLegend";
import { siteData } from '../assets/siteData';

// Fix for default marker icons in Leaflet with webpack
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

// Custom green marker for hydrogen sites
const greenIcon = new L.Icon({
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
  className: "green-marker",
});

const MapSectionView = ({
  siteFilter,
  setSiteFilter,
  filteredSites,
  setFilteredSites,
  allDetails,
  setAllDetails,
  advancedFilters,
  setAdvancedFilters,
  filtersVisible,
  setFiltersVisible,
}) => {
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [displayedSites, setDisplayedSites] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeLayer, setActiveLayer] = useState("");
  const [temperatureData, setTemperatureData] = useState({});
  const [PrecipitationData, setPrecipitationData] = useState({});
  const [windSpeedData, setWindSpeedData] = useState({});

  const mapApiKey = import.meta.env.VITE_MAP_API_KEY;

  const [sites, setSites] = useState([...siteData]);

  const [filters, setFilters] = useState({
    allLocations: true,
    top10Sites: false,
    allDetails: false,
  });

  useEffect(() => {
    // Apply filters and search whenever they change
    let filteredSites = [...sites];

    // Apply search filter if active
    if (isSearchActive && searchQuery) {
      const query = searchQuery.toLowerCase();
      filteredSites = filteredSites.filter(
        (site) =>
          site.city_name.toLowerCase().includes(query)
      );
    }

    // Apply top sites filter
    if (filters.top10Sites) {
      filteredSites = filteredSites
        .sort((a, b) => b.Feasibility_Score - a.Feasibility_Score)
        .slice(0, 10);
    }

    setDisplayedSites(filteredSites);
    setFilteredSites(filteredSites);
  }, [filters, sites, searchQuery, isSearchActive]);
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleLayerClick = (layer) => {
    setActiveLayer(layer === activeLayer ? "" : layer);
  };

  const handleFilterChange = (filterName) => {
    const newFilters = {
      allLocations: false,
      top10Sites: false,
      [filterName]: true,
    };
    setFilters(newFilters);
  };

  const handleSearch = () => {
    setIsSearchActive(true);
  };

  const handleSearchInputChange = (e) => {
    setSearchQuery(e.target.value);
    if (e.target.value === "") {
      setIsSearchActive(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };
  const fetchTemperatureData = async (lat, lng) => {
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&units=metric&appid=${mapApiKey}`
      );
      const data = await response.json();
      return data.main.temp;
    } catch (error) {
      console.error("Error fetching temperature data:", error);
      return null;
    }
  };
  const fetchPrecipitationData = async (lat, lng) => {
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&units=metric&appid=${mapApiKey}`
      );
      const data = await response.json();
      return data.rain ? data.rain["1h"] || data.rain["3h"] || 0 : 0; // fallback to 0 if no rain
    } catch (error) {
      console.error("Error fetching Precipitation data:", error);
      return null;
    }
  };
  const fetchWindSpeedData = async (lat, lng) => {
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&units=metric&appid=${mapApiKey}`
      );
      const data = await response.json();
      return data.wind?.speed ?? null;
    } catch (error) {
      console.error("Error fetching wind speed data:", error);
      return null;
    }
  };

  const filterButtonClasses =
    "px-4 py-2 border border-neutral-300 text-neutral-500 hover:border-green-500 hover:text-green-600 rounded-4xl ms-3 me-2 mb-3";

  const activeFilterButtonClasses =
    "px-4 py-2 border border-green-500 text-green-600 font-semibold bg-[#f0fdf4] rounded-4xl ms-3 me-2 mb-3";

  return (
    <div className="map-section">
      {/* Map Container */}
      {/* Sidebar Toggle Button */}
      <button className="sidebar-toggle" onClick={toggleSidebar}>
        {isSidebarOpen ? "Close" : "☰ Layers"}
      </button>

      {/* Floating Sidebar Panel */}
      <div className={`floating-sidebar ${isSidebarOpen ? "visible" : ""}`}>
        <h4>Layer Controls</h4>
        <button
          className={`layer-btn ${
            activeLayer === "temperature" ? "active" : ""
          }`}
          onClick={() => handleLayerClick("temperature")}
        >
          Temperature
        </button>
        <button
          className={`layer-btn ${
            activeLayer === "precipitation" ? "active" : ""
          }`}
          onClick={() => handleLayerClick("precipitation")}
        >
          Precipitation
        </button>
        <button
          className={`layer-btn ${
            activeLayer === "windSpeed" ? "active" : ""
          }`}
          onClick={() => handleLayerClick("windSpeed")}
        >
          Wind Speed
        </button>
        {/* Add more toggles or filters here */}
      </div>


      <div className="map-container">
        <MapContainer
          center={[25.6827, -13.1129]}
          zoom={6}
          style={{ height: "400px", width: "100%", borderRadius: "8px" }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          <WeatherLayer activeLayer={activeLayer} />
          {activeLayer === "temperature" && <TemperatureLegend />}
          {displayedSites.map((site) => (
            <Marker
              key={site.City}
              position={[site.Latitude, site.Longitude]}
              icon={greenIcon}
              eventHandlers={{
                click: async () => {
                  setSelectedLocation(site);
                  if (activeLayer === "temperature") {
                    const temp = await fetchTemperatureData(site.Latitude, site.Longitude);
                    setTemperatureData((prev) => ({
                      ...prev,
                      [site.id]: temp,
                    }));
                  }
                  if (activeLayer === "precipitation") {
                    const precipitation = await fetchPrecipitationData(site.Latitude, site.Longitude);
                    setPrecipitationData((prev) => ({
                      ...prev,
                      [site.id]: precipitation,
                    }));
                  }
                  if (activeLayer === "windSpeed") {
                    const wind = await fetchWindSpeedData(site.Latitude, site.Longitude);
                    setWindSpeedData((prev) => ({
                      ...prev,
                      [site.id]: wind,
                    }));
                  }
                },
              }}
            >
              <Popup>
                <div className="site-popup">
                  <h3>{site.city_name}</h3>
                  <p>Feasibility Score: {site.Feasibility_Score}</p>
                  <p>H<sub>2</sub> Production (kg/day): {site.Hydrogen_Production}</p>
                  {activeLayer === "temperature" &&
                    temperatureData[site.id] !== undefined && (
                      <p>
                        <strong>Temperature:</strong> {temperatureData[site.id]}{" "}
                        °C
                      </p>
                    )}
                  {activeLayer === "precipitation" &&
                    PrecipitationData[site.id] !== undefined && (
                      <p>
                        <strong>Precipitation:</strong>{" "}
                        {PrecipitationData[site.id]} mm
                      </p>
                    )}
                  {activeLayer === "windSpeed" &&
                    windSpeedData[site.id] !== undefined && (
                      <p>
                        <strong>Wind Speed:</strong> {windSpeedData[site.id]} m/s
                      </p>
                    )}
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      <div className="location-filter">
        <div className="location-info">
          <div className="location-icon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              width="24"
              height="24"
            >
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
            </svg>
          </div>
          {selectedLocation && (
            <div className="location-details">
              <h3>{`${selectedLocation.city_name}`}</h3>
              <p>{`Feasibility Score: ${selectedLocation.Feasibility_Score}`}</p>
            </div>
          )}
        </div>

        <div className="filter-buttons">
          <button
            className={`filter-btn ${siteFilter ? "" : "active"}`}
            onClick={() => {
              handleFilterChange("allLocations");
              setSiteFilter(false);
              setIsSearchActive(false);
              setSearchQuery("");
            }}
          >
            All locations
          </button>
          <button
            className={`filter-btn ${siteFilter ? "active" : ""}`}
            onClick={() => {
              handleFilterChange("top10Sites");
              setSiteFilter(true);
              setIsSearchActive(false);
              setSearchQuery("");
            }}
          >
            Top 10 Sites
          </button>
        </div>

        <div className="search-container">
          <button
              className={`filter-btn ${allDetails ? "active" : ""}`}
              onClick={() => {
                setAllDetails(!allDetails);
                setFiltersVisible(filtersVisible ? false : filtersVisible);
                setAdvancedFilters([]);
              }}
            >
            Detailed Attributes
          </button>
        </div>
      </div>
      <div className="flex mx-[20px] items-start mt-2 text-sm">
        <button
          className={`filter-btn ${filtersVisible ? "active" : ""} me-2`}
          onClick={() => {
            setFiltersVisible(!filtersVisible);
            setAdvancedFilters([]);
          }}
        >
          Filters
        </button>
        {filtersVisible && (
          <div className="grid grid-cols-5 mx-5">
            <button
              className={
                advancedFilters.solar
                  ? activeFilterButtonClasses
                  : filterButtonClasses
              }
              onClick={() => {
                setAdvancedFilters((prev) => ({
                  ...prev,
                  solar: !advancedFilters.solar,
                  filterData: true,
                }));
                setAllDetails(false);
              }}
            >
              Solar Irradiance
            </button>
            <button
              className={
                advancedFilters.temperature
                  ? activeFilterButtonClasses
                  : filterButtonClasses
              }
              onClick={() => {
                setAdvancedFilters((prev) => ({
                  ...prev,
                  temperature: !advancedFilters.temperature,
                  filterData: true,
                }));
                setAllDetails(false);
              }}
            >
              Temperature
            </button>
            <button
              className={
                advancedFilters.windSpeed
                  ? activeFilterButtonClasses
                  : filterButtonClasses
              }
              onClick={() => {
                setAdvancedFilters((prev) => ({
                  ...prev,
                  windSpeed: !advancedFilters.windSpeed,
                  filterData: true,
                }));
                setAllDetails(false);
              }}
            >
              Wind Speed
            </button>
            <button
              className={
                advancedFilters.pvPower
                  ? activeFilterButtonClasses
                  : filterButtonClasses
              }
              onClick={() => {
                setAdvancedFilters((prev) => ({
                  ...prev,
                  pvPower: !advancedFilters.pvPower,
                  filterData: true,
                }));
                setAllDetails(false);
              }}
            >
              PV Power
            </button>
            <button
              className={
                advancedFilters.windPower
                  ? activeFilterButtonClasses
                  : filterButtonClasses
              }
              onClick={() => {
                setAdvancedFilters((prev) => ({
                  ...prev,
                  windPower: !advancedFilters.windPower,
                  filterData: true,
                }));
                setAllDetails(false);
              }}
            >
              Wind Power
            </button>
            <button
              className={
                advancedFilters.electrolyser
                  ? activeFilterButtonClasses
                  : filterButtonClasses
              }
              onClick={() => {
                setAdvancedFilters((prev) => ({
                  ...prev,
                  electrolyser: !advancedFilters.electrolyser,
                  filterData: true,
                }));
                setAllDetails(false);
              }}
            >
              Electrolyzer Efficiency
            </button>
            <button
              className={
                advancedFilters.hydrogen
                  ? activeFilterButtonClasses
                  : filterButtonClasses
              }
              onClick={() => {
                setAdvancedFilters((prev) => ({
                  ...prev,
                  hydrogen: !advancedFilters.hydrogen,
                  filterData: true,
                }));
                setAllDetails(false);
              }}
            >
              Hydrogen Production
            </button>
            <button
              className={
                advancedFilters.desalination
                  ? activeFilterButtonClasses
                  : filterButtonClasses
              }
              onClick={() => {
                setAdvancedFilters((prev) => ({
                  ...prev,
                  desalination: !advancedFilters.desalination,
                  filterData: true,
                }));
                setAllDetails(false);
              }}
            >
              Desalination Power
            </button>
            <button
              className={
                advancedFilters.efficiency
                  ? activeFilterButtonClasses
                  : filterButtonClasses
              }
              onClick={() => {
                setAdvancedFilters((prev) => ({
                  ...prev,
                  efficiency: !advancedFilters.efficiency,
                  filterData: true,
                }));
                setAllDetails(false);
              }}
            >
              System Efficiency
            </button>
            <button
              className={
                advancedFilters.score
                  ? activeFilterButtonClasses
                  : filterButtonClasses
              }
              onClick={() => {
                setAdvancedFilters((prev) => ({
                  ...prev,
                  score: !advancedFilters.score,
                  filterData: true,
                }));
                setAllDetails(false);
              }}
            >
              Feasibility Score
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MapSectionView;

