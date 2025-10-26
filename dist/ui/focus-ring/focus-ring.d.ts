import { AttributeChanged } from '@digitalbranch/app';
export declare const uiFocusRing: import("@digitalbranch/app").ComponentConfig<() => any, {
    setVisibility(state: boolean): void;
}, {
    ready(): void;
    attributeChanged(e: AttributeChanged): void;
}, import("@digitalbranch/app").ComputedOptions>;
