export type FontFamily = 'Inter' | 'Montserrat' | 'Playfair Display' | 'Roboto Mono' | 'Poppins' | 'Cinzel';
export type CenterSymbol = 'atom' | 'react' | 'star' | 'star8' | 'star12' | 'compass' | 'custom' | 'none';
export type InnerPattern = 'none' | 'sunburst' | 'grid' | 'dots' | 'concentric';
export type SeparatorType = 'none' | 'dot' | 'star' | 'diamond' | 'line' | 'triangle';

export interface LogoConfig {
  // Dimensions
  scale: number;
  
  // Outer Ring
  ringColor: string;
  borderColor: string;
  borderWidth: number;
  
  // Ring Typography
  topText: string;
  bottomText: string;
  fontFamily: FontFamily;
  textColor: string;
  fontSize: number;
  textTracking: number; // letter-spacing
  fontWeight: string;
  
  // Separators
  separatorType: SeparatorType;
  separatorColor: string;

  // Inner Circle
  innerColor: string;
  innerPattern: InnerPattern;
  innerPatternOpacity: number;
  innerPatternColor: string;
  
  // Center Elements
  customSymbolImage: string | null; // Base64 or URL
  centerSymbol: CenterSymbol;
  symbolColor: string;
  symbolScale: number;
  symbolOffsetY: number;
}

export type TabView = 'text' | 'structure' | 'symbols' | 'colors';