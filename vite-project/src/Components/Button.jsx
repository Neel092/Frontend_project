import React from "react";

const Button = ({ buttons, active, onSelect }) => {

    const handleClick = (btn) => () => onSelect(btn);

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 mb-6">
            <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">
                Control Mode
            </h2>

            <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                {buttons.map((btn) => (
                    <button
                        key={btn}
                        onClick={handleClick(btn)}
                        aria-pressed={active === btn}
                        className={`
              relative overflow-hidden transition-all duration-200 ease-out
              py-3 px-4 rounded-lg font-medium text-sm
              transform active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-1
              ${active === btn
                                ? "bg-blue-600 text-white shadow-md focus:ring-blue-500"
                                : "bg-slate-50 text-slate-600 hover:bg-slate-100 focus:ring-slate-300"
                            }
                                 `}
                    >
                        {active === btn && (
                            <span className="absolute inset-0 bg-white opacity-10 animate-pulse"></span>
                        )}
                        {btn.toUpperCase()}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default Button;
