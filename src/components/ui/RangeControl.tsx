import React from 'react';

interface RangeControlProps {
    label: string;
    value: number;
    min: number;
    max: number;
    step?: number;
    onChange: (value: number) => void;
    suffix?: string;
}

export const RangeControl: React.FC<RangeControlProps> = ({
    label, value, min, max, step = 1, onChange, suffix = ''
}) => {
    return (
        <div className="space-y-2">
            <div className="flex justify-between items-center text-[11px] font-medium text-slate-500">
                <span>{label}</span>
                <span className="font-mono bg-slate-100 px-1.5 py-0.5 rounded">{value}{suffix}</span>
            </div>
            <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={(e) => onChange(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
        </div>
    );
};
