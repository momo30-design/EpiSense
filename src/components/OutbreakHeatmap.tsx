import React, { useRef, useEffect } from 'react';
import * as d3 from 'd3';
import { OutbreakPrediction } from '../types';

interface OutbreakHeatmapProps {
  prediction: OutbreakPrediction;
}

export const OutbreakHeatmap: React.FC<OutbreakHeatmapProps> = ({ prediction }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const width = 600;
    const height = 400;

    // Projection-like scaling
    const lats = prediction.heatmapPoints.map(p => p.lat);
    const lngs = prediction.heatmapPoints.map(p => p.lng);
    
    const xScale = d3.scaleLinear()
      .domain([d3.min(lngs)! - 0.1, d3.max(lngs)! + 0.1])
      .range([0, width]);
      
    const yScale = d3.scaleLinear()
      .domain([d3.min(lats)! - 0.1, d3.max(lats)! + 0.1])
      .range([height, 0]);

    const colorScale = d3.scaleSequential(d3.interpolateYlOrRd)
      .domain([0, 1]);

    // Draw heatmap points
    svg.selectAll('circle')
      .data(prediction.heatmapPoints)
      .enter()
      .append('circle')
      .attr('cx', d => xScale(d.lng))
      .attr('cy', d => yScale(d.lat))
      .attr('r', d => 20 + d.intensity * 30)
      .attr('fill', d => colorScale(d.intensity))
      .attr('opacity', 0.4)
      .attr('filter', 'blur(10px)');

    // Draw centers
    svg.selectAll('circle.center')
      .data(prediction.heatmapPoints)
      .enter()
      .append('circle')
      .attr('class', 'center')
      .attr('cx', d => xScale(d.lng))
      .attr('cy', d => yScale(d.lat))
      .attr('r', 3)
      .attr('fill', '#fff')
      .attr('opacity', 0.8);

  }, [prediction]);

  return (
    <div className="relative w-full h-full bg-bg/40 rounded-xl border border-border overflow-hidden">
      <svg 
        ref={svgRef} 
        viewBox="0 0 600 400" 
        className="w-full h-full"
        preserveAspectRatio="xMidYMid meet"
      />
      <div className="absolute top-4 left-4 bg-surface/80 backdrop-blur p-3 rounded-lg border border-border">
        <h4 className="text-xs font-bold text-slate-100 uppercase tracking-widest">{prediction.pathogenName} Hotspots</h4>
        <div className="flex items-center gap-4 mt-2">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-[#feb24c]" />
            <span className="text-[10px] text-slate-400">Low Intensity</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-[#bd0026]" />
            <span className="text-[10px] text-slate-400">High Intensity</span>
          </div>
        </div>
      </div>
    </div>
  );
};
