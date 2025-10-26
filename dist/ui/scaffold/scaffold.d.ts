export type SafeAreaCSSVariables = '--safe-area-inset-top' | '--safe-area-inset-bottom' | '--safe-area-inset-left' | '--safe-area-inset-right';
export type ScreenOrientation = 'portrait-primary' | 'portrait-secondary' | 'landscape-primary' | 'landscape-secondary';
export type ViewportName = 'mobile' | 'tablet' | 'desktop';
export type DisplayMode = 'browser' | 'standalone';
export type SafeArea = {
    top: number;
    left: number;
    bottom: number;
    right: number;
};
export type Viewport = {
    name: ViewportName;
    min: number;
    max: number;
    orientation: ScreenOrientation;
    displayMode: DisplayMode;
    safeArea: SafeArea;
};
export type ColorSchema = 'light' | 'dark';
export type ThemeSettings = {
    colorScheme: ColorSchema;
};
type ScaffoldData = {
    hasTopAppBar: boolean;
    darkModePreference: MediaQueryList | null;
};
export declare const SCAFFOLD_SERVICE_TOKEN = "scaffoldService";
export declare const VIEWPORT_SERVICE_TOKEN = "viewportService";
export declare class ScaffoldService {
    #private;
    constructor();
    get colorScheme(): ColorSchema;
    set colorScheme(colorScheme: ColorSchema);
    get themeSettings(): ThemeSettings;
    set themeSettings(themeSettings: ThemeSettings);
    on(event: 'colorScheme', handler: () => void): void;
    off(event: 'colorScheme', handler: () => void): void;
}
export declare class ViewportService {
    #private;
    constructor();
    set viewport(viewport: Viewport | null);
    get viewport(): Viewport | null;
    on(event: 'viewport', cb: (viewport: Viewport) => void): void;
    off(event: 'viewport', cb: (viewport: Viewport) => void): void;
    destroy(): void;
}
export declare const uiScaffold: import("@digitalbranch/app").ComponentConfig<() => ScaffoldData, {
    onSlotChange(e: Event): void;
    onCustomPropertyHeight(e: CustomEvent<string>): void;
    getThemeSettings(): any;
    handleDarkModePreferenceChange(): void;
    handleColorSchemeChange(colorScheme: ColorSchema): void;
}, {
    ready(): void;
    disconnected(): void;
}, import("@digitalbranch/app").ComputedOptions>;
export {};
