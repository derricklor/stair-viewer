import { IconPalette, IconEyeOff, IconEye, IconSaveTemplate } from './Icon.jsx';
import { TEXTURE_OPTIONS } from '../utils/textures.js';

function RightPanel({ 
  object,
  onObjectChange = () => {}
}) {
  const properties = object || {
    id: null,
    name: 'Object',
    type: 'Mesh',
    meshSize: { width: 1, height: 1, depth: 1 },
    transform: { position: [0, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1] },
    material: { color: '#0f3460', roughness: 0.5, metalness: 0.1 },
    visible: true,
    locked: false,
  };

  const updateProperty = (prop, value) => {
    onObjectChange(object.id, prop, value);
  };

  const updateMeshSize = (prop, value) => {
    onObjectChange(object.id, 'meshSize', { ...properties.meshSize, [prop]: value });
  };

  // Helper: normalize rotation to object format
  const normalizeRotation = (rotation) => {
    if (typeof rotation === 'object' && rotation !== null && 'pitch' in rotation) {
      return rotation; // Already in object format
    }
    // Convert array [x, y, z] to object { pitch, roll, yaw }
    return {
      pitch: rotation[0] || 0,
      roll: rotation[1] || 0,
      yaw: rotation[2] || 0
    };
  };

  // Update rotation axis (pitch, roll, yaw)
  const updateRotation = (axis, value) => {
    const currentRotation = properties.transform.rotation || [0, 0, 0];
    const normalizedRotation = normalizeRotation(currentRotation);
    updateProperty('transform', {
      ...properties.transform,
      rotation: {
        ...normalizedRotation,
        [axis]: parseFloat(value)
      }
    });
  };

  // Reset all rotation axes to zero
  const resetAllRotation = () => {
    const currentRotation = properties.transform.rotation || [0, 0, 0];
    const normalizedRotation = normalizeRotation(currentRotation);
    updateProperty('transform', {
      ...properties.transform,
      rotation: {
        pitch: 0,
        roll: 0,
        yaw: 0
      }
    });
  };

  // Legacy handler for backward compatibility
  const updateObjectProperty = (id, prop, value) => {
    onObjectChange(id, prop, value);
  };

  return (
    <aside id="right-panel" className="absolute right-0 top-0 h-1/2 bottom-0 w-80 bg-gray-900/90 backdrop-blur-sm border border-gray-700 flex flex-col">
      <div className="p-4 border-b border-gray-700 flex items-center justify-between">
        <h2 className="text-white font-semibold text-lg">Properties</h2>
        <div className="flex items-center gap-2">
          <button
            className="p-2 hover:bg-gray-800 rounded-lg text-gray-400 hover:text-white transition-all"
            title="Save as Template">
            <IconSaveTemplate size={18} />
          </button>
          <button
            className="p-2 hover:bg-gray-800 rounded-lg text-gray-400 hover:text-white transition-all"
            title="Clear Properties">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
            </svg>
          </button>
        </div>
      </div>

      {!object || !object.id ? (
        <div className="flex-1 flex items-center justify-center p-8 text-center">
          <div className="text-gray-400">
            <div className="mb-2">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="mx-auto opacity-50">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                <line x1="12" y1="22.08" x2="12" y2="12" />
              </svg>
            </div>
            <p className="text-sm">Select an object to edit its properties</p>
          </div>
        </div>
      ) : (
        <>
          <div className="p-4 border-b border-gray-700">
            <h3 className="text-white font-medium">{properties.name}</h3>
            <p className="text-gray-500 text-xs">{properties.type}</p>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {/* Visibility */}
            <div className="flex items-center justify-between">
              <span className="text-gray-300 text-sm">Visible</span>
              <button
                onClick={() => updateProperty('visible', !properties.visible)}
                className={`w-12 h-6 rounded-full transition-all ${
                  properties.visible ? 'bg-blue-600' : 'bg-gray-600'
                }`}
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full transition-all ${
                    properties.visible ? 'translate-x-6' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>

            {/* Lock Status */}
            <div className="flex items-center justify-between">
              <span className="text-gray-300 text-sm">Locked</span>
              <button
                onClick={() => updateProperty('locked', !properties.locked)}
                className={`w-12 h-6 rounded-full transition-all ${
                  properties.locked ? 'bg-blue-600' : 'bg-gray-600'
                }`}
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full transition-all ${
                    properties.locked ? 'translate-x-6' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>

            {/* Dimensions */}
            {properties.type === 'Mesh' && (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-gray-400">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="opacity-50">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <path d="M3 9h18M9 21V9" />
                  </svg>
                  <span className="text-xs font-medium uppercase">Dimensions</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="text-gray-500 text-xs block mb-1">Width</label>
                    <input
                      type="number"
                      step="0.1"
                      value={properties.meshSize.width}
                      onChange={(e) => updateMeshSize('width', parseFloat(e.target.value))}
                      className="w-full bg-gray-800 border border-gray-700 rounded px-2 py-1 text-gray-300 text-sm focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="text-gray-500 text-xs block mb-1">Height</label>
                    <input
                      type="number"
                      step="0.1"
                      value={properties.meshSize.height}
                      onChange={(e) => updateMeshSize('height', parseFloat(e.target.value))}
                      className="w-full bg-gray-800 border border-gray-700 rounded px-2 py-1 text-gray-300 text-sm focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="text-gray-500 text-xs block mb-1">Depth</label>
                    <input
                      type="number"
                      step="0.1"
                      value={properties.meshSize.depth}
                      onChange={(e) => updateMeshSize('depth', parseFloat(e.target.value))}
                      className="w-full bg-gray-800 border border-gray-700 rounded px-2 py-1 text-gray-300 text-sm focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Transform */}
            {properties.type === 'Mesh' && (
              <div className="space-y-5">
                <div className="flex items-center gap-2 text-gray-400">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="opacity-50">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <path d="M3 9h18M9 21V9" />
                  </svg>
                  <span className="text-xs font-medium uppercase">Transform</span>
                </div>

                {/* Position Controls */}
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="text-gray-500 text-xs block mb-1">Position X</label>
                    <input
                      type="number"
                      step="0.1"
                      value={properties.transform.position[0]}
                      onChange={(e) => updateProperty('transform', {
                        ...properties.transform,
                        position: [parseFloat(e.target.value), properties.transform.position[1], properties.transform.position[2]]
                      })}
                      className="w-full bg-gray-800 border border-gray-700 rounded px-2 py-1 text-gray-300 text-sm focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="text-gray-500 text-xs block mb-1">Position Y</label>
                    <input
                      type="number"
                      step="0.1"
                      value={properties.transform.position[1]}
                      onChange={(e) => updateProperty('transform', {
                        ...properties.transform,
                        position: [properties.transform.position[0], parseFloat(e.target.value), properties.transform.position[2]]
                      })}
                      className="w-full bg-gray-800 border border-gray-700 rounded px-2 py-1 text-gray-300 text-sm focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="text-gray-500 text-xs block mb-1">Position Z</label>
                    <input
                      type="number"
                      step="0.1"
                      value={properties.transform.position[2]}
                      onChange={(e) => updateProperty('transform', {
                        ...properties.transform,
                        position: [properties.transform.position[0], properties.transform.position[1], parseFloat(e.target.value)]
                      })}
                      className="w-full bg-gray-800 border border-gray-700 rounded px-2 py-1 text-gray-300 text-sm focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                {/* Euler Angle Rotation Controls - Pitch, Roll, Yaw */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-gray-400">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="opacity-50">
                      <circle cx="12" cy="12" r="3" />
                      <path d="M12 1v6m0 6v6M5.6 5.6l4.2 4.2m4.2 4.2l4.2 4.2" />
                    </svg>
                    <span className="text-xs font-medium uppercase">Rotation</span>
                  </div>

                  {/* Pitch Control (X-axis) */}
                  <div className="space-y-2">
                    <label className="text-gray-500 text-[10px] mb-1.5 flex items-center gap-1">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#6366f1]">
                        <path d="M7 17L17 7M17 7H7M17 7V17" />
                      </svg>
                      <span>Pitch</span>
                      <span className="ml-auto text-[#8a8a9a]">(X-axis)</span>
                    </label>
                    <input
                      type="range"
                      id="pitch-control"
                      aria-label="Pitch rotation - X axis tilt"
                      aria-describedby="pitch-value"
                      min="-180"
                      max="180"
                      step="1"
                      value={properties.transform.rotation.pitch || 0}
                      onChange={(e) => updateRotation('pitch', parseFloat(e.target.value))}
                      className="w-full bg-gray-800 rounded-lg accent-[#6366f1]"
                    />
                    <div className="flex justify-between items-center">
                      <span className="text-[#5a5a6a] text-[10px]">-180°</span>
                      <span id="pitch-value" className="text-[#0f3460] font-mono text-xs">{(properties.transform.rotation.pitch || 0)}°</span>
                      <span className="text-[#5a5a6a] text-[10px]">180°</span>
                    </div>
                  </div>

                  {/* Roll Control (Y-axis) */}
                  <div className="space-y-2">
                    <label className="text-gray-500 text-[10px] mb-1.5 flex items-center gap-1">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#6366f1]">
                        <path d="M12 3v18m0 0l-4-4m4 4l4-4" />
                      </svg>
                      <span>Roll</span>
                      <span className="ml-auto text-[#8a8a9a]">(Y-axis)</span>
                    </label>
                    <input
                      type="range"
                      id="roll-control"
                      aria-label="Roll rotation - Y axis bank"
                      aria-describedby="roll-value"
                      min="-180"
                      max="180"
                      step="1"
                      value={properties.transform.rotation.roll || 0}
                      onChange={(e) => updateRotation('roll', parseFloat(e.target.value))}
                      className="w-full bg-gray-800 rounded-lg accent-[#6366f1]"
                    />
                    <div className="flex justify-between items-center">
                      <span className="text-[#5a5a6a] text-[10px]">-180°</span>
                      <span id="roll-value" className="text-[#0f3460] font-mono text-xs">{(properties.transform.rotation.roll || 0)}°</span>
                      <span className="text-[#5a5a6a] text-[10px]">180°</span>
                    </div>
                  </div>

                  {/* Yaw Control (Z-axis) */}
                  <div className="space-y-2">
                    <label className="text-gray-500 text-[10px] mb-1.5 flex items-center gap-1">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#6366f1]">
                        <path d="M12 18c4.4 0 8-3.6 8-8s-3.6-8-8-8-8 3.6-8 8 3.6 8 8 8z" />
                        <path d="M12 14V8m0 0l-3-3m3 3l3-3" />
                      </svg>
                      <span>Yaw</span>
                      <span className="ml-auto text-[#8a8a9a]">(Z-axis)</span>
                    </label>
                    <input
                      type="range"
                      id="yaw-control"
                      aria-label="Yaw rotation - Z axis horizontal rotation"
                      aria-describedby="yaw-value"
                      min="-180"
                      max="180"
                      step="1"
                      value={properties.transform.rotation.yaw || 0}
                      onChange={(e) => updateRotation('yaw', parseFloat(e.target.value))}
                      className="w-full bg-gray-800 rounded-lg accent-[#6366f1]"
                    />
                    <div className="flex justify-between items-center">
                      <span className="text-[#5a5a6a] text-[10px]">-180°</span>
                      <span id="yaw-value" className="text-[#0f3460] font-mono text-xs">{(properties.transform.rotation.yaw || 0)}°</span>
                      <span className="text-[#5a5a6a] text-[10px]">180°</span>
                    </div>
                  </div>

                  {/* Reset All Rotation Button */}
                  <button
                    onClick={resetAllRotation}
                    className="w-full text-gray-500 hover:text-[#6366f1] text-xs py-1.5 flex items-center justify-center gap-1.5 transition-colors"
                    title="Reset all rotation angles to zero"
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                      <path d="M3 3v5h5" />
                    </svg>
                    <span>Reset All</span>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </button>

                </div>
              </div>
            )}

            {/* Materials */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-gray-400">
                <IconPalette size={14} />
                <span className="text-xs font-medium uppercase">Materials</span>
              </div>
              <div className="space-y-3">
                <div>
                  <label htmlFor="texture-select" className="text-gray-500 text-xs block mb-1">Texture</label>
                  <select
                    id="texture-select"
                    value={properties.material.texture || 'none'}
                    onChange={(e) => updateProperty('material', { ...properties.material, texture: e.target.value })}
                    className="w-full bg-gray-800 border border-gray-700 rounded px-2 py-1.5 text-gray-300 text-sm focus:outline-none focus:border-blue-500"
                  >
                    {TEXTURE_OPTIONS.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-gray-500 text-xs block mb-1">Color</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={properties.material.color}
                      onChange={(e) => updateProperty('material', { ...properties.material, color: e.target.value })}
                      className="w-10 h-8 bg-gray-800 rounded cursor-pointer"
                    />
                    <span className="text-gray-300 text-sm font-mono">{properties.material.color}</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-gray-500 text-xs block mb-1">Roughness</label>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.1"
                      value={properties.material.roughness}
                      onChange={(e) => updateProperty('material', {
                        ...properties.material,
                        roughness: parseFloat(e.target.value)
                      })}
                      className="w-full bg-gray-800 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="text-gray-500 text-xs block mb-1">Metalness</label>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.1"
                      value={properties.material.metalness}
                      onChange={(e) => updateProperty('material', {
                        ...properties.material,
                        metalness: parseFloat(e.target.value)
                      })}
                      className="w-full bg-gray-800 rounded-lg"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </aside>
  );
}

export default RightPanel;
