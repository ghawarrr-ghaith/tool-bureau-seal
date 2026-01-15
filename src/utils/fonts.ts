export const GOOGLE_FONTS_MAP: Record<string, string> = {
    'Montserrat': 'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700;900&display=swap',
    'Playfair Display': 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&display=swap',
    'Poppins': 'https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;900&display=swap',
    'Inter': 'https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&display=swap',
    'Roboto Mono': 'https://fonts.googleapis.com/css2?family=Roboto+Mono:wght@400;700&display=swap',
    'Cinzel': 'https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700;900&display=swap',
};

async function fetchFontAsBase64(url: string): Promise<string> {
    const response = await fetch(url);
    const blob = await response.blob();
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(blob);
    });
}

export async function embedFontInSvg(svgString: string, fontFamily: string): Promise<string> {
    const fontUrl = GOOGLE_FONTS_MAP[fontFamily];
    if (!fontUrl) {
        console.warn(`Font family ${fontFamily} not found in map.`);
        return svgString;
    }

    try {
        console.log(`[FontEmbed] Starting embedding for: ${fontFamily} using URL: ${fontUrl}`);
        
        // 1. Fetch the CSS from Google Fonts
        const cssResponse = await fetch(fontUrl);
        let cssText = await cssResponse.text();
        console.log('[FontEmbed] CSS fetched. Length:', cssText.length);

        // 2. Find all URLs in the CSS
        const urlRegex = /url\((['"]?)(.*?)\1\)/g;
        let match;
        const fontUrls = new Set<string>();

        // Collect unique URLs
        while ((match = urlRegex.exec(cssText)) !== null) {
            if (match[2] && match[2].startsWith('http')) {
                fontUrls.add(match[2]);
            }
        }

        console.log(`[FontEmbed] Found ${fontUrls.size} unique font URLs.`);

        // 3. Fetch and replace each URL
        for (const url of fontUrls) {
            try {
                const base64 = await fetchFontAsBase64(url);
                // Create a data URI. Assuming woff2 for Google Fonts usually.
                // We should detect, but woff2 is standard for the URL structure.
                // Be safer by checking extension or just using standard woff2 header if unsure,
                // but usually fetchFontAsBase64 returns 'data:application/octet-stream;...' or similar.
                // We want to make sure it's valid for CSS.
                // If the base64 string already contains "data:", we just check/fix the mime type if needed.
                // But usually replacing the http url with the data uri works.
                
                // Note: fetchFontAsBase64 from FileReader includes "data:mime;base64,..."
                // Google fonts serve as font/woff2 usually. 
                
                // Replace ALL occurrences of this URL in the CSS
                // We use split/join or global replace with escaping
                cssText = cssText.split(url).join(base64);
                console.log(`[FontEmbed] Inlined font from ${url}`);
            } catch (err) {
                console.error(`[FontEmbed] Failed to fetch/inline font ${url}:`, err);
            }
        }

        // 4. Inject the FULL CSS into SVG
        // Find the closing of <defs> or just put it after <svg ...>
        let newSvg = svgString;
        if (svgString.includes('<defs>')) {
             newSvg = svgString.replace('<defs>', `<defs><style>${cssText}</style>`);
        } else {
             newSvg = svgString.replace(/>/, `><defs><style>${cssText}</style></defs>`);
        }
        
        console.log('[FontEmbed] Success. Full CSS injected.');
        return newSvg;

    } catch (error) {
        console.error('[FontEmbed] Error embedding font:', error);
        // Alert the user so they know something went wrong
        if (typeof window !== 'undefined') {
            alert('Warning: Failed to embed fonts for export. The image may look different. Check console for details.');
        }
        return svgString;
    }
}
