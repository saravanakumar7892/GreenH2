export const batteryData = [
  {
    id: "battery-1",
    name: "B-0005",
    health: 95,
    readings: [
      { time: "0h", value: 90 },
      { time: "6h", value: 78 },
      { time: "12h", value: 58 },
      { time: "18h", value: 85 },
      { time: "24h", value: 91 },
    ],
  },
  {
    id: "battery-2",
    name: "B-0006",
    health: 88,
    readings: [
      { time: "0h", value: 35 },
      { time: "6h", value: 50 },
      { time: "12h", value: 68 },
      { time: "18h", value: 80 },
      { time: "24h", value: 95 },
    ],
  },
  {
    id: "battery-3",
    name: "B-0007",
    health: 73,
    readings: [
      { time: "0h", value: 50 },
      { time: "6h", value: 45 },
      { time: "12h", value: 68 },
      { time: "18h", value: 36 },
      { time: "24h", value: 56 },
    ],
  },
  {
    id: "battery-4",
    name: "B-0018",
    health: 92,
    readings: [
      { time: "0h", value: 78 },
      { time: "6h", value: 50 },
      { time: "12h", value: 67 },
      { time: "18h", value: 72 },
      { time: "24h", value: 64 },
    ],
  },
];

const BASE_URL = "http://127.0.0.1:8000";

async function fetchBatteryData2() {
  const [voltageRes, currentRes, tempRes, capacityRes] = await Promise.all([
    fetch(`${BASE_URL}/voltage_measured`),
    fetch(`${BASE_URL}/current_measured`),
    fetch(`${BASE_URL}/temperature_measured`),
    fetch(`${BASE_URL}/capacity`),
  ]);

  const voltageData = await voltageRes.json();
  const currentData = await currentRes.json();
  const temperatureData = await tempRes.json();
  const capacityData = await capacityRes.json();


  const batteryData1 = voltageData[0].map((_, idx) => ({
    voltage: voltageData[0][idx],
    current: currentData[0][idx],
    temperature: temperatureData[0][idx],
    capacity: capacityData[0][idx],
  }));

  const batteryData2 = voltageData[1].map((_, idx) => ({
    voltage: voltageData[1][idx],
    current: currentData[1][idx],
    temperature: temperatureData[1][idx],
    capacity: capacityData[1][idx],
  }));

  const batteryData3 = voltageData[0].map((_, idx) => ({
    voltage: voltageData[2][idx],
    current: currentData[2][idx],
    temperature: temperatureData[2][idx],
    capacity: capacityData[2][idx],
  }));

  const batteryData4 = voltageData[0].map((_, idx) => ({
    voltage: voltageData[3][idx],
    current: currentData[3][idx],
    temperature: temperatureData[3][idx], 
    capacity: capacityData[3][idx],
  }));
  return { batteryData1, batteryData2, batteryData3, batteryData4 };
}
fetchBatteryData2();

const { batteryData1, batteryData2, batteryData3, batteryData4 } =
  await fetchBatteryData2();

export const b0005Data = batteryData1.map((item, index) => ({
  instance: index + 1,
  voltage: Number(item.voltage).toFixed(2),
  current: Number(item.current).toFixed(3),
  state: [
    "Charging", "Charging", "Charging", "Fully Charged", "Idle",
    "Charging", "Idle", "Idle", "Discharging", "Discharging"
  ][index],
  temperature: Number(item.temperature).toFixed(2),
  capacity: Number(item.capacity).toFixed(2),
}));

export const b0006Data = batteryData2.map((item, index) => ({
  instance: index + 1,
  voltage: Number(item.voltage).toFixed(2),
  current: Number(item.current).toFixed(3),
  // state: [
  //   "Charging", "Idle", "Charging", "Fully Charged", "Idle",
  //   "Charging", "Idle", "Idle", "Discharging", "Discharging"
  // ][index],
  temperature: Number(item.temperature).toFixed(2),
  capacity: Number(item.capacity).toFixed(2),
}));

export const b0007Data = batteryData3.map((item, index) => ({
  instance: index + 1,
  voltage: Number(item.voltage).toFixed(2),
  current: Number(item.current).toFixed(3),
  // state: [
  //   "Idle", "Discharging", "Charging", "Charging", "Fully Charged",
  //   "Idle", "Idle", "Discharging", "Discharging", "Discharging"
  // ][index],
  temperature: Number(item.temperature).toFixed(2),
  capacity: Number(item.capacity).toFixed(2),
}));

export const b0018Data = batteryData4.map((item, index) => ({
  instance: index + 1,
  voltage: Number(item.voltage).toFixed(2),
  current: Number(item.current).toFixed(3),
  // state: [
  //   "Idle", "Idle", "Charging", "Idle","Discharging",
  //   "Charging","Fully Charged", "Idle", "Discharging", "Fully Charged" 
  // ][index],
  temperature: Number(item.temperature).toFixed(2),
  capacity: Number(item.capacity).toFixed(2),
}));

export const compareBatteryData = [
  b0005Data, // ← each of these is already an array
  b0006Data,
  b0007Data,
  b0018Data,
];

export const ghSites = [
  { "timestamp": "10/27/23 10:00 AM", "voltage": 3.7, "current": 1.5, "state": "Charging", "temperature": 22 },
  { "timestamp": "10/27/23 10:15 AM", "voltage": 3.9, "current": 1.2, "state": "Charging", "temperature": 23 },
  { "timestamp": "10/27/23 10:30 AM", "voltage": 4.1, "current": 0.8, "state": "Charging", "temperature": 24 },
  { "timestamp": "10/27/23 10:45 AM", "voltage": 4.2, "current": 0.5, "state": "Fully Charged", "temperature": 25 },
  { "timestamp": "10/27/23 11:00 AM", "voltage": 4.2, "current": 0.2, "state": "Idle", "temperature": 25 },
  { "timestamp": "10/27/23 11:15 AM", "voltage": 4.1, "current": 0.1, "state": "Idle", "temperature": 25 },
  { "timestamp": "10/27/23 11:30 AM", "voltage": 4.0, "current": 0.0, "state": "Idle", "temperature": 24 },
  { "timestamp": "10/27/23 11:45 AM", "voltage": 3.8, "current": 1.0, "state": "Discharging", "temperature": 23 },
  { "timestamp": "10/27/23 12:00 PM", "voltage": 3.6, "current": 1.3, "state": "Discharging", "temperature": 22 },
  { "timestamp": "10/27/23 12:15 PM", "voltage": 3.4, "current": 1.6, "state": "Discharging", "temperature": 21 }
]; 


