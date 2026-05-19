export interface NavItem {
  href: string;
  label: string;
  icon: string;
}

export interface FilterOption {
  value: string;
  label: string;
}

export interface TabItem {
  value: string;
  label: string;
}

export interface PriceRange {
  min: number;
  max: number;
}
