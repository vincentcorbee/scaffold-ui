import { AttributeChanged } from '@digitalbranch/app';
export declare const uiNavigationDrawer: import("@digitalbranch/app").ComponentConfig<() => {
    zIndex: number;
}, {
    handleClose(): void;
}, {
    attributeChanged({ name, value }: AttributeChanged): void;
}, import("@digitalbranch/app").ComputedOptions>;
