import React, { useState, useRef } from 'react';
import { LogoConfig, TabView } from '../../types';
import { DEFAULT_CONFIG } from '../../constants';
import { LeftSidebar } from './LeftSidebar';
import { RightSidebar } from './RightSidebar';
import { LogoRenderer } from './LogoRenderer';
import { ExportDialog } from './ExportDialog';
import { Download, Palette } from 'lucide-react';
import { embedFontInSvg } from '../../utils/fonts';

export const LogoBuilder: React.FC = () => {
    const [config, setConfig] = useState<LogoConfig>(DEFAULT_CONFIG);
    const [activeTab, setActiveTab] = useState<TabView>('text');
    const [isExportDialogOpen, setIsExportDialogOpen] = useState(false);
    const [isLeftOpen, setIsLeftOpen] = useState(false);
    const [isRightOpen, setIsRightOpen] = useState(false);
    const svgRef = useRef<SVGSVGElement>(null);

    const updateConfig = (key: keyof LogoConfig, value: any) => {
        setConfig(prev => ({ ...prev, [key]: value }));
    };

    const handleDownload = async (format: 'svg' | 'png', size: number = 2048) => {
        if (!svgRef.current) return;

        // Get the SVG string
        let svgData = new XMLSerializer().serializeToString(svgRef.current);

        // Embed the font
        svgData = await embedFontInSvg(svgData, config.fontFamily);

        if (format === 'svg') {
            const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `bureau-seal-${Date.now()}.svg`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } else {
            // High resolution PNG export
            svgData = svgData.replace('width="100%"', `width="${size}px"`);
            svgData = svgData.replace('height="100%"', `height="${size}px"`);

            const img = new Image();
            const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
            const url = URL.createObjectURL(svgBlob);

            img.onload = () => {
                const canvas = document.createElement('canvas');
                canvas.width = size;
                canvas.height = size;
                const ctx = canvas.getContext('2d');
                if (ctx) {
                    ctx.drawImage(img, 0, 0, size, size);
                    const pngUrl = canvas.toDataURL('image/png');
                    const link = document.createElement('a');
                    link.href = pngUrl;
                    link.download = `bureau-seal-${size}px-${Date.now()}.png`;
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                }
                URL.revokeObjectURL(url);
                setIsExportDialogOpen(false);
            };
            img.src = url;
        }

        if (format === 'svg') {
            setIsExportDialogOpen(false);
        }
    };

    return (
        <div className="flex h-screen bg-slate-100/50 overflow-hidden relative">
            {/* Mobile Header */}
            <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-6 z-30 shadow-sm">
                <button
                    onClick={() => setIsLeftOpen(true)}
                    className="p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
                >
                    <div className="flex flex-col gap-1 w-5">
                        <div className="h-0.5 w-full bg-current rounded-full" />
                        <div className="h-0.5 w-full bg-current rounded-full" />
                        <div className="h-0.5 w-2/3 bg-current rounded-full" />
                    </div>
                </button>
                <div className="flex flex-col items-center">
                    <span className="text-xs font-black tracking-[0.2em] text-indigo-600 leading-none">BUREAU</span>
                    <span className="text-[10px] font-bold tracking-[0.4em] text-slate-400">SEAL GEN</span>
                </div>
                <button
                    onClick={() => setIsRightOpen(true)}
                    className="p-2 -mr-2 text-indigo-600 hover:bg-slate-100 rounded-xl transition-colors"
                >
                    <Palette size={20} />
                </button>
            </div>

            {/* Left Sidebar: Typography & Structure */}
            <div className={`
                fixed inset-y-0 left-0 z-40 lg:relative lg:translate-x-0 transition-transform duration-300 ease-in-out
                ${isLeftOpen ? 'translate-x-0' : '-translate-x-full'}
            `}>
                <LeftSidebar
                    config={config}
                    updateConfig={updateConfig}
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                    onClose={() => setIsLeftOpen(false)}
                />
            </div>

            {/* Mobile Overlays */}
            {(isLeftOpen || isRightOpen) && (
                <div
                    className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-30 lg:hidden"
                    onClick={() => {
                        setIsLeftOpen(false);
                        setIsRightOpen(false);
                    }}
                />
            )}

            {/* Main Preview Area */}
            <div className="flex-1 relative flex flex-col items-center justify-center p-4 md:p-8 bg-slate-200/30 overflow-hidden pt-20 lg:pt-8">
                {/* Premium Canvas Background */}
                <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.08)_0%,transparent_70%)]" />
                    <div className="absolute inset-0 bg-grid-pattern opacity-[0.05]" />
                </div>

                {/* The Logo - Responsive Container */}
                <div className="relative z-10 w-full max-w-[300px] aspect-square md:max-w-[540px] drop-shadow-[0_16px_48px_rgba(0,0,0,0.12)] transition-transform duration-500 hover:scale-[1.01]">
                    <LogoRenderer config={config} ref={svgRef} />
                </div>

                {/* Perspective Badge - Absolutely positioned */}
                <div className="absolute bottom-6 md:bottom-12 left-1/2 -translate-x-1/2 px-5 py-2.5 rounded-full bg-white/40 border border-white/50 shadow-sm backdrop-blur-md flex items-center gap-2 z-10">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">Live Vector Workspace</span>
                </div>
            </div>

            {/* Right Sidebar: Emblems & Aesthetics */}
            <div className={`
                fixed inset-y-0 right-0 z-40 lg:relative lg:translate-x-0 transition-transform duration-300 ease-in-out
                ${isRightOpen ? 'translate-x-0' : 'translate-x-full'}
            `}>
                <RightSidebar
                    config={config}
                    setConfig={setConfig}
                    updateConfig={updateConfig}
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                    onExportClick={() => setIsExportDialogOpen(true)}
                    onClose={() => setIsRightOpen(false)}
                />
            </div>

            {/* Export Dialog */}
            <ExportDialog
                isOpen={isExportDialogOpen}
                onClose={() => setIsExportDialogOpen(false)}
                onExport={handleDownload}
            />
        </div>
    );
};
