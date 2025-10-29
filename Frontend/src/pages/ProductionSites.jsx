import { useState } from "react";
import MapSectionView from "../components/Mapsectionview";
import SiteTable from "../components/Sitetable";

export default function ProductionSites(){
    const [topSites, setTopSites] = useState(false);
    const [filteredSites, setFilteredSites] = useState([]);
    const [filtersVisible, setFiltersVisible] = useState(false);
    const [allDetails, setAllDetails] = useState(false);
    const [advancedFilters, setAdvancedFilters] = useState({
        filterData: false,
        solar: false,
        temperature: false,
        windSpeed: false,
        pvPower: false,
        windPower: false,
        electrolyser: false,
        hydrogen: false,
        desalination: false,
        efficiency: false,
        score: false,
    });

    return(
        <div className="ms-6">
            <div className="flex mt-7 gap-2 mb-1">
                <img src="/house.svg" alt=""/>
                <h1 className="text-2xl font-bold">Green Hydrogen Production Sites</h1>
            </div>
            <p className="text-emerald-600">Get analysis of different Green Hydrogen site locations</p>
            <MapSectionView 
                siteFilter={topSites} setSiteFilter={setTopSites} 
                filteredSites={filteredSites} setFilteredSites={setFilteredSites}
                allDetails={allDetails} setAllDetails={setAllDetails}
                advancedFilters={advancedFilters} setAdvancedFilters={setAdvancedFilters}
                filtersVisible={filtersVisible} setFiltersVisible={setFiltersVisible}
            />
            <SiteTable 
                filteredSites={filteredSites} allDetails={allDetails}
                advancedFilters={advancedFilters} filtersVisible={filtersVisible}/>
        </div>
    );
}