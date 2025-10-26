export type GridProps = {
    xs?: boolean | number;
    md?: boolean | number;
    lg?: boolean | number;
    sm?: boolean | number;
    container?: boolean;
    item?: boolean;
    spacing?: number;
    direction?: 'row' | 'row-reverse' | 'column' | 'column-reverse';
    alignItems?: 'flex-start' | 'flex-end' | 'stretch' | 'center' | 'baseline';
    justifyContent?: 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around' | 'space-evenly' | 'stretch';
    className?: string;
    flexWrap?: 'wrap' | 'nowrap' | 'wrap-reverse';
};
export declare const uiGrid: import("@digitalbranch/app").ComponentConfig<unknown, import("@digitalbranch/app").MethodsOptions, import("@digitalbranch/app").ListnersOptions, import("@digitalbranch/app").ComputedOptions>;
