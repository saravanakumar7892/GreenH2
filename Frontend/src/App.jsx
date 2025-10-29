import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./pages/Layout";
import Home from "./pages/Home";
import MonitoringDashboard from "./pages/MonitoringDashboard";
import BatteryDashboard from "./pages/BatteryDashboard";
import ProductionSites from "./pages/ProductionSites";
import Electrolyser from "./pages/Electrolyser";
import CompareBatteries from "./pages/CompareBatteries";
import FuelCell from "./pages/Fuelcell";
import SensorData from "./pages/SensorData";
import HealthLabels from "./pages/HealthLabels";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "", element: <Home/> },
      { path: "production-sites", element: <ProductionSites/> },
      { path: "electrolyser", element: <Electrolyser/>},
      { path: "electrolyser/sensor-data", element: <SensorData/>},
      { path: "electrolyser/health-labels", element: <HealthLabels/>},
      { path: "fuelcell", element: <FuelCell/>},
      { path: "fuelcell/monitoring-dashboard", element: <MonitoringDashboard/> },
      { path: "fuelcell/battery-dashboard", element: <BatteryDashboard/> },
      { path: "fuelcell/monitoring-dashboard/battery-insights", element: <CompareBatteries/>},
    ]
  }
]);

function App() {
  return (
    <RouterProvider router={router} />
  )
}
export default App