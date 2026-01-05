import React from 'react';

const Slider = ({ values, onChange }) => {
    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-6">
                Parameter Adjustments
            </h2>
            <div className="space-y-8">
                {values.map((val, index) => (
                    <div key={index} className="relative">
                        <div className="flex justify-between items-end mb-2">
                            <label
                                htmlFor={`slider-${index}`}
                                className="text-slate-700 font-medium text-sm"
                            >
                                Channel {index + 1}
                            </label>
                            <span className="text-blue-600 font-mono font-bold bg-blue-50 px-2 py-1 rounded text-xs">
                                {val}%
                            </span>
                        </div>

                        <div className="relative h-6 flex items-center">
                            <input
                                id={`slider-${index}`}
                                type="range"
                                min="0"
                                max="100"
                                value={val}
                                onChange={(e) => onChange(index, Number(e.target.value))}
                                className="
                  w-full h-2 bg-slate-200 rounded-full appearance-none cursor-pointer
                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
                  accent-blue-600
                "
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Slider;
