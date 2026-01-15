import React from 'react';

interface ControlGroupProps {
    label: string;
    children: React.ReactNode;
    icon?: React.ReactNode;
}

export const ControlGroup: React.FC<ControlGroupProps> = ({ label, children, icon }) => {
    return (
        <div className="space-y-4">
            <div className="flex items-center gap-2 mb-2">
                {icon && <div className="text-slate-400">{icon}</div>}
                <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">{label}</h3>
            </div>
            <div className="space-y-4">
                {children}
            </div>
        </div>
    );
};
