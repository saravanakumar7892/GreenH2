import React, { useState, useEffect } from 'react';

function AnimatedStat({ endValue, duration = 1000, formatter = (val) => val.toLocaleString() }) {
  const [currentValue, setCurrentValue] = useState(0);
  
  useEffect(() => {
    const startTime = Date.now();
    
    const animate = () => {
      const currentTime = Date.now();
      const elapsedTime = currentTime - startTime;
      
      if (elapsedTime < duration) {
        const value = Math.round((elapsedTime / duration) * endValue);
        setCurrentValue(value);
        requestAnimationFrame(animate);
      } else {
        setCurrentValue(endValue);
      }
    };
    
    requestAnimationFrame(animate);
    
    return () => {
      setCurrentValue(endValue);
    };
  }, [endValue, duration]);
  
  return <span>{formatter(currentValue)}</span>;
}

export default AnimatedStat;