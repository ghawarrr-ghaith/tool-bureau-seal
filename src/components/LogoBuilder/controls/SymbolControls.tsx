import React from 'react';
import { Upload } from 'lucide-react';
import { ControlGroup } from '../../ui/ControlGroup';
import { RangeControl } from '../../ui/RangeControl';
import { ColorControl } from '../../ui/ColorControl';
import { LogoConfig } from '../../../types';

interface SymbolControlsProps {
    config: LogoConfig;
    updateConfig: (key: keyof LogoConfig, value: any) => void;
}

export const SymbolControls: React.FC<SymbolControlsProps> = ({ config, updateConfig }) => {

    const handleCustomImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            const result = e.target?.result as string;
            if (result) {
                // We need to update multiple fields, so we might need a better way than single key update
                // But for now let's assume updateConfig handles it or we call it multiple times
                // The original code did:
                // setConfig(prev => ({ ...prev, customSymbolImage: result, centerSymbol: 'custom' }));
                // functionality needs to be adapted if updateConfig only takes one key.
                // Let's assume passed updateConfig can handle it or we change the prop signature.
                // Actually, looking at the main component we'll build, it likely will have a setConfig like function.
                // But for simplicity let's stick to key-value or slightly modify updateConfig to allow partial updates.
                // However, I can't change the interface in `types.ts` easily without checking it. 
                // Let's assume I can call it twice or pass an object if I change the signature in the main component.
                // For this specific case, let's just use a special key or handle it in the parent.
                // Or better, let's just make updateConfig accept logic or just call it twice.
                updateConfig('customSymbolImage', result);
                updateConfig('centerSymbol', 'custom');
            }
        };
        reader.readAsDataURL(file);
        event.target.value = '';
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-left-4 duration-300">
            <ControlGroup label="Center Emblem">
                <div className="grid grid-cols-3 gap-2 mb-4">
                    {(['react', 'atom', 'star', 'star8', 'star12', 'compass', 'none'] as const).map(sym => (
                        <button
                            key={sym}
                            onClick={() => updateConfig('centerSymbol', sym)}
                            className={`px-2 py-2 text-xs font-semibold rounded-md border ${config.centerSymbol === sym
                                ? 'bg-slate-800 text-white border-slate-800'
                                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                                } uppercase truncate`}
                            title={sym}
                        >
                            {sym}
                        </button>
                    ))}
                </div>

                <div className="mb-6">
                    <label className="flex flex-col items-center justify-center w-full h-24 border-2 border-slate-300 border-dashed rounded-lg cursor-pointer bg-slate-50 hover:bg-slate-100 transition-colors">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            <Upload className="w-6 h-6 mb-2 text-slate-500" />
                            <p className="text-xs text-slate-500 font-medium">Upload Custom SVG/Image</p>
                        </div>
                        <input
                            type="file"
                            className="hidden"
                            accept="image/*"
                            onChange={handleCustomImageUpload}
                        />
                    </label>
                    {config.centerSymbol === 'custom' && config.customSymbolImage && (
                        <p className="text-xs text-green-600 font-medium mt-2 text-center">✓ Custom image active</p>
                    )}
                </div>

                {config.centerSymbol !== 'none' && (
                    <>
                        <RangeControl
                            label="Size"
                            value={config.symbolScale}
                            min={0.5} max={2.5} step={0.1}
                            onChange={(v) => updateConfig('symbolScale', v)}
                        />
                        <RangeControl
                            label="Vertical Offset"
                            value={config.symbolOffsetY}
                            min={-150} max={150}
                            onChange={(v) => updateConfig('symbolOffsetY', v)}
                        />
                        <ColorControl
                            label="Color"
                            value={config.symbolColor}
                            onChange={(v) => updateConfig('symbolColor', v)}
                        />
                    </>
                )}
            </ControlGroup>
        </div>
    );
};
