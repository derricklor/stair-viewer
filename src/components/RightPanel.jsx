import { IconPalette, IconEyeOff, IconEye, IconSaveTemplate } from './Icon.jsx';
import { TEXTURE_OPTIONS } from '../utils/textures.js';
import LeverSlider from './LeverSlider.jsx';

function RightPanel({
  object,
  onObjectChange = () => { }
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
    if (properties.locked && prop !== 'locked') return;
    onObjectChange(object.id, prop, value);
  };

  const updateMeshSize = (prop, value) => {
    if (properties.locked) return;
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
                disabled={properties.locked}
                onClick={() => updateProperty('visible', !properties.visible)}
                className={`w-12 h-6 rounded-full transition-all ${properties.visible ? 'bg-blue-600' : 'bg-gray-600'
                  } ${properties.locked ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full transition-all ${properties.visible ? 'translate-x-6' : 'translate-x-0.5'
                    }`}
                />
              </button>
            </div>

            {/* Lock Status */}
            <div className="flex items-center justify-between">
              <span className="text-gray-300 text-sm">Locked</span>
              <button
                onClick={() => updateProperty('locked', !properties.locked)}
                className={`w-12 h-6 rounded-full transition-all ${properties.locked ? 'bg-blue-600' : 'bg-gray-600'
                  }`}
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full transition-all ${properties.locked ? 'translate-x-6' : 'translate-x-0.5'
                    }`}
                />
              </button>
            </div>

            <fieldset
              disabled={properties.locked}
              className={`space-y-6 ${properties.locked ? 'opacity-50 cursor-not-allowed select-none' : ''}`}
            >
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
                    <LeverSlider
                      label="Width"
                      value={properties.meshSize.width}
                      min={0.1}
                      step={0.1}
                      onChange={(val) => updateMeshSize('width', val)}
                    />
                    <LeverSlider
                      label="Height"
                      value={properties.meshSize.height}
                      min={0.1}
                      step={0.1}
                      onChange={(val) => updateMeshSize('height', val)}
                    />
                    <LeverSlider
                      label="Depth"
                      value={properties.meshSize.depth}
                      min={0.1}
                      step={0.1}
                      onChange={(val) => updateMeshSize('depth', val)}
                    />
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
                    <LeverSlider
                      label="X"
                      value={properties.transform.position[0]}
                      step={0.1}
                      onChange={(val) => updateProperty('transform', {
                        ...properties.transform,
                        position: [val, properties.transform.position[1], properties.transform.position[2]]
                      })}
                    />
                    <LeverSlider
                      label="Y"
                      value={properties.transform.position[1]}
                      step={0.1}
                      onChange={(val) => updateProperty('transform', {
                        ...properties.transform,
                        position: [properties.transform.position[0], val, properties.transform.position[2]]
                      })}
                    />
                    <LeverSlider
                      label="Z"
                      value={properties.transform.position[2]}
                      step={0.1}
                      onChange={(val) => updateProperty('transform', {
                        ...properties.transform,
                        position: [properties.transform.position[0], properties.transform.position[1], val]
                      })}
                    />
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

                    {/* Pitch, Roll, Yaw Lever Sliders */}
                    <div className="grid grid-cols-3 gap-2">
                      <LeverSlider
                        label="Pitch"
                        value={properties.transform.rotation.pitch || 0}
                        min={-180}
                        max={180}
                        step={2}
                        decimals={0}
                        suffix="°"
                        onChange={(val) => updateRotation('pitch', val)}
                      />
                      <LeverSlider
                        label="Roll"
                        value={properties.transform.rotation.roll || 0}
                        min={-180}
                        max={180}
                        step={2}
                        decimals={0}
                        suffix="°"
                        onChange={(val) => updateRotation('roll', val)}
                      />
                      <LeverSlider
                        label="Yaw"
                        value={properties.transform.rotation.yaw || 0}
                        min={-180}
                        max={180}
                        step={2}
                        decimals={0}
                        suffix="°"
                        onChange={(val) => updateRotation('yaw', val)}
                      />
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
            </fieldset>
          </div>
        </>
      )}
    </aside>
  );
}

export default RightPanel;
