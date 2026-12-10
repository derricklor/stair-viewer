import { useState } from 'react';
import { IconSun, IconGlobe, IconSparkles, IconInfo } from './Icon.jsx';

function LightingPanel({
  ambientIntensity = 0.5,
  directionalIntensity = 1,
  directionalPosition = [5, 10, 5],
  directionalColor = 0xffffff,
  pointIntensity = 0.5,
  pointPosition = [0, 5, 0],
  ambientVisible = true,
  directionalVisible = true,
  pointVisible = true,
  setAmbientIntensity,
  setDirectionalIntensity,
  setDirectionalPosition,
  setPointIntensity,
  setPointPosition,
  setDirectionalColor,
  setAmbientVisible,
  setDirectionalVisible,
  setPointVisible,
}) {
  const updateDirectionalPosition = (axis, value) => {
    const newPos = [...directionalPosition, 5, 10, 5];
    newPos[axis] = parseFloat(value);
    setDirectionalPosition(newPos);
  };

  const updatePointPosition = (axis, value) => {
    const newPos = [...pointPosition, 0, 5, 0];
    newPos[axis] = parseFloat(value);
    setPointPosition(newPos);
  };

  return (
    <aside id="lighting-panel" className="absolute bottom-0 right-0 w-72 h-1/4 bg-gray-900/90 backdrop-blur-sm border-t border-r border-gray-700 flex flex-col">
      <div className="p-4 border-b border-gray-700">
        <h2 className="text-white font-semibold text-lg">Lighting</h2>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Ambient Light */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <IconInfo size={12} className="text-blue-400 cursor-help" />
            <span className="italic">Ambient light - fills the scene</span>
          </div>
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-gray-300 text-sm">
              <input
                type="checkbox"
                checked={ambientVisible}
                onChange={(e) => setAmbientVisible(e.target.checked)}
              />
              Visible
            </label>
            <input
              type="range"
              min="0"
              max="3"
              step="0.1"
              value={ambientIntensity}
              onChange={(e) => setAmbientIntensity(parseFloat(e.target.value))}
              className="w-24"
            />
          </div>
          <div className="flex justify-between text-xs text-gray-500">
            <span>0</span>
            <span>Intensity</span>
            <span>3</span>
          </div>
        </div>

        {/* Directional Light */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <IconInfo size={12} className="text-blue-400 cursor-help" />
            <span className="italic">Directional light - main light source</span>
          </div>
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-gray-300 text-sm">
              <input
                type="checkbox"
                checked={directionalVisible}
                onChange={(e) => setDirectionalVisible(e.target.checked)}
              />
              Visible
            </label>
            <input
              type="range"
              min="0"
              max="3"
              step="0.1"
              value={directionalIntensity}
              onChange={(e) => setDirectionalIntensity(parseFloat(e.target.value))}
              className="w-24"
            />
          </div>
          <div className="flex justify-between text-xs text-gray-500">
            <span>0</span>
            <span>Intensity</span>
            <span>3</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <IconInfo size={12} className="text-blue-400 cursor-help" />
            <span className="italic">Position (X, Y, Z) - adjust light direction</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="text-xs text-gray-500 block mb-1">X</label>
              <input
                type="number"
                step="0.1"
                value={directionalPosition[0]}
                onChange={(e) => updateDirectionalPosition(0, e.target.value)}
                className="w-full px-2 py-1 bg-gray-800 border border-gray-600 rounded text-gray-300 text-sm"
              />
            </div>
            <div>
              <label className="text-xs text-gray-500 block mb-1">Y</label>
              <input
                type="number"
                step="0.1"
                value={directionalPosition[1]}
                onChange={(e) => updateDirectionalPosition(1, e.target.value)}
                className="w-full px-2 py-1 bg-gray-800 border border-gray-600 rounded text-gray-300 text-sm"
              />
            </div>
            <div>
              <label className="text-xs text-gray-500 block mb-1">Z</label>
              <input
                type="number"
                step="0.1"
                value={directionalPosition[2]}
                onChange={(e) => updateDirectionalPosition(2, e.target.value)}
                className="w-full px-2 py-1 bg-gray-800 border border-gray-600 rounded text-gray-300 text-sm"
              />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <IconInfo size={12} className="text-blue-400 cursor-help" />
              <label>Color</label>
            </div>
            <input
              type="color"
              value={directionalColor}
              onChange={(e) => {
                setDirectionalColor(e.target.value);
              }}
              className="w-full h-8 rounded cursor-pointer bg-transparent border border-gray-600"
              title="Select light color"
            />
          </div>
        </div>

        {/* Point Light */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <IconInfo size={12} className="text-blue-400 cursor-help" />
            <span className="italic">Point light - radial light source</span>
          </div>
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-gray-300 text-sm">
              <input
                type="checkbox"
                checked={pointVisible}
                onChange={(e) => setPointVisible(e.target.checked)}
              />
              Visible
            </label>
            <input
              type="range"
              min="0"
              max="3"
              step="0.1"
              value={pointIntensity}
              onChange={(e) => setPointIntensity(parseFloat(e.target.value))}
              className="w-24"
            />
          </div>
          <div className="flex justify-between text-xs text-gray-500">
            <span>0</span>
            <span>Intensity</span>
            <span>3</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <IconInfo size={12} className="text-blue-400 cursor-help" />
            <span className="italic">Position (X, Y, Z) - move light source</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="text-xs text-gray-500 block mb-1">X</label>
              <input
                type="number"
                step="0.1"
                value={pointPosition[0]}
                onChange={(e) => updatePointPosition(0, e.target.value)}
                className="w-full px-2 py-1 bg-gray-800 border border-gray-600 rounded text-gray-300 text-sm"
              />
            </div>
            <div>
              <label className="text-xs text-gray-500 block mb-1">Y</label>
              <input
                type="number"
                step="0.1"
                value={pointPosition[1]}
                onChange={(e) => updatePointPosition(1, e.target.value)}
                className="w-full px-2 py-1 bg-gray-800 border border-gray-600 rounded text-gray-300 text-sm"
              />
            </div>
            <div>
              <label className="text-xs text-gray-500 block mb-1">Z</label>
              <input
                type="number"
                step="0.1"
                value={pointPosition[2]}
                onChange={(e) => updatePointPosition(2, e.target.value)}
                className="w-full px-2 py-1 bg-gray-800 border border-gray-600 rounded text-gray-300 text-sm"
              />
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default LightingPanel;
