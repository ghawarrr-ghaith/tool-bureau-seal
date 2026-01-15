import React from 'react';

interface TabButtonProps {
    active: boolean;
    onClick: () => void;
    icon: React.ReactNode;
    label: string;
}

export const TabButton: React.FC<TabButtonProps> = ({ active, onClick, icon, label }) => (
    <button
        onClick={onClick}
        className={`flex-1 py-4 flex flex-col items-center gap-1.5 text-xs font-medium transition-colors border-b-2 ${active
                ? 'border-slate-800 text-slate-800 bg-white'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-100'
            }`}
    >
        {icon}
        {label}
    </button>
);
