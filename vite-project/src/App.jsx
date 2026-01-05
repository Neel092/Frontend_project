import React, { useState, useCallback } from 'react';
import Button from './Components/Button';
import Slider from './Components/Slider';
import useDataSender from './Hooks/DataSender';
import './main';

export default function App() {
  // Configuration constants
  const BUTTON_IDS = ['r1', 'r2', 'r3', 'r4', 'c1', 'c2'];
  const DEFAULT_SLIDERS = [50, 50, 50, 50];

  // State initialization
  const [activeButton, setActiveButton] = useState('r1');

  // Initialize state object with keys for all buttons
  const [allSliderValues, setAllSliderValues] = useState(() => {
    const initial = {};
    BUTTON_IDS.forEach(id => {
      initial[id] = [...DEFAULT_SLIDERS];
    });
    return initial;
  });

  // Get current slider values based on active button
  const currentSliderValues = allSliderValues[activeButton];

  // Connect the Data Sender Hook
  // It receives the current values, ensuring data sent matches the active view
  useDataSender(activeButton, currentSliderValues);

  // Handlers
  const handleSliderChange = useCallback((index, newValue) => {
    setAllSliderValues(prev => {
      // Create a shallow copy of the state object
      const nextState = { ...prev };
      // Create a new array for the specific button being modified
      nextState[activeButton] = [...prev[activeButton]];
      // Update value
      nextState[activeButton][index] = newValue;
      return nextState;
    });
  }, [activeButton]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-100">
      <div className="max-w-3xl mx-auto px-4 py-12">

        {/* Header */}
        <header className="mb-10 text-center sm:text-left">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 mb-2">
            System Control Interface
          </h1>
          <p className="text-slate-500 text-lg">
            Configure active nodes and signal strength.
          </p>
        </header>

        {/* Main Content Area */}
        <main className="space-y-6">
          <Button
            buttons={BUTTON_IDS}
            active={activeButton}
            onSelect={setActiveButton}
          />

          <Slider
            values={currentSliderValues}
            onChange={handleSliderChange}
          />
        </main>

        {/* Footer / Status Indicator */}
        <footer className="mt-12 border-t border-slate-200 pt-6 flex justify-between items-center text-sm text-slate-400">
          <div className="flex items-center space-x-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <span>System Active</span>
          </div>
          <div>
            Syncing every 5s • Check Console for Logs
          </div>
        </footer>

      </div>
    </div>
  );
}
