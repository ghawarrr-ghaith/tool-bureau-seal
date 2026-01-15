import React from 'react';
import { ControlGroup } from '../../ui/ControlGroup';
import { ColorControl } from '../../ui/ColorControl';
import { LogoConfig } from '../../../types';
import { PRESET_THEMES } from '../../../constants';

interface ColorControlsProps {
    config: LogoConfig;
    updateConfig: (key: keyof LogoConfig, value: any) => void;
    applyTheme: (theme: typeof PRESET_THEMES[0]) => void;
}

export const ColorControls: React.FC<ColorControlsProps> = ({ config, updateConfig, applyTheme }) => {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-left-4 duration-300">
            <ControlGroup label="Presets">
                <div className="grid grid-cols-3 gap-2">
                    {PRESET_THEMES.map((theme) => (
                        <button
                            key={theme.name}
                            onClick={() => applyTheme(theme)}
                            className="text-xs p-2 rounded border border-slate-200 hover:border-slate-300 bg-slate-50 flex flex-col items-center gap-2"
                        >
                            <div className="flex gap-1">
                                <div className="w-3 h-3 rounded-full" style={{ background: theme.ring }}></div>
                                <div className="w-3 h-3 rounded-full" style={{ background: theme.inner }}></div>
                                <div className="w-3 h-3 rounded-full" style={{ background: theme.border }}></div>
                            </div>
                            {theme.name}
                        </button>
                    ))}
                </div>
            </ControlGroup>

            <ColorControl
                label="Outer Ring"
                value={config.ringColor}
                onChange={(v) => updateConfig('ringColor', v)}
            />
            <ColorControl
                label="Inner Circle"
                value={config.innerColor}
                onChange={(v) => updateConfig('innerColor', v)}
            />
            <ColorControl
                label="Borders / Trim"
                value={config.borderColor}
                onChange={(v) => updateConfig('borderColor', v)}
            />
            <ColorControl
                label="Ring Text"
                value={config.textColor}
                onChange={(v) => updateConfig('textColor', v)}
            />
            <ColorControl
                label="Separators"
                value={config.separatorColor}
                onChange={(v) => updateConfig('separatorColor', v)}
            />
            {config.innerPattern !== 'none' && (
                <ColorControl
                    label="Background Pattern"
                    value={config.innerPatternColor ?? '#000000'}
                    onChange={(v) => updateConfig('innerPatternColor', v)}
                />
            )}
        </div>
    );
};
