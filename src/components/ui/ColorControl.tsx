import React from 'react';

interface ColorControlProps {
    label: string;
    value: string;
    onChange: (value: string) => void;
}

export const ColorControl: React.FC<ColorControlProps> = ({ label, value, onChange }) => {
    return (
        <div className="flex items-center justify-between group">
            <span className="text-[11px] font-medium text-slate-500">{label}</span>
            <div className="relative flex items-center gap-2">
                <span className="text-[10px] font-mono text-slate-400 uppercase">{value}</span>
                <div className="relative w-8 h-8 rounded-lg border-2 border-white shadow-sm overflow-hidden transition-all bg-(--color) active:scale-95" style={{ '--color': value } as any}>
                    <input
                        type="color"
                        value={value}
                        onChange={(e) => onChange(e.target.value)}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                </div>
            </div>
        </div>
    );
};
