const BASE_URL = "http://127.0.0.1:8000";

async function getFormattedSiteData() {
  const response = await fetch(`${BASE_URL}/get_sites`);
  const json = await response.json();

  const columns = json.columns;
  const dataRows = json.data;

  const siteDataFormatted = dataRows.map((row) => {
    return {
      City: row.City,
      Latitude: Number(row.Latitude).toFixed(4),
      Longitude: Number(row.Longitude).toFixed(4),
      Solar_Irradiance: Number(row["Solar_Irradiance_kWh/m²/day"]).toFixed(2),
      Temperature: Number(row.Temperature_C).toFixed(1),
      Wind_Speed: Number(row["Wind_Speed_m/s"]).toFixed(2),
      PV_Power: Number(row["PV_Power_kW"]).toFixed(2),
      Wind_Power: Number(row["Wind_Power_kW"]).toFixed(2),
      Electrolyzer_Efficiency: Number(row["Electrolyzer_Efficiency_%"]).toFixed(2),
      Hydrogen_Production: Number(row["Hydrogen_Production_kg/day"]).toFixed(2),
      Desalination_Power: Number(row["Desalination_Power_kW"]).toFixed(2),
      System_Efficiency: Number(row["System_Efficiency_%"]).toFixed(2),
      Feasibility_Score: Number(row["Feasibility_Score"]).toFixed(2),
      city_name: row.city_name
    };
  });

  return siteDataFormatted;
}

export const siteData = await getFormattedSiteData();