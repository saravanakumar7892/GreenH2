import React, { useEffect, useRef } from 'react';

function EnhancedHealthChart() {
  const canvasRef = useRef(null);
  
  const data = [
    { x: 0, y: 0.6 },
    { x: 1, y: 0.3 },
    { x: 2, y: 0.4 },
    { x: 3, y: 0.65 },
    { x: 4, y: 0.4 },
    { x: 5, y: 0.35 },
    { x: 6, y: 0.5 },
    { x: 7, y: 0.2 },
    { x: 8, y: 0.8 },
    { x: 9, y: 0.5 },
    { x: 10, y: 0.3 },
    { x: 11, y: 0.6 },
  ];
  
  const dates = [
    'Jul 1', 'Jul 3', 'Jul 5', 'Jul 7', 'Jul 9', 'Jul 11', 'Jul 13'
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const drawChart = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const width = canvas.width;
      const height = canvas.height - 30;
      const padding = 20;
      
      const drawWidth = width - 2 * padding;
      const drawHeight = height - 2 * padding;
      
      const scaledData = data.map(point => ({
        x: padding + (point.x * drawWidth) / (data.length - 1),
        y: padding + drawHeight - (point.y * drawHeight)
      }));
      
      ctx.beginPath();
      ctx.moveTo(scaledData[0].x, scaledData[0].y);
      
      for (let i = 1; i < scaledData.length; i++) {
        const xc = (scaledData[i-1].x + scaledData[i].x) / 2;
        const yc = (scaledData[i-1].y + scaledData[i].y) / 2;
        ctx.quadraticCurveTo(scaledData[i-1].x, scaledData[i-1].y, xc, yc);
      }
      
      ctx.quadraticCurveTo(
        scaledData[scaledData.length-2].x, 
        scaledData[scaledData.length-2].y,
        scaledData[scaledData.length-1].x, 
        scaledData[scaledData.length-1].y
      );
      
      ctx.strokeStyle = '#6b7280';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();
      
      ctx.fillStyle = '#6b7280';
      ctx.font = '12px sans-serif';
      ctx.textAlign = 'center';
      
      const labelIndices = [0, 2, 4, 6, 8, 10, 11];
      
      labelIndices.forEach((i, index) => {
        const x = padding + (i * drawWidth) / (data.length - 1);
        ctx.fillText(dates[index], x, height + 5);
      });
    };
    
    drawChart();
    
    const handleResize = () => {
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
      drawChart();
    };
    
    window.addEventListener('resize', handleResize);
    handleResize();
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="bg-white rounded-lg border border-gray-300 hover:shadow-md p-6">
      <h3 className="text-green-500 text-lg font-medium mb-4">Electrolyzer Health Score</h3>
      <div className="w-full h-64 relative">
        <canvas
          ref={canvasRef}
          className="w-full h-full"
        />
      </div>
    </div>
  );
}

export default EnhancedHealthChart;