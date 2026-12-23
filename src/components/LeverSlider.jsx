import { useState, useRef, useEffect, useCallback } from 'react';

function LeverSlider({
  label,
  value = 0,
  onChange,
  step = 0.05,
  min = -Infinity,
  max = Infinity,
  tickMs = 40,
  decimals = 2,
  suffix = '',
}) {
  const [lever, setLever] = useState(0);
  const [isEditing, setIsEditing] = useState(false);
  const [inputText, setInputText] = useState('');
  const leverRef = useRef(0);
  const valueRef = useRef(value);
  const intervalRef = useRef(null);
  const isActiveRef = useRef(false);

  // Keep latest value accessible inside the interval callback
  useEffect(() => {
    valueRef.current = value;
  }, [value]);

  const stopLever = useCallback(() => {
    isActiveRef.current = false;
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    leverRef.current = 0;
    setLever(0);
  }, []);

  const applyDelta = useCallback(() => {
    const currentLever = leverRef.current;
    if (currentLever === 0) return;

    const direction = currentLever < 0 ? -1 : 1;
    // Scale speed by how far the lever is pushed from center
    const magnitude = Math.abs(currentLever);
    const delta = direction * step * Math.max(0.25, magnitude);
    const nextRaw = (Number(valueRef.current) || 0) + delta;
    const clamped = Math.min(max, Math.max(min, nextRaw));
    const rounded = Math.round(clamped * 100) / 100;

    if (rounded !== valueRef.current) {
      valueRef.current = rounded;
      onChange(rounded);
    }
  }, [step, min, max, onChange]);

  const startLever = useCallback(() => {
    if (isActiveRef.current) return;
    isActiveRef.current = true;
    applyDelta();
    intervalRef.current = setInterval(applyDelta, tickMs);
  }, [applyDelta, tickMs]);

  useEffect(() => {
    const handleGlobalUp = () => {
      if (isActiveRef.current) {
        stopLever();
      }
    };
    window.addEventListener('pointerup', handleGlobalUp);
    window.addEventListener('mouseup', handleGlobalUp);
    window.addEventListener('pointercancel', handleGlobalUp);
    return () => {
      window.removeEventListener('pointerup', handleGlobalUp);
      window.removeEventListener('mouseup', handleGlobalUp);
      window.removeEventListener('pointercancel', handleGlobalUp);
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
      }
    };
  }, [stopLever]);

  const handleChange = (e) => {
    const nextLever = parseFloat(e.target.value);
    leverRef.current = nextLever;
    setLever(nextLever);
    if (isActiveRef.current && intervalRef.current === null && nextLever !== 0) {
      intervalRef.current = setInterval(applyDelta, tickMs);
    }
  };

  const handlePointerDown = () => {
    startLever();
  };

  const formattedValue = Number.isFinite(Number(value))
    ? Number(value).toFixed(decimals)
    : (0).toFixed(decimals);

  const handleNumberFocus = () => {
    setIsEditing(true);
    setInputText(formattedValue);
  };

  const handleNumberChange = (e) => {
    const raw = e.target.value;
    setInputText(raw);
    const parsed = parseFloat(raw);
    if (raw !== '' && raw !== '-' && Number.isFinite(parsed)) {
      const clamped = Math.min(max, Math.max(min, parsed));
      valueRef.current = clamped;
      onChange(clamped);
    }
  };

  const commitNumber = () => {
    const parsed = parseFloat(inputText);
    if (Number.isFinite(parsed)) {
      const clamped = Math.min(max, Math.max(min, parsed));
      valueRef.current = clamped;
      onChange(clamped);
    }
    setIsEditing(false);
  };

  const handleNumberKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.target.blur();
    } else if (e.key === 'Escape') {
      setIsEditing(false);
    }
  };

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between gap-1 min-w-0">
        <label className="text-gray-500 text-[11px] truncate">{label}</label>
        <div className="flex items-center shrink-0">
          <input
            type="text"
            inputMode="decimal"
            aria-label={`${label} value`}
            value={isEditing ? inputText : formattedValue}
            onFocus={handleNumberFocus}
            onChange={handleNumberChange}
            onBlur={commitNumber}
            onKeyDown={handleNumberKeyDown}
            className="w-11 bg-gray-800 border border-gray-700 rounded px-1 py-0.5 text-right text-gray-200 text-[11px] font-mono focus:outline-none focus:border-[#6366f1]"
          />
          {suffix && (
            <span className="text-gray-400 text-[11px] font-mono ml-0.5 select-none">{suffix}</span>
          )}
        </div>
      </div>
      <div className="relative flex items-center">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 -translate-x-1/2 w-0.5 h-3 bg-gray-600 rounded"
        />
        <input
          type="range"
          min="-1"
          max="1"
          step="0.05"
          value={lever}
          aria-label={`${label} lever slider`}
          onChange={handleChange}
          onPointerDown={handlePointerDown}
          onMouseDown={handlePointerDown}
          onPointerUp={stopLever}
          onMouseUp={stopLever}
          onTouchEnd={stopLever}
          className="w-full relative z-10 bg-gray-800 rounded-lg accent-[#6366f1] cursor-ew-resize"
        />
      </div>
      <div className="flex justify-between text-[10px] text-gray-600 leading-none select-none">
        <span>-</span>
        <span>|</span>
        <span>+</span>
      </div>
    </div>
  );
}

export default LeverSlider;
