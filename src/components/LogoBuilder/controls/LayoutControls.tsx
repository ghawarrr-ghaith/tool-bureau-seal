import React from 'react';
import { ControlGroup } from '../../ui/ControlGroup';
import { RangeControl } from '../../ui/RangeControl';
import { ColorControl } from '../../ui/ColorControl';
import { LogoConfig, SeparatorType, InnerPattern } from '../../../types';

interface LayoutControlsProps {
    config: LogoConfig;
    updateConfig: (key: keyof LogoConfig, value: any) => void;
}

export const LayoutControls: React.FC<LayoutControlsProps> = ({ config, updateConfig }) => {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-left-4 duration-300">
            <ControlGroup label="Elements">
                <div className="space-y-3">
                    <label className="text-sm font-medium text-slate-700">Ring Separators</label>
                    <div className="grid grid-cols-6 gap-2">
                        {(['none', 'dot', 'star', 'diamond', 'line', 'triangle'] as SeparatorType[]).map(type => (
                            <button
                                key={type}
                                onClick={() => updateConfig('separatorType', type)}
                                className={`p-2 text-xs font-semibold rounded-md border flex items-center justify-center ${config.separatorType === type
                                    ? 'bg-slate-800 text-white border-slate-800'
                                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                                    } uppercase`}
                                title={type}
                            >
                                {/* Simple icons for buttons */}
                                {type === 'none' && <span className="text-[10px]">None</span>}
                                {type === 'dot' && <div className="w-2 h-2 rounded-full bg-current" />}
                                {type === 'star' && <span className="text-[10px]">★</span>}
                                {type === 'diamond' && <div className="w-2 h-2 rotate-45 bg-current" />}
                                {type === 'line' && <div className="w-0.5 h-3 bg-current" />}
                                {type === 'triangle' && <div className="w-0 h-0 border-l-4 border-l-transparent border-r-4 border-r-transparent border-b-8 border-b-current" />}
                            </button>
                        ))}
                    </div>
                </div>
            </ControlGroup>

            <ControlGroup label="Background Pattern">
                <div className="grid grid-cols-3 gap-2 mb-4">
                    {(['none', 'sunburst', 'grid', 'dots', 'concentric'] as InnerPattern[]).map((pat) => (
                        <button
                            key={pat}
                            onClick={() => updateConfig('innerPattern', pat)}
                            className={`px-2 py-2 text-xs font-semibold rounded-md border ${config.innerPattern === pat
                                ? 'bg-slate-800 text-white border-slate-800'
                                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                                } uppercase`}
                        >
                            {pat}
                        </button>
                    ))}
                </div>
                {config.innerPattern !== 'none' && (
                    <>
                        <RangeControl
                            label="Pattern Opacity"
                            value={config.innerPatternOpacity ?? 0.15}
                            min={0} max={1} step={0.05}
                            onChange={(v) => updateConfig('innerPatternOpacity', v)}
                        />
                    </>
                )}
            </ControlGroup>

            <RangeControl
                label="Border Width"
                value={config.borderWidth}
                min={0} max={20}
                onChange={(v) => updateConfig('borderWidth', v)}
            />

            <RangeControl
                label="Overall Scale"
                value={config.scale}
                min={0.5} max={1.5} step={0.1}
                onChange={(v) => updateConfig('scale', v)}
            />
        </div>
    );
};
