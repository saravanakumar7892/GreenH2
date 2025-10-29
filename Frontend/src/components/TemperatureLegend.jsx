import { useEffect } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';

const TemperatureLegend = () => {
  const map = useMap();

  useEffect(() => {
    const legend = L.control({ position: 'bottomright' });

    legend.onAdd = function () {
      const div = L.DomUtil.create('div', 'info legend');
      div.innerHTML =
        `<img src="/images/range.png" 
              alt="Temperature Legend" 
              style="width: 180px; height: auto; border: 1px solid #ccc; border-radius: 4px;"/>`;
      return div;
    };

    legend.addTo(map);

    return () => {
      legend.remove();
    };
  }, [map]);

  return null;
};

export default TemperatureLegend;
