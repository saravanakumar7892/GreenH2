import React from 'react';
import '../stylesheets/siteTable.css'
import { siteData } from '../assets/siteData';
import { useState } from 'react';

const SiteTable = ({ filteredSites, allDetails, advancedFilters }) => {

  // Sort sites by score in descending order
  const sortedSites = [...siteData].sort((a, b) => b.Feasibility_Score - a.Feasibility_Score);

  // Get either top 10 or all sites based on the filter
  const [searchQuery, setSearchQuery] = useState('');
  const [searchAttribute, setSearchAttribute] = useState('City');
  const [filteredData, setFilteredData] = useState(siteData);
  const [isSearchActive, setIsSearchActive] = useState(false);
  const displayedSites = isSearchActive ? filteredData : filteredSites;

  const handleSearch = () => {
    const query = searchQuery.trim();

    if (query === '') {
      setFilteredData(siteData); // Reset table if query is empty
      return;
    }

    let filtered = [];

    switch (searchAttribute) {
      case 'City':{
        filtered = siteData.filter(site =>
          site.city_name?.toLowerCase().includes(query.toLowerCase())
        );
        setIsSearchActive(true);
        break;
      }
      case 'Latitude':{
        const floatQuery = query;
        filtered = siteData.filter(site => {
          const value = site[searchAttribute];
          return value?.toString().startsWith(floatQuery);
        });
        setIsSearchActive(true);
        break;
      }
      case 'Longitude':{
        const floatQuery = query;
        filtered = siteData.filter(site => {
          const value = site[searchAttribute];
          return value?.toString().startsWith(floatQuery);
        });
        setIsSearchActive(true);
        break;
      }
      case 'Solar_Irradiance':{
        const floatQuery = query;
        filtered = siteData.filter(site => {
          const value = site[searchAttribute];
          return value?.toString().startsWith(floatQuery);
        });
        setIsSearchActive(true);
        break;
      }
      case 'Temperature':{
        const floatQuery = query;
        filtered = siteData.filter(site => {
          const value = site[searchAttribute];
          return value?.toString().startsWith(floatQuery);
        });
        setIsSearchActive(true);
        break;
      }
      case 'Wind_Speed':{
        const floatQuery = query;
        filtered = siteData.filter(site => {
          const value = site[searchAttribute];
          return value?.toString().startsWith(floatQuery);
        });
        setIsSearchActive(true);
        break;
      }
      case 'PV_Power':{
        const floatQuery = query;
        filtered = siteData.filter(site => {
          const value = site[searchAttribute];
          return value?.toString().startsWith(floatQuery);
        });
        setIsSearchActive(true);
        break;
      }
      case 'Wind_Power':{
        const floatQuery = query;
        filtered = siteData.filter(site => {
          const value = site[searchAttribute];
          return value?.toString().startsWith(floatQuery);
        });
        setIsSearchActive(true);
        break;
      }
      case 'Electrolyzer_Efficiency':{
        const floatQuery = query;
        filtered = siteData.filter(site => {
          const value = site[searchAttribute];
          return value?.toString().startsWith(floatQuery);
        });
        setIsSearchActive(true);
        break;
      }
      case 'Hydrogen_Production':{
        const floatQuery = query;
        filtered = siteData.filter(site => {
          const value = site[searchAttribute];
          return value?.toString().startsWith(floatQuery);
        });
        setIsSearchActive(true);
        break;
      }
      case 'Desalination_Power':{
        const floatQuery = query;
        filtered = siteData.filter(site => {
          const value = site[searchAttribute];
          return value?.toString().startsWith(floatQuery);
        });
        setIsSearchActive(true);
        break;
      }
      case 'System_Efficiency':{
        const floatQuery = query;
        filtered = siteData.filter(site => {
          const value = site[searchAttribute];
          return value?.toString().startsWith(floatQuery);
        });
        setIsSearchActive(true);
        break;
      }
      case 'Feasibility_Score': {
        const floatQuery = query;
        filtered = siteData.filter(site => {
          const percentage = (site.Feasibility_Score * 100).toFixed(2);
          return percentage.startsWith(floatQuery);
        });
        setIsSearchActive(true);
        break;
      }
      default:
        filtered = siteData;
    }
    setFilteredData(filtered);
  };
    return (
      <div className="sitetable-container">
        <div className="advanced-search">
          <select value={searchAttribute} onChange={e => setSearchAttribute(e.target.value)}>
            <option value="City">City</option>
            <option value="Solar_Irradiance">Solar Irradiance (kWh/m²/day)</option>
            <option value="Temperature">Temperature (°C)</option>
            <option value="Wind_Speed">Wind Speed (m/s)</option>
            <option value="PV_Power">PV Power (kW)</option>
            <option value="Wind_Power">Wind Power (kW)</option>
            <option value="Electrolyzer_Efficiency">Electrolyzer Efficiency (%)</option>
            <option value="Hydrogen_Production">Hydrogen Production (kg/day)</option>
            <option value="Desalination_Power">Desalination Power (kW)</option>
            <option value="System_Efficiency">System Efficiency (%)</option>
            <option value="Feasibility_Score">Feasibility Score</option>
          </select>
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSearch()}
          />
          <button onClick={handleSearch}>Search</button>
          {isSearchActive && 
            <button 
              className='cross-search-btn' 
              onClick={() => {
                setIsSearchActive(false), 
                setSearchQuery('')
              }}
            >
              &#10005;
            </button>
          }
        </div>
        <table className="sitetable">
          <thead>
            <tr>
              {/* <th>S.No</th> */}
              <th>Name</th>
              {(advancedFilters.solar || allDetails) && (
                <th>Solar Irradiance (kWh/m2/day)</th>
              )}
              {(advancedFilters.temperature || allDetails) && (
                <th>Temperature (&deg;C)</th>
              )}
              {(advancedFilters.windSpeed || allDetails) && (
                <th>Wind Speed (m/s)</th>
              )}
              {(advancedFilters.pvPower || allDetails) && <th>PV Power (kW)</th>}
              {(advancedFilters.windPower || allDetails) && (
                <th>Wind Power (kW)</th>
              )}
              {(!advancedFilters.filterData || advancedFilters.electrolyser) && (
                <th>Electrolyzer Efficiency (%)</th>
              )}
              {(!advancedFilters.filterData || advancedFilters.hydrogen) && (
                <th>Hydrogen Production (kg/day)</th>
              )}
              {(advancedFilters.desalination || allDetails) && (
                <th>Desalination Power (kW)</th>
              )}
              {(!advancedFilters.filterData || advancedFilters.efficiency) && (
                <th>System Efficiency (%)</th>
              )}
              {(!advancedFilters.filterData || advancedFilters.score) && (
                <th>Feasibility Score</th>
              )}
            </tr>
          </thead>
          <tbody>
            {displayedSites.map((site, index) => (
              <tr key={site.City}>
                {/* <td>{filteredSites ? index + 1 : site.id}</td> */}
                {/* <td>{site.id}</td> */}
                <td>{site.city_name}</td>
                {(advancedFilters.solar || allDetails) && (
                  <td>{site.Solar_Irradiance}</td>
                )}
                {(advancedFilters.temperature || allDetails) && (
                  <td>{site.Temperature}</td>
                )}
                {(advancedFilters.windSpeed || allDetails) && (
                  <td>{site.Wind_Speed}</td>
                )}
                {(advancedFilters.pvPower || allDetails) && (
                  <td>{site.PV_Power}</td>
                )}
                {(advancedFilters.windPower || allDetails) && (
                  <td>{site.Wind_Power}</td>
                )}
                {(!advancedFilters.filterData ||
                  advancedFilters.electrolyser) && (
                  <td>{site.Electrolyzer_Efficiency}</td>
                )}
                {(!advancedFilters.filterData || advancedFilters.hydrogen) && (
                  <td>{site.Hydrogen_Production}</td>
                )}
                {(advancedFilters.desalination || allDetails) && (
                  <td>{site.Desalination_Power}</td>
                )}
                {(!advancedFilters.filterData || advancedFilters.efficiency) && (
                  <td>{site.System_Efficiency}</td>
                )}
                {(!advancedFilters.filterData || advancedFilters.score) && (
                  <td>{site.Feasibility_Score}</td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
};

export default SiteTable;