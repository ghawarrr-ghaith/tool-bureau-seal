import { Palette, Download, X } from 'lucide-react';
import { TabButton } from '../ui/TabButton';
import { ColorControls } from './controls/ColorControls';
import { LogoConfig, TabView } from '../../types';
import { PRESET_THEMES } from '../../constants';

interface RightSidebarProps {
    config: LogoConfig;
    setConfig: React.Dispatch<React.SetStateAction<LogoConfig>>;
    updateConfig: (key: keyof LogoConfig, value: any) => void;
    activeTab: TabView;
    setActiveTab: (tab: TabView) => void;
    onExportClick: () => void;
    onClose?: () => void;
}

export const RightSidebar: React.FC<RightSidebarProps> = ({
    config,
    setConfig,
    updateConfig,
    activeTab,
    setActiveTab,
    onExportClick,
    onClose,
}) => {
    // Current tab for this sidebar is always colors now, but we'll keep the logic for future scalability
    const currentTab = activeTab === 'colors' ? 'colors' : 'colors';

    const applyTheme = (theme: typeof PRESET_THEMES[0]) => {
        setConfig(prev => ({
            ...prev,
            ringColor: theme.ring,
            innerColor: theme.inner,
            borderColor: theme.border,
            textColor: theme.text,
            symbolColor: theme.symbol,
            separatorColor: theme.border,
            innerPatternColor: theme.pattern
        }));
    };

    return (
        <div className="w-[85vw] sm:w-80 bg-white lg:border-l border-slate-200 flex flex-col h-full overflow-hidden shrink-0 lg:shadow-lg relative">
            {/* Mobile Close Button */}
            <button
                onClick={onClose}
                className="lg:hidden absolute top-3 right-3 p-2 bg-slate-100 text-slate-500 rounded-lg z-30"
            >
                <X size={16} />
            </button>
            {/* Tab Navigation */}
            <div className="flex border-b border-slate-200 bg-slate-50/50">
                <TabButton
                    active={currentTab === 'colors'}
                    onClick={() => setActiveTab('colors')}
                    icon={<Palette size={16} />}
                    label="Aesthetics"
                />
            </div>

            {/* Scrollable Controls Area */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6 custom-scrollbar">
                {currentTab === 'colors' && (
                    <ColorControls config={config} updateConfig={updateConfig} applyTheme={applyTheme} />
                )}
            </div>

            {/* Footer Actions */}
            <div className="p-4 border-t border-slate-200 bg-slate-50/80 flex flex-col gap-3">
                <button
                    onClick={onExportClick}
                    className="flex items-center justify-center gap-3 px-4 py-4 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-2xl transition-all shadow-[0_8px_16px_-4px_rgba(79,70,229,0.3)] active:scale-[0.98]"
                >
                    <Download size={18} /> Export Logo Design
                </button>
            </div>
        </div>
    );
};
