import React from 'react';
import '../stylesheets/siteTable.css';

const BatteryTable = ({ battery }) => {
  return (
    <div className="sitetable-container">
      <table className="sitetable">
        <thead>
          <tr>
            <th>Instance</th>
            <th>Voltage (V)</th>
            <th>Current (A)</th>
            {/* <th>State</th> */}
            <th>Temperature (°C)</th>
          </tr>
        </thead>
        <tbody>
          {battery.map((row, idx) => (
            <tr key={idx}>
              <td>{row.instance}</td>
              <td>{row.voltage}</td>
              <td>{row.current}</td>
              {/* <td>{row.state}</td> */}
              <td className="sitetable-temp">{row.temperature}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BatteryTable; 
