"use client";
import React from 'react';
import Map, { NavigationControl } from 'react-map-gl/maplibre';
import 'maplibre-gl/dist/maplibre-gl.css';

interface MapLibreViewProps {
  children?: React.ReactNode;
}

export default function MapLibreView({ children }: MapLibreViewProps) {
  return (
    <div className="w-full h-full relative rounded-xl overflow-hidden">
      <Map
        initialViewState={{
          longitude: 77.5946,
          latitude: 12.9716,
          zoom: 10.5
        }}
        mapStyle="https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json"
        attributionControl={false}
      >
        <NavigationControl position="bottom-right" />
        {children}
      </Map>
      <div className="absolute top-4 left-4 z-10 flex gap-2">
        <span className="px-3 py-1 bg-[#0f172a]/90 backdrop-blur-md border border-white/10 rounded-full text-xs font-semibold text-slate-300 shadow-lg">
          Flood Risk
        </span>
        <span className="px-3 py-1 bg-[#0f172a]/90 backdrop-blur-md border border-white/10 rounded-full text-xs font-semibold text-slate-500 shadow-lg">
          Traffic Stress
        </span>
        <span className="px-3 py-1 bg-[#0f172a]/90 backdrop-blur-md border border-white/10 rounded-full text-xs font-semibold text-slate-500 shadow-lg">
          AQI
        </span>
      </div>
    </div>
  );
}
