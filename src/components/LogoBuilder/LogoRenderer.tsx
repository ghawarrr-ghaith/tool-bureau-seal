import React from 'react';
import { LogoConfig, CenterSymbol, InnerPattern } from '../../types';

// Helper for star points
const generateStarPoints = (cx: number, cy: number, spikes: number, outerRadius: number, innerRadius: number) => {
    let rot = Math.PI / 2 * 3;
    let x = cx;
    let y = cy;
    let step = Math.PI / spikes;
    let str = "";

    for (let i = 0; i < spikes; i++) {
        x = cx + Math.cos(rot) * outerRadius;
        y = cy + Math.sin(rot) * outerRadius;
        str += `${x},${y} `;
        rot += step;

        x = cx + Math.cos(rot) * innerRadius;
        y = cy + Math.sin(rot) * innerRadius;
        str += `${x},${y} `;
        rot += step;
    }
    return str;
}

interface LogoRendererProps {
    config: LogoConfig;
}

export const LogoRenderer = React.forwardRef<SVGSVGElement, LogoRendererProps>(({ config }, ref) => {
    const size = 512;
    const c = size / 2; // center 256

    // Dimensions
    const outerR = 250 * config.scale;
    const ringWidth = 60 * config.scale; // Slightly thicker ring to fit text better
    const innerR = outerR - ringWidth;

    // Text Paths
    const ringMidR = outerR - (ringWidth / 2);

    const textStyle = {
        fontFamily: config.fontFamily,
        fontWeight: config.fontWeight,
        fontSize: `${config.fontSize * config.scale}px`,
        letterSpacing: `${config.textTracking}px`,
        fill: config.textColor,
        textAnchor: "middle" as const,
        userSelect: "none" as const,
        dominantBaseline: "middle" as const, // Helps centering
    };

    // Paths for Symbols
    const symbols: Record<CenterSymbol, React.ReactNode> = {
        none: null,
        custom: config.customSymbolImage ? (
            <g transform={`translate(${256 + (config.symbolScale * 0)}, ${256 + config.symbolOffsetY}) scale(${config.symbolScale}) translate(-256, -256)`}>
                <image
                    href={config.customSymbolImage}
                    x="156"
                    y="156"
                    width="200"
                    height="200"
                    preserveAspectRatio="xMidYMid meet"
                    style={{ filter: `url(#colorFilter_${config.symbolColor.replace('#', '')})` }}
                />
            </g>
        ) : null,
        // React Logo
        react: <g stroke={config.symbolColor} strokeWidth="8" fill="none">
            <ellipse cx="256" cy="256" rx="110" ry="40" transform="rotate(0 256 256)" />
            <ellipse cx="256" cy="256" rx="110" ry="40" transform="rotate(60 256 256)" />
            <ellipse cx="256" cy="256" rx="110" ry="40" transform="rotate(120 256 256)" />
            <circle cx="256" cy="256" r="16" fill={config.symbolColor} stroke="none" />
        </g>,
        // Atom
        atom: <g stroke={config.symbolColor} strokeWidth="8" fill="none"><ellipse cx="256" cy="256" rx="40" ry="120" /><ellipse cx="256" cy="256" rx="40" ry="120" transform="rotate(60 256 256)" /><ellipse cx="256" cy="256" rx="40" ry="120" transform="rotate(-60 256 256)" /><circle cx="256" cy="256" r="15" fill={config.symbolColor} stroke="none" /></g>,
        // Star (Standard 5)
        star: <polygon points="256,180 279,226 330,234 293,270 302,321 256,297 210,321 219,270 182,234 233,226" fill={config.symbolColor} />,
        // Star 6 (Hexagram) - REMOVED
        // star6: <polygon points={generateStarPoints(256, 256, 6, 80, 45)} fill={config.symbolColor} />,
        // Star 8 (Octagram)
        star8: <polygon points={generateStarPoints(256, 256, 8, 80, 35)} fill={config.symbolColor} />,
        // Star 12 (Dodekagram)
        star12: <polygon points={generateStarPoints(256, 256, 12, 80, 50)} fill={config.symbolColor} />,
        // Compass
        compass: <polygon points={generateStarPoints(256, 256, 4, 90, 20)} fill={config.symbolColor} />,
    };

    const renderPattern = () => {
        const opacity = config.innerPatternOpacity ?? 0.15;
        const color = config.innerPatternColor ?? '#ffffff';

        // We must ensure unique IDs if using defs/patterns, but using a simple ID is okay for this single instance context.
        // If we had multiple renders we might need a unique ID generation.
        const uniqueId = "pattern_" + Math.random().toString(36).substr(2, 9);

        switch (config.innerPattern) {
            case 'sunburst':
                return (
                    <g opacity={opacity} fill={color}>
                        {Array.from({ length: 24 }).map((_, i) => (
                            <path
                                key={i}
                                d={`M ${c} ${c} L ${c - 20} ${c - innerR + 10} L ${c + 20} ${c - innerR + 10} Z`}
                                transform={`rotate(${i * 15} ${c} ${c})`}
                            />
                        ))}
                    </g>
                );
            case 'grid':
                return (
                    <g opacity={opacity}>
                        <defs>
                            <pattern id="gridPattern" width="40" height="40" patternUnits="userSpaceOnUse">
                                <path d="M 40 0 L 0 0 0 40" fill="none" stroke={color} strokeWidth="2" />
                            </pattern>
                        </defs>
                        <circle cx={c} cy={c} r={innerR - config.borderWidth} fill="url(#gridPattern)" />
                    </g>
                );
            case 'dots':
                return (
                    <g opacity={opacity}>
                        <defs>
                            <pattern id="dotPattern" width="30" height="30" patternUnits="userSpaceOnUse">
                                <circle cx="15" cy="15" r="4" fill={color} />
                            </pattern>
                        </defs>
                        <circle cx={c} cy={c} r={innerR - config.borderWidth} fill="url(#dotPattern)" />
                    </g>
                );
            case 'concentric':
                return (
                    <g opacity={opacity} stroke={color} fill="none" strokeWidth="4">
                        {Array.from({ length: 6 }).map((_, i) => (
                            <circle key={i} cx={c} cy={c} r={(innerR - config.borderWidth) * ((i + 1) / 7)} />
                        ))}
                    </g>
                );
            default:
                return null;
        }
    };

    const renderSeparators = () => {
        if (config.separatorType === 'none') return null;

        const renderShape = (cx: number, cy: number) => {
            switch (config.separatorType) {
                case 'dot':
                    return <circle cx={cx} cy={cy} r={8} fill={config.separatorColor} />;
                case 'line':
                    return <rect x={cx - 2} y={cy - 12} width={4} height={24} fill={config.separatorColor} rx={1} />;
                case 'diamond':
                    // Standard diamond shape
                    return <polygon points={`${cx},${cy - 10} ${cx + 10},${cy} ${cx},${cy + 10} ${cx - 10},${cy}`} fill={config.separatorColor} />;
                case 'triangle':
                    return <polygon points={`${cx},${cy - 10} ${cx + 8},${cy + 6} ${cx - 8},${cy + 6}`} fill={config.separatorColor} />;
                case 'star':
                    // Re-using star generation logic but relative to local coordinates would be cleaner,
                    // but generateStarPoints assumes global coordinates. 
                    // Let's just use a simple static star path centered at 0,0 and translate.
                    // Or simpler: generate points for the specific center.
                    return <polygon points={generateStarPoints(cx, cy, 5, 10, 4)} fill={config.separatorColor} />;
                default:
                    return null;
            }
        };

        // Left and Right positions
        // Left: x = c - ringMidR, y = c
        // Right: x = c + ringMidR, y = c
        return (
            <g>
                {renderShape(c - ringMidR, c)}
                {renderShape(c + ringMidR, c)}
            </g>
        );
    };

    return (
        <svg
            ref={ref}
            xmlns="http://www.w3.org/2000/svg"
            viewBox={`0 0 ${size} ${size}`}
            width="100%"
            height="100%"
            className="select-none"
        >
            <defs>
                <filter id={`colorFilter_${config.symbolColor.replace('#', '')}`}>
                    <feFlood floodColor={config.symbolColor} result="flood" />
                    <feComposite in="flood" in2="SourceAlpha" operator="in" />
                </filter>
                <path id="textPathTop" d={`M ${c - ringMidR}, ${c} A ${ringMidR} ${ringMidR} 0 1 1 ${c + ringMidR} ${c}`} />
                <path id="textPathBottom" d={`M ${c - ringMidR}, ${c} A ${ringMidR} ${ringMidR} 0 0 0 ${c + ringMidR} ${c}`} />
            </defs>

            {/* 1. Main Background / Outer Border */}
            <circle cx={c} cy={c} r={outerR} fill={config.borderColor} />

            {/* 2. Ring Background */}
            <circle cx={c} cy={c} r={outerR - config.borderWidth} fill={config.ringColor} />

            {/* 3. Text on Ring */}
            <text style={textStyle}>
                <textPath {...{ href: "#textPathTop", startOffset: "50%", side: "left", spacing: "auto" } as any}>
                    {config.topText}
                </textPath>
            </text>

            <text style={textStyle}>
                <textPath {...{ href: "#textPathBottom", startOffset: "50%", side: "left", spacing: "auto" } as any}>
                    {config.bottomText}
                </textPath>
            </text>

            {/* Separators */}
            {renderSeparators()}

            {/* 4. Inner Circle Border */}
            <circle cx={c} cy={c} r={innerR} fill={config.borderColor} />

            {/* 5. Inner Circle Background */}
            <circle cx={c} cy={c} r={innerR - config.borderWidth} fill={config.innerColor} />

            {/* 6. Background Pattern */}
            {renderPattern()}


            {/* 7. Center Symbol */}
            {symbols[config.centerSymbol]}
        </svg>
    );
});
