import React from 'react';
import { ControlGroup } from '../../ui/ControlGroup';
import { RangeControl } from '../../ui/RangeControl';
import { LogoConfig } from '../../../types';
import { FONTS } from '../../../constants';

interface TextControlsProps {
    config: LogoConfig;
    updateConfig: (key: keyof LogoConfig, value: any) => void;
}

export const TextControls: React.FC<TextControlsProps> = ({ config, updateConfig }) => {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-left-4 duration-300">
            <ControlGroup label="Ring Text">
                <input
                    type="text"
                    value={config.topText}
                    onChange={(e) => updateConfig('topText', e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 outline-none uppercase font-bold text-slate-700 text-sm mb-2"
                    placeholder="AGENCY NAME"
                />
                <input
                    type="text"
                    value={config.bottomText}
                    onChange={(e) => updateConfig('bottomText', e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 outline-none uppercase font-bold text-slate-700 text-sm"
                    placeholder="DEPARTMENT NAME"
                />
            </ControlGroup>


            <ControlGroup label="Typography">
                <select
                    value={config.fontFamily}
                    onChange={(e) => updateConfig('fontFamily', e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-slate-500 outline-none text-sm"
                >
                    {FONTS.map(font => (
                        <option key={font.value} value={font.value}>{font.label}</option>
                    ))}
                </select>
                <RangeControl
                    label="Ring Font Size"
                    value={config.fontSize}
                    min={20} max={80}
                    onChange={(v) => updateConfig('fontSize', v)}
                />
                <RangeControl
                    label="Ring Spacing"
                    value={config.textTracking}
                    min={0} max={20} step={0.5}
                    onChange={(v) => updateConfig('textTracking', v)}
                />
                <RangeControl
                    label="Font Weight"
                    value={parseInt(config.fontWeight)}
                    min={100} max={900} step={100}
                    onChange={(v) => updateConfig('fontWeight', v.toString())}
                />
            </ControlGroup>
        </div>
    );
};
