import React, { useRef, useEffect } from 'react';
import * as d3 from 'd3';
import { Region } from '../types';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface RiskMapProps {
  regions: Region[];
  selectedRegion: Region;
  onSelectRegion: (region: Region) => void;
}

export const RiskMap: React.FC<RiskMapProps> = ({ regions, selectedRegion, onSelectRegion }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const width = 600;
    const height = 400;
    
    // Create an abstract grid/map
    const nodes = regions.map((r, i) => ({
      ...r,
      x: 100 + (i % 2) * 300 + Math.random() * 50,
      y: 100 + Math.floor(i / 2) * 200 + Math.random() * 50,
    }));

    // Draw connections (simulating travel patterns)
    svg.selectAll('line')
      .data([
        { s: nodes[0], t: nodes[1] },
        { s: nodes[1], t: nodes[2] },
        { s: nodes[0], t: nodes[2] }
      ])
      .enter()
      .append('line')
      .attr('x1', d => d.s.x)
      .attr('y1', d => d.s.y)
      .attr('x2', d => d.t.x)
      .attr('y2', d => d.t.y)
      .attr('stroke', '#2D333B')
      .attr('stroke-width', 2)
      .attr('stroke-dasharray', '4 4');

    // Draw region nodes
    const nodeGroups = svg.selectAll('g.node')
      .data(nodes)
      .enter()
      .append('g')
      .attr('class', 'node')
      .attr('transform', d => `translate(${d.x}, ${d.y})`)
      .style('cursor', 'pointer')
      .on('click', (event, d) => onSelectRegion(d));

    // Outer glow for selected
    nodeGroups.append('circle')
      .attr('r', d => d.id === selectedRegion.id ? 45 : 0)
      .attr('fill', 'none')
      .attr('stroke', '#3FB950')
      .attr('stroke-width', 2)
      .attr('opacity', 0.5)
      .style('transition', 'all 0.3s ease');

    // Trend indicator ring
    nodeGroups.append('circle')
      .attr('r', 40)
      .attr('fill', 'none')
      .attr('stroke', d => d.trend === 'increasing' ? '#F85149' : d.trend === 'decreasing' ? '#3FB950' : '#D29922')
      .attr('stroke-width', 2)
      .attr('stroke-dasharray', d => d.trend === 'stable' ? '0' : '4 2')
      .attr('opacity', 0.6)
      .append('animate')
      .attr('attributeName', 'stroke-dashoffset')
      .attr('from', 0)
      .attr('to', d => d.trend === 'increasing' ? -20 : 20)
      .attr('dur', '3s')
      .attr('repeatCount', 'indefinite');

    // Main circle
    nodeGroups.append('circle')
      .attr('r', 35)
      .attr('fill', '#1A1D23')
      .attr('stroke', d => d.riskScore > 70 ? '#F85149' : d.riskScore > 40 ? '#D29922' : '#3FB950')
      .attr('stroke-width', 3);

    // Risk score text
    nodeGroups.append('text')
      .attr('text-anchor', 'middle')
      .attr('dy', '.3em')
      .attr('fill', '#F0F6FC')
      .attr('font-family', 'JetBrains Mono')
      .attr('font-weight', 'bold')
      .attr('font-size', '14px')
      .text(d => `${d.riskScore}`);

    // Region label
    nodeGroups.append('text')
      .attr('text-anchor', 'middle')
      .attr('dy', '3.5em')
      .attr('fill', '#8B949E')
      .attr('font-size', '10px')
      .attr('font-weight', 'bold')
      .attr('text-transform', 'uppercase')
      .text(d => d.name);

  }, [regions, selectedRegion, onSelectRegion]);

  return (
    <div className="glass-panel p-6 flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-100">Regional Risk Map</h2>
          <p className="text-sm text-slate-400 mt-1">Interactive pathogen transmission network</p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-danger" />
            <span className="text-[10px] uppercase font-bold text-slate-500">High Risk</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-warning" />
            <span className="text-[10px] uppercase font-bold text-slate-500">Moderate</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-accent" />
            <span className="text-[10px] uppercase font-bold text-slate-500">Low Risk</span>
          </div>
        </div>
      </div>

      <div className="flex-1 relative bg-bg/20 rounded-xl border border-border overflow-hidden">
        <svg 
          ref={svgRef} 
          viewBox="0 0 600 400" 
          className="w-full h-full"
          preserveAspectRatio="xMidYMid meet"
        />
        
        {/* Region Detail Overlay */}
        <div className="absolute bottom-4 left-4 right-4 p-4 bg-surface/90 backdrop-blur border border-border rounded-lg flex items-center justify-between">
          <div>
            <span className="data-label">Selected Region</span>
            <h3 className="text-lg font-bold text-slate-100">{selectedRegion.name}</h3>
          </div>
          <div className="flex gap-8">
            <div className="text-center">
              <span className="data-label">Risk Score</span>
              <div className="flex items-center gap-2">
                <span className={`text-xl font-mono font-bold ${
                  selectedRegion.riskScore > 70 ? 'text-danger' : selectedRegion.riskScore > 40 ? 'text-warning' : 'text-accent'
                }`}>
                  {selectedRegion.riskScore}
                </span>
                {selectedRegion.trend === 'increasing' ? <TrendingUp className="w-4 h-4 text-danger" /> : 
                 selectedRegion.trend === 'decreasing' ? <TrendingDown className="w-4 h-4 text-accent" /> : 
                 <Minus className="w-4 h-4 text-slate-500" />}
              </div>
            </div>
            <div className="text-center">
              <span className="data-label">Active Pathogens</span>
              <div className="text-xl font-mono font-bold text-slate-100">
                {selectedRegion.pathogens.length}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
