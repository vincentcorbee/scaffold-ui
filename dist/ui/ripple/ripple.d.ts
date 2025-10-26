export type RippleState = {
    center: boolean;
    pressed: boolean;
    animationActive: boolean;
    animationDeactive: boolean;
    animationActiveEnded: boolean;
    rippleScale: number;
    rippleDim: number;
    pos: {
        x: number;
        y: number;
    };
};
export declare const uiRipple: import("@digitalbranch/app").ComponentConfig<() => RippleState, {
    onMouseDown(e: MouseEvent): void;
    onMouseUp(): void;
    onAnimationStart(e: AnimationEvent): void;
    onAnimationEnd(e: AnimationEvent): void;
}, {
    ready(): void;
    beforeDestroy(): void;
}, import("@digitalbranch/app").ComputedOptions>;
