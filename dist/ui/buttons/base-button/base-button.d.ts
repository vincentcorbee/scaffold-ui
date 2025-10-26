export declare const uiBaseButton: import("@digitalbranch/app").ComponentConfig<() => {
    hasIconStart: boolean;
    hasIconEnd: boolean;
    hasLabel: boolean;
    showFocusRing: boolean;
    hasFocus: boolean;
}, {
    keyDownParent(e: KeyboardEvent): void;
    handleFocusOutParent(e: FocusEvent): void;
    handleSlotChange(e: Event): void;
    handleKeyDown(e: KeyboardEvent): void;
    handleMouseDown(): void;
    handleFocus(): void;
    handleFocusOut(): void;
    handleClick(): void;
}, {
    ready(): void;
    beforeDestroy(): void;
}, import("@digitalbranch/app").ComputedOptions>;
