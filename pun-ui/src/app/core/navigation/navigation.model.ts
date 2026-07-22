export type NavPlacement = 'desktop-header' | 'mobile-header' | 'footer';

export interface NavItem {
    id: string;
    label: string;
    route: string;
    placements: readonly NavPlacement[];
}
