import { useState, useCallback, useEffect } from 'react';
import Scene from './components/Scene.jsx';
import LeftPanel from './components/LeftPanel.jsx';
import LayersPanel from './components/LayersPanel.jsx';
import RightPanel from './components/RightPanel.jsx';
import OrbitControlsPanel from './components/OrbitControlsPanel.jsx';
import LightingPanel from './components/LightingPanel.jsx';

// Default sizes for different component types
const DEFAULT_SIZE = {
  box: { width: 1, height: 1, depth: 1 },
  riser: { width: 1, height: 1, depth: 0.5 },
  tread: { width: 1, height: 0.5, depth: 1 },
};

// Get default size for a type
const getDefaultSize = (typeId) => DEFAULT_SIZE[typeId] || DEFAULT_SIZE.box;

// Get name for a type
const getTypeName = (typeId) => {
  const names = { box: 'Box', riser: 'Riser', tread: 'Tread' };
  return names[typeId] || 'Box';
};

// Get last object of a specific type
const getLastOfType = (objects, typeId) => {
  const typeObjects = objects.filter(obj => obj.name === getTypeName(typeId));
  return typeObjects.length > 0 ? typeObjects[typeObjects.length - 1] : null;
};

function App() {
  const [objects, setObjects] = useState([
    {
      id: 1,
      name: 'Box',
      type: 'Mesh',
      meshSize: { width: 1, height: 1, depth: 1 },
      transform: { position: [0, 0, 0], rotation: { pitch: 0, roll: 0, yaw: 0 }, scale: [1, 1, 1] },
      material: { color: 0x0f3460, texture: 'none' },
      visible: true,
      locked: false,
    },
  ]);

  const [selectedObjectId, setSelectedObjectId] = useState(1);
  const [autoRotate, setAutoRotate] = useState(false);
  const [autoRotateSpeed, setAutoRotateSpeed] = useState(0.5);
  const [savedTemplates, setSavedTemplates] = useState([]);

  // Lighting state
  const [ambientIntensity, setAmbientIntensity] = useState(0.5);
  const [directionalIntensity, setDirectionalIntensity] = useState(1);
  const [directionalPosition, setDirectionalPosition] = useState([5, 10, 5]);
  const [directionalColor, setDirectionalColor] = useState(0xffffff);
  const [pointIntensity, setPointIntensity] = useState(0.5);
  const [pointPosition, setPointPosition] = useState([0, 5, 0]);
  const [ambientVisible, setAmbientVisible] = useState(true);
  const [directionalVisible, setDirectionalVisible] = useState(true);
  const [pointVisible, setPointVisible] = useState(true);

  // Migration function - converts old rotation array format to new object format
  const migrateRotation = (obj) => {
    // Handle undefined rotation
    if (!obj.rotation) {
      return { pitch: 0, roll: 0, yaw: 0 };
    }
    // Already migrated (object format)
    if (typeof obj.rotation === 'object' && 'pitch' in obj.rotation) {
      return obj.rotation;
    }
    // Convert array [rx, ry, rz] to object { pitch, roll, yaw }
    return {
      pitch: obj.rotation[0] || 0,
      roll: obj.rotation[1] || 0,
      yaw: obj.rotation[2] || 0
    };
  };

  useEffect(() => {
    // Load saved templates from localStorage on startup
    const templates = JSON.parse(localStorage.getItem('stair-viewer-templates')) || [];
    
    // Apply migration to all objects in templates
    const migratedObjects = templates.map(template => {
      const parsed = JSON.parse(template);
      return parsed.map(obj => ({
        ...obj,
        rotation: migrateRotation(obj)
      }));
    });
    
    setSavedTemplates(migratedObjects);
  }, []);

  // Add new object with type-specific defaults and offset logic
  const addObject = useCallback((typeId = 'box') => {
    const newId = objects.length > 0 ? Math.max(...objects.map(o => o.id)) + 1 : 1;
    const size = getDefaultSize(typeId);
    // If no objects exist, place the default object at the origin
    if (objects.length === 0) {
      const newObject = {
        id: newId,
        name: getTypeName(typeId),
        type: 'Mesh',
        meshSize: size,
        transform: { position: [0, 0, 0], rotation: { pitch: 0, roll: 0, yaw: 0 }, scale: [1, 1, 1] },
        material: { color: 0x0f3460, texture: 'none' },
        visible: true,
        locked: false,
      };
      setObjects([...objects, newObject]);
      setSelectedObjectId(newId);
      return;
    }

    // Get last object of the same type for size, scale, offset, and material
    const lastOfType = getLastOfType(objects, typeId);
    const newSize = lastOfType?.meshSize ? { ...lastOfType.meshSize } : { ...size };
    const newScale = lastOfType?.transform?.scale ? [...lastOfType.transform.scale] : [1, 1, 1];
    const newObject = {
      id: newId,
      name: getTypeName(typeId),
      type: 'Mesh',
      meshSize: newSize,
      // Offset logic: different for box, riser, and tread
      transform: {
        position: [
          // X position stays at 0 (no offset in width direction)
          0,
          // Y position: offset by effective height (vertical stacking)
          (lastOfType?.transform.position[1] || 0) + newSize.height * newScale[1],
          // Z position: offset by effective depth (horizontal stacking)
          (lastOfType?.transform.position[2] || 0) + newSize.depth * newScale[2],
        ],
        rotation: { pitch: 0, roll: 0, yaw: 0 },
        scale: newScale,
      },
      //use color and texture of last object of same type
      material: {
        color: lastOfType?.material.color || 0x0f3460,
        texture: lastOfType?.material.texture || 'none',
      },
      visible: true,
      locked: false,
    };
    setObjects([...objects, newObject]);
    setSelectedObjectId(newId);
  }, [objects]);

  // Update object property (prevent edits while locked, except unlocking)
  const updateObjectProperty = useCallback((objectId, property, value) => {
    setObjects(prevObjects => prevObjects.map(obj => {
      if (obj.id === objectId) {
        if (obj.locked && property !== 'locked') {
          return obj;
        }
        return { ...obj, [property]: value };
      }
      return obj;
    }));
  }, []);

  // Toggle visibility
  const toggleVisibility = useCallback((objectId) => {
    setObjects(objects.map(obj => {
      if (obj.id === objectId) {
        return { ...obj, visible: !obj.visible };
      }
      return obj;
    }));
  }, [objects]);

  // Toggle lock
  const toggleLock = useCallback((objectId) => {
    setObjects(objects.map(obj => {
      if (obj.id === objectId) {
        return { ...obj, locked: !obj.locked };
      }
      return obj;
    }));
  }, [objects]);

  // delete object (prevent deletion while locked)
  const deleteObject = useCallback((objectId) => {
    const target = objects.find(obj => obj.id === objectId);
    if (!target || target.locked) return;

    const newObjects = objects.filter(obj => obj.id !== objectId);
    // If deleting the last object, clear selectedObjectId
    if (newObjects.length === 0) {
      setSelectedObjectId(null);
    } else if (objectId === selectedObjectId) {
      // If selected object was deleted, select the first remaining object
      setSelectedObjectId(newObjects[0].id);
    }
    setObjects(newObjects);
  }, [objects, selectedObjectId]);

  // Lighting setters (useState already provides these)

  //save template
  const saveTemplate = useCallback(() => {
    //create a single entry in localstorage using array of object templates
    const arrayOfTemplates = JSON.parse(localStorage.getItem('stair-viewer-templates')) || [];
    const template = JSON.stringify(objects);
    arrayOfTemplates.push(template);
    localStorage.setItem('stair-viewer-templates', JSON.stringify(arrayOfTemplates));
    // Update savedTemplates state to trigger re-render
    setSavedTemplates(arrayOfTemplates);
  }, [objects]);

  //directly load the template into objects state
  const loadTemplate = useCallback((template) => {
    setObjects(JSON.parse(template));
  }, []);

  // Delete a template by index
  const deleteTemplate = useCallback((templateIndex) => {
    const updatedTemplates = JSON.parse(localStorage.getItem('stair-viewer-templates')) || [];
    updatedTemplates.splice(templateIndex, 1);
    localStorage.setItem('stair-viewer-templates', JSON.stringify(updatedTemplates));
    // Update state
    setSavedTemplates(updatedTemplates);
  }, []);

  // Callback to update savedTemplates state
  const handleDeleteTemplate = useCallback((newTemplates) => {
    setSavedTemplates(newTemplates);
  }, []);

  // Get selected object
  const selectedObject = objects.find(obj => obj.id === selectedObjectId);

  return (
    <div className="w-full h-screen bg-gray-900 overflow-hidden relative">
      {/* Scene - behind all panels */}
      <div className="w-full h-full absolute inset-0 z-0">
        <Scene 
          objects={objects} 
          selectedObjectId={selectedObjectId}
          onSelectObject={setSelectedObjectId}
          autoRotate={autoRotate} 
          autoRotateSpeed={autoRotateSpeed}
          ambientIntensity={ambientIntensity}
          directionalIntensity={directionalIntensity}
          directionalPosition={directionalPosition}
          directionalColor={directionalColor}
          pointIntensity={pointIntensity}
          pointPosition={pointPosition}
          ambientVisible={ambientVisible}
          directionalVisible={directionalVisible}
          pointVisible={pointVisible}
        />
      </div>
      
      {/* Left Panel */}
      <LeftPanel 
      onAddObject={addObject} 
      onLoadTemplate={loadTemplate}
      savedTemplates={savedTemplates}
      deleteTemplate={deleteTemplate}
      onDeleteTemplate={handleDeleteTemplate}
      />
      
      {/* Layers Panel */}
      <LayersPanel 
        objects={objects} 
        selectedObjectId={selectedObjectId}
        onSelectObject={setSelectedObjectId}
        onToggleVisibility={toggleVisibility}
        onToggleLock={toggleLock}
        onUpdateProperty={updateObjectProperty}
        onDeleteObject={deleteObject}
        onSaveTemplate={saveTemplate}
        
      />
      
      {/* Right Panel */}
      <RightPanel 
        object={selectedObject}
        onObjectChange={updateObjectProperty}
      />
      
      {/* Lighting Panel - bottom right */}
      <LightingPanel
        className="absolute bottom-0 right-0 w-72 h-1/4"
        ambientIntensity={ambientIntensity}
        directionalIntensity={directionalIntensity}
        directionalPosition={directionalPosition}
        directionalColor={directionalColor}
        pointIntensity={pointIntensity}
        pointPosition={pointPosition}
        ambientVisible={ambientVisible}
        directionalVisible={directionalVisible}
        pointVisible={pointVisible}
        setAmbientIntensity={setAmbientIntensity}
        setDirectionalIntensity={setDirectionalIntensity}
        setDirectionalPosition={setDirectionalPosition}
        setDirectionalColor={setDirectionalColor}
        setPointIntensity={setPointIntensity}
        setPointPosition={setPointPosition}
        setAmbientVisible={setAmbientVisible}
        setDirectionalVisible={setDirectionalVisible}
        setPointVisible={setPointVisible}
      />

      {/* Orbit Controls Panel - bottom of screen */}
      <OrbitControlsPanel 
        autoRotate={autoRotate}
        setAutoRotate={setAutoRotate}
        autoRotateSpeed={autoRotateSpeed}
        setAutoRotateSpeed={setAutoRotateSpeed}
      />
    </div>
  );
}

export default App;
