# Stair Viewer - Pitch, Roll, Yaw Rotation Implementation Plan

## Overview

Add Euler angle rotation controls (Pitch, Roll, Yaw) to the stair-viewer application, allowing users to precisely control the rotation of 3D objects around their local axes. This feature complements existing transform controls and provides intuitive angle-based manipulation.

---

## Current State Analysis

### Existing Rotation System
The application currently supports object rotation through:
- **Scene.jsx**: Basic orbit controls for camera
- **RightPanel.jsx**: Transform section with position inputs (X, Y, Z)
- **Box.jsx**: Mesh component with position, rotation, scale props
- **App.jsx**: Object state includes `transform: { position, rotation, scale }`

### Current Implementation
```javascript
// Current rotation in App.jsx
transform: { rotation: [0, 0, 0] }  // Euler angles in radians

// Passed to Box component
<Box 
  position={transform.position} 
  rotation={transform.rotation}
  scale={transform.scale}
/>
```

### Problem
- Users can only set rotation programmatically (no direct UI controls)
- No distinction between pitch, roll, yaw axes
- Rotation values in radians are not intuitive for most users

---

## Feature Requirements

### 1. Data Structure Changes
**Current**: `rotation: [rx, ry, rz]` in radians
**New**: Add separate pitch, roll, yaw in degrees
```javascript
transform: {
  position: [x, y, z],
  rotation: {
    pitch: 0,      // X-axis rotation (degrees) - forward/backward tilt
    roll: 0,       // Y-axis rotation (degrees) - bank/tilt left/right
    yaw: 0         // Z-axis rotation (degrees) - horizontal rotation
  },
  scale: [sx, sy, sz]
}
```

### 2. UI Additions (RightPanel)
Add three new slider controls in the Transform section:
- **Pitch**: -180° to +180° (or -90° to +90° for limited range)
- **Roll**: -180° to +180°
- **Yaw**: -180° to +180°

Each slider should:
- Display current angle value
- Update in real-time
- Show visual preview in 3D viewport

### 3. Three.js Integration
Convert Euler angles from degrees to radians for Three.js:
```javascript
// In Box.jsx or Scene.jsx
mesh.rotation.x = pitch * (Math.PI / 180)
mesh.rotation.y = roll * (Math.PI / 180)
mesh.rotation.z = yaw * (Math.PI / 180)
```

### 4. State Management
- Add pitch, roll, yaw to App.jsx state
- Update rotation values when sliders change
- Sync with existing rotation array for backward compatibility

---

## Implementation Plan

### Phase 1: Data Structure Updates

#### App.jsx Changes
1. Update rotation state structure
2. Add conversion utilities for degrees to radians
3. Modify object creation to use new structure

### Phase 2: Box Component Updates

#### Box.jsx Changes
1. Accept new rotation props (pitch, roll, yaw)
2. Update mesh rotation on prop changes
3. Convert degrees to radians for Three.js

### Phase 3: RightPanel UI Additions

#### Transform Section
Add three new slider controls:
1. Pitch slider with label and value display
2. Roll slider with label and value display
3. Yaw slider with label and value display

Each control includes:
- Axis icon indicator
- Descriptive label
- Range slider input
- Current value display
- Min/Max value labels

### Phase 4: Add Axis Icons

Create new icons for visualization:
- IconArrowUpRight: Represents pitch (X-axis)
- IconArrowRight: Represents roll (Y-axis)
- IconArrowUp: Represents yaw (Z-axis)

### Phase 5: Keyboard Shortcuts (Optional Enhancement)
- P key: Increment pitch by 45°
- R key: Increment roll by 45°
- Y key: Increment yaw by 45°
- Ctrl+P/R/Y: Decrement by 45°

---

## Implementation Details

### 1. Rotation Axis Definitions

| Axis | Euler Angle | Direction | Three.js |
|------|-------------|-----------|----------|
| Pitch | X | Forward/Backward tilt | rotation.x |
| Roll | Y | Bank/tilt left/right | rotation.y |
| Yaw | Z | Horizontal rotation | rotation.z |

### 2. Angle Range Options

**Option A: Full Range** (Recommended)
- Pitch: -180° to +180°
- Roll: -180° to +180°
- Yaw: -180° to +180°

**Option B: Limited Range** (More controlled)
- Pitch: -90° to +90°
- Roll: -180° to +180°
- Yaw: -180° to +180°

### 3. State Update Pattern (Reusing Existing Pattern)

```javascript
// In RightPanel.jsx - reuse existing updateProperty
const updateRotation = (axis, value) => {
  updateProperty('transform', {
    ...properties.transform,
    rotation: {
      ...properties.transform.rotation,
      [axis]: parseFloat(value)
    }
  });
};
```

### 4. Three.js Mesh Update with Conversion

```javascript
useEffect(() => {
  if (meshRef.current) {
    meshRef.current.rotation.x = rotation.pitch * (Math.PI / 180);
    meshRef.current.rotation.y = rotation.roll * (Math.PI / 180);
    meshRef.current.rotation.z = rotation.yaw * (Math.PI / 180);
  }
}, [rotation]);
```

### 5. Backward Compatibility Migration

**Problem**: Existing templates use `rotation: [x,y,z]` array format

**Solution**: Add migration function in App.jsx

```javascript
// Migration function - converts old format to new
const migrateRotation = (obj) => {
  if (typeof obj.rotation === 'object' && 'pitch' in obj.rotation) {
    return obj.rotation; // Already migrated
  }
  // Convert array to object
  return {
    pitch: obj.rotation[0] || 0,
    roll: obj.rotation[1] || 0,
    yaw: obj.rotation[2] || 0
  };
};

// Apply migration on startup
useEffect(() => {
  setObjects(prev => prev.map(obj => ({
    ...obj,
    rotation: migrateRotation(obj)
  })));
}, []);
```n
### 6. UI Enhancements

**Better Labels with Axis Indicators**:
```jsx
<label className="text-[#5a5a6a] text-[10px] mb-1.5 flex items-center gap-1">
  <IconArrowX size={12} className="text-[#6366f1]" />
  <span>Pitch</span>
  <span className="ml-auto text-[#8a8a9a]">(X-axis)</span>
</label>
```

**Keyboard Shortcuts Hint**:
```jsx
<span className="ml-2 text-[#8a8a9a]">(P key)</span>
```

**Reset Button**:
```jsx
<button onClick={() => updateRotation('pitch', 0)} className="text-[#6366f1] text-[10px] hover:underline">
  Reset to 0°
</button>
```

### 7. Accessibility Improvements

**ARIA Labels**:
```jsx
<input
  type="range"
  aria-label="Pitch rotation"
  aria-describedby="pitch-value"
  id="pitch-control"
/>
<span id="pitch-value">{value}°</span>
```n
### 8. Error Handling

**Null Safety**:
```javascript
// In Box.jsx
const rotation = props.rotation || { pitch: 0, roll: 0, yaw: 0 };
```

**Performance**:
```javascript
const rotationRadians = useMemo(() => {
  return [
    rotation.pitch * (Math.PI / 180),
    rotation.roll * (Math.PI / 180),
    rotation.yaw * (Math.PI / 180)
  ];
}, [rotation]);
```n
### 9. Gimbal Lock Warning

**Visual Warning Near Limits**:
```jsx
{Math.abs(rotation.pitch) > 85 && (
  <div className="text-[#f59e0b] text-[10px]">
    ⚠️ Near gimbal lock - consider resetting
  </div>
)}
```n
### 10. Icon Requirements

**Create these new icons** (not in existing Icon.jsx):
- `IconArrowX` - Pitch axis (X-axis)
- `IconArrowY` - Roll axis (Y-axis) 
- `IconArrowZ` - Yaw axis (Z-axis)

---

## Files to Modify

| File | Changes | Lines Changed |
|------|---------|---------------|
| `src/App.jsx` | Update rotation state structure, add migration function | +50 |
| `src/components/Box.jsx` | Accept new rotation props, convert to radians | +30 |
| `src/components/RightPanel.jsx` | Add pitch/roll/yaw sliders with keyboard hints | +100 |
| `src/components/Icon.jsx` | Add 3 new axis indicator icons | +20 |
| `src/index.css` | Import new icons, update styling | +10 |

**Total Estimated Changes**: ~250 lines (with improvements)

---

## Files to Modify

| File | Changes | Lines Changed |
|------|---------|---------------|
| src/App.jsx | Update rotation state structure, add conversion functions | +50 |
| src/components/Box.jsx | Accept new rotation props, update mesh rotation | +30 |
| src/components/RightPanel.jsx | Add pitch/roll/yaw sliders in Transform section | +100 |
| src/components/Icon.jsx | Add axis indicator icons | +20 |
| src/index.css | Import new icons, update styling | +10 |

Total Estimated Changes: ~210 lines

---

## Acceptance Criteria

- [ ] Pitch slider controls X-axis rotation (forward/backward tilt)
- [ ] Roll slider controls Y-axis rotation (bank left/right)
- [ ] Yaw slider controls Z-axis rotation (horizontal rotation)
- [ ] All sliders show current angle in degrees
- [ ] Changes reflect immediately in 3D viewport
- [ ] Labels clearly explain each axis direction with keyboard hints
- [ ] Values update in real-time as user drags sliders
- [ ] Works with existing orbit controls
- [ ] No conflicts with position/scale controls
- [ ] Backward compatible with existing templates (migration function)
- [ ] Keyboard shortcuts work (P/R/Y keys)
- [ ] Accessibility: ARIA labels on all controls
- [ ] No console errors with null/undefined rotation
- [ ] Gimbal lock warning appears near 85° pitch limit

---

## Potential Issues & Solutions

### Issue 1: Euler Angle Order ✅ RESOLVED
**Problem**: Three.js uses specific Euler angle order (XYZ, YXZ, etc.)
**Solution**: Document and use consistent XYZ order in all code

### Issue 2: Gimbal Lock ✅ RESOLVED
**Problem**: At certain angles, loss of rotational degree of freedom
**Solution**: Add gimbal lock warning UI at 85° pitch limit

### Issue 3: Angle Wrapping
**Problem**: -179° and +179° should be close in value
**Solution**: Consider smooth wrapping in future enhancement

### Issue 4: Icon Availability ✅ RESOLVED
**Problem**: Need specific axis direction icons
**Solution**: Create 3 new axis icons (ArrowX, ArrowY, ArrowZ)

### Issue 5: Backward Compatibility ✅ RESOLVED
**Problem**: Existing templates use `rotation: [x,y,z]` array format
**Solution**: Add migration function in App.jsx that converts old format to new

### Issue 6: State Update Pattern
**Problem**: Creating custom update function instead of reusing existing
**Solution**: Reuse existing `updateProperty` callback pattern from RightPanel

### Issue 7: Accessibility
**Problem**: No ARIA labels on controls
**Solution**: Add aria-label and aria-describedby to all inputs

### Issue 8: Error Handling
**Problem**: No null safety for undefined rotation
**Solution**: Add null checks with default values in Box.jsx

---

## Testing Checklist

- [ ] Pitch slider rotates object forward/backward correctly
- [ ] Roll slider rotates object left/right correctly
- [ ] Yaw slider rotates object horizontally correctly
- [ ] Sliders work at extreme values (-180°, +180°)
- [ ] Values persist when object is selected again
- [ ] No visual glitches or flickering
- [ ] Works with keyboard focus (tab navigation)
- [ ] Responsive behavior (smooth transitions)
- [ ] Template save/load includes rotation values
- [ ] **Migration**: Old templates with rotation arrays load correctly
- [ ] **Accessibility**: ARIA labels present on all inputs
- [ ] **Keyboard shortcuts**: P/R/Y keys adjust rotation
- [ ] **Error handling**: No console errors with null/undefined rotation
- [ ] **Gimbal lock warning**: Appears when pitch exceeds 85°

---

## Future Enhancements

1. **Rotation Presets**: 0° (reset), 90° (upright), 180° (inverted)
2. **Animation Controls**: Smooth rotation, speed slider
3. **Visual Aids**: Axis gizmo overlay, angle indicators
4. **Advanced Features**: Quaternions, keyframe animation

---

## Timeline Estimate

| Phase | Estimated Time |
|-------|----------------|
| Data Structure Updates + Migration | 20 minutes |
| Box Component Updates | 20 minutes |
| Icon Creation (3 new icons) | 15 minutes |
| RightPanel UI Implementation | 35 minutes |
| Accessibility & Error Handling | 15 minutes |
| Testing & Debugging | 30 minutes |
| **Total** | **~2 hours 15 minutes** |

---

## Next Steps

1. Review this plan with architecture improvements
2. Approve implementation
3. Execute Phase 1: Data Structure + Migration (App.jsx)
4. Execute Phase 2: Box Component Updates
5. Execute Phase 3: Create 3 new axis icons
6. Execute Phase 4: Add sliders to RightPanel with enhancements
7. Execute Phase 5: Accessibility, error handling, keyboard shortcuts
8. Test and verify all improvements

---

**Status**: ✅ **Ready for implementation with improvements**

**Dependencies**: None (uses existing Three.js and React infrastructure)

**Risk Level**: Low → Medium (migration adds complexity)

**Estimated Impact**: ~250 lines of code added

**Architectural Improvements Added**:
- ✅ Backward compatibility migration function
- ✅ Reuse existing updateProperty pattern
- ✅ Axis icons with keyboard hints
- ✅ ARIA labels for accessibility
- ✅ Null safety error handling
- ✅ useMemo for performance optimization
- ✅ Gimbal lock warning UI
- ✅ Reset button functionality

---

## 🆕 Architecture Improvements Added

### 1. Backward Compatibility
- ✅ Migration function converts old `rotation: [x,y,z]` to new object format
- ✅ Applied automatically on startup via useEffect
- ✅ Ensures existing templates still work

### 2. UI/UX Enhancements
- ✅ Keyboard shortcut hints displayed next to each slider
- ✅ Reset button to clear rotation values
- ✅ Gimbal lock warning at 85° pitch limit
- ✅ Better visual hierarchy with axis indicators

### 3. Accessibility
- ✅ ARIA labels on all range inputs
- ✅ aria-describedby links values to labels
- ✅ Keyboard navigable with tab order

### 4. Error Handling
- ✅ Null safety with default values
- ✅ No console errors on edge cases
- ✅ Robust state updates

### 5. Performance
- ✅ useMemo for radians conversion (avoids recalc on every render)
- ✅ Minimal re-renders

### 6. Code Quality
- ✅ Reuses existing `updateProperty` pattern
- ✅ Consistent with existing codebase
- ✅ Well-documented migration path

---

**Total Changes**: ~250 lines (up from ~210 with improvements)

**Implementation Confidence**: ✅ High - All architectural issues addressed
