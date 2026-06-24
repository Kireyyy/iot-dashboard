/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

const tintColorLight = '#FF8C00'; // Orange
const tintColorDark = '#FF8C00'; // Orange

export const Colors = {
  light: {
    text: '#FFFFFF',
    background: '#1A1A1A', // Dark background
    tint: tintColorLight,
    icon: '#FF8C00',
    tabIconDefault: '#888888',
    tabIconSelected: '#FF8C00',
    primary: '#1A1A1A', // Black
    secondary: '#FF8C00', // Orange
    card: '#2A2A2A',
    border: '#333333',
    success: '#4CAF50',
    warning: '#FFC107',
    error: '#FF5252',
  },
  dark: {
    text: '#FFFFFF',
    background: '#0F0F0F', // Darker black
    tint: tintColorDark,
    icon: '#FF8C00',
    tabIconDefault: '#888888',
    tabIconSelected: '#FF8C00',
    primary: '#0F0F0F', // Black
    secondary: '#FF8C00', // Orange
    card: '#1A1A1A',
    border: '#2A2A2A',
    success: '#66BB6A',
    warning: '#FFA726',
    error: '#EF5350',
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
