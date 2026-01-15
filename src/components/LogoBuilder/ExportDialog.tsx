import React, { useState } from 'react';
import { X, Download, FileCode, ImageIcon as ImageIconIcon, Check } from 'lucide-react';

interface ExportDialogProps {
    isOpen: boolean;
    onClose: () => void;
    onExport: (format: 'svg' | 'png', size?: number) => void;
}

const PNG_SIZES = [
    { label: 'Small', value: 512 },
    { label: 'Medium', value: 1024 },
    { label: 'High-Res', value: 2048 },
    { label: 'Ultra-Res (4K)', value: 4096 },
];

export const ExportDialog: React.FC<ExportDialogProps> = ({ isOpen, onClose, onExport }) => {
    const [format, setFormat] = useState<'svg' | 'png'>('png');
    const [size, setSize] = useState(2048);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-white overflow-hidden animate-in zoom-in-95 duration-200">
                {/* Header */}
                <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                    <div>
                        <h3 className="text-lg font-bold text-slate-900">Export Logo</h3>
                        <p className="text-xs text-slate-500 font-medium">Choose your preferred format and quality</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-white hover:shadow-md rounded-full text-slate-400 hover:text-slate-600 transition-all active:scale-90"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 space-y-8">
                    {/* Format Selector */}
                    <div className="space-y-3">
                        <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Format</label>
                        <div className="grid grid-cols-2 gap-3">
                            <button
                                onClick={() => setFormat('png')}
                                className={`flex items-center gap-3 p-4 rounded-2xl border-2 transition-all ${format === 'png'
                                        ? 'border-indigo-500 bg-indigo-50/50 text-indigo-700'
                                        : 'border-slate-100 hover:border-slate-200 text-slate-600'
                                    }`}
                            >
                                <div className={`p-2 rounded-lg ${format === 'png' ? 'bg-indigo-500 text-white' : 'bg-slate-100 text-slate-400'}`}>
                                    <ImageIconIcon size={18} />
                                </div>
                                <div className="text-left">
                                    <div className="font-bold text-sm">PNG Image</div>
                                    <div className="text-[10px] opacity-70">Best for web & social</div>
                                </div>
                                {format === 'png' && <Check size={16} className="ml-auto" />}
                            </button>
                            <button
                                onClick={() => setFormat('svg')}
                                className={`flex items-center gap-3 p-4 rounded-2xl border-2 transition-all ${format === 'svg'
                                        ? 'border-indigo-500 bg-indigo-50/50 text-indigo-700'
                                        : 'border-slate-100 hover:border-slate-200 text-slate-600'
                                    }`}
                            >
                                <div className={`p-2 rounded-lg ${format === 'svg' ? 'bg-indigo-500 text-white' : 'bg-slate-100 text-slate-400'}`}>
                                    <FileCode size={18} />
                                </div>
                                <div className="text-left">
                                    <div className="font-bold text-sm">SVG Vector</div>
                                    <div className="text-[10px] opacity-70">Best for printing</div>
                                </div>
                                {format === 'svg' && <Check size={16} className="ml-auto" />}
                            </button>
                        </div>
                    </div>

                    {/* Size Selector (PNG only) */}
                    {format === 'png' && (
                        <div className="space-y-3 animate-in slide-in-from-top-2 duration-300">
                            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Resolution</label>
                            <div className="grid grid-cols-2 gap-2">
                                {PNG_SIZES.map((s) => (
                                    <button
                                        key={s.value}
                                        onClick={() => setSize(s.value)}
                                        className={`px-4 py-3 rounded-xl text-xs font-bold transition-all border-2 ${size === s.value
                                                ? 'border-indigo-500 bg-indigo-50/20 text-indigo-600 shadow-sm'
                                                : 'border-slate-50 hover:border-slate-100 text-slate-500 bg-slate-50/50'
                                            }`}
                                    >
                                        <div className="flex justify-between items-center">
                                            <span>{s.label}</span>
                                            <span className="text-[9px] opacity-60 font-medium">{s.value}px</span>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="p-6 bg-slate-50/50 border-t border-slate-100">
                    <button
                        onClick={() => onExport(format, format === 'png' ? size : undefined)}
                        className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-slate-900 text-white font-bold text-sm hover:bg-indigo-600 transition-all shadow-lg active:scale-[0.98]"
                    >
                        <Download size={18} />
                        Download Final {format.toUpperCase()}
                    </button>
                </div>
            </div>
        </div>
    );
};
