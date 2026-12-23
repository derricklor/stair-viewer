import { useState } from 'react';
import { IconEye, IconEyeOff, IconLock, IconUnlock, IconLayers, IconTrash2, IconBox, IconRiser, IconTread, IconSaveTemplate } from './Icon.jsx';

const layerTypes = ['Mesh', 'Light', 'Camera', 'Group'];

function LayersPanel({
  objects = [],
  selectedObjectId,
  onSelectObject,
  onToggleVisibility,
  onToggleLock,
  onUpdateProperty,
  onDeleteObject,
  onSaveTemplate
}) {



  // If selectedObjectId is null and there are objects, select the first one
  const effectiveSelectedId = selectedObjectId || (objects.length > 0 ? objects[0].id : null);
  const selectedObject = objects.find(obj => obj.id === effectiveSelectedId);

  return (
    <aside id="layers-panel" className="absolute left-0 top-1/4 h-1/2 bottom-0 w-64 bg-gray-900/90 backdrop-blur-sm border border-gray-700 flex flex-col">
      <div className="p-4 border-b border-gray-700">
        <h2 className="text-white font-semibold text-lg flex items-center justify-between gap-2">
          <span className="flex items-center gap-2">
            <IconLayers size={18} />
            Layers
          </span>
          <button
            className="p-1 rounded hover:bg-gray-600 transition-all text-gray-300 hover:text-white"
            onClick={onSaveTemplate}>
            <IconSaveTemplate size={18} />
          </button>
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto p-2">
        {objects.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            <IconLayers size={32} className="mx-auto mb-2 opacity-50" />
            <p className="text-sm">No layers</p>
          </div>
        ) : (
          <>
            <div className="space-y-1">
              {objects.map((obj) => (
                <div
                  key={obj.id}
                  className={`relative flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition-all ${effectiveSelectedId === obj.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white'
                    }`}
                  onClick={() => onSelectObject(obj.id)}
                >
                  {/* Visibility Toggle */}
                  <button
                    className={`p-1 rounded hover:bg-gray-600 transition-all ${obj.visible ? 'text-white' : 'text-gray-500'
                      }`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleVisibility(obj.id);
                    }}
                  >
                    {obj.visible ? <IconEye size={14} /> : <IconEyeOff size={14} />}
                  </button>

                  {/* Lock Toggle */}
                  <button
                    className={`p-1 rounded hover:bg-gray-600 transition-all ${obj.locked ? 'text-white' : 'text-gray-500'
                      }`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleLock(obj.id);
                    }}
                  >
                    {obj.locked ? <IconLock size={14} /> : <IconUnlock size={14} />}
                  </button>

                  {/* Object Name */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1">
                      {obj.name === 'Box' && <IconBox size={14} />}
                      {obj.name === 'Riser' && <IconRiser size={14} />}
                      {obj.name === 'Tread' && <IconTread size={14} />}
                      <span className="text-sm truncate">{obj.name}</span>
                    </div>
                  </div>

                  {/* Delete Button */}
                  <button
                    disabled={obj.locked}
                    title={obj.locked ? 'Object is locked' : 'Delete object'}
                    className={`p-1 rounded transition-all ${obj.locked
                        ? 'text-gray-500 opacity-50 cursor-not-allowed'
                        : 'text-white hover:bg-gray-600'
                      }`}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (obj.locked) return;
                      onDeleteObject(obj.id);
                    }}
                  >
                    <IconTrash2 size={14} />
                  </button>
                </div>
              ))}
            </div>


          </>
        )}
      </div>


    </aside>
  );
}

export default LayersPanel;
