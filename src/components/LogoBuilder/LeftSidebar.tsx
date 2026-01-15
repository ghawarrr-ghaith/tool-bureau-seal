import { Type, Circle, Shield, X } from 'lucide-react';
import { TabButton } from '../ui/TabButton';
import { TextControls } from './controls/TextControls';
import { LayoutControls } from './controls/LayoutControls';
import { SymbolControls } from './controls/SymbolControls';
import { LogoConfig, TabView } from '../../types';

interface LeftSidebarProps {
    config: LogoConfig;
    updateConfig: (key: keyof LogoConfig, value: any) => void;
    activeTab: TabView;
    setActiveTab: (tab: TabView) => void;
    onClose?: () => void;
}

export const LeftSidebar: React.FC<LeftSidebarProps> = ({
    config,
    updateConfig,
    activeTab,
    setActiveTab,
    onClose,
}) => {
    // Ensure we only show tabs valid for this sidebar
    const currentTab = (activeTab === 'text' || activeTab === 'structure' || activeTab === 'symbols') ? activeTab : 'text';

    return (
        <div className="w-[85vw] sm:w-80 bg-white border-r border-slate-200 flex flex-col h-full overflow-hidden shrink-0 lg:shadow-lg relative">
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
                    active={currentTab === 'text'}
                    onClick={() => setActiveTab('text')}
                    icon={<Type size={16} />}
                    label="Typography"
                />
                <TabButton
                    active={currentTab === 'structure'}
                    onClick={() => setActiveTab('structure')}
                    icon={<Circle size={16} />}
                    label="Structure"
                />
                <TabButton
                    active={currentTab === 'symbols'}
                    onClick={() => setActiveTab('symbols')}
                    icon={<Shield size={16} />}
                    label="Emblems"
                />
            </div>

            {/* Scrollable Controls Area */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6 custom-scrollbar">
                {currentTab === 'text' && (
                    <TextControls config={config} updateConfig={updateConfig} />
                )}

                {currentTab === 'structure' && (
                    <LayoutControls config={config} updateConfig={updateConfig} />
                )}

                {currentTab === 'symbols' && (
                    <SymbolControls config={config} updateConfig={updateConfig} />
                )}
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-100 text-[10px] text-slate-400 font-medium flex justify-between items-center">
                <span>LOGOSMITH PRO</span>
                <span>V1.0</span>
            </div>
        </div>
    );
};
