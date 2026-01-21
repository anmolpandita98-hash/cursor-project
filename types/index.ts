export enum ViewMode {
  GRID = 'grid',
  LIST = 'list',
  DETAIL = 'detail',
}

export interface Article {
  id: string;
  title: string;
  description: string;
  iconType: 'triangle' | 'dots';
  gradientFrom: string;
  gradientTo: string;
  isGradient: boolean;
}

export interface NavLink {
  label: string;
  href: string;
  active?: boolean;
}

export interface CategoryGroup {
  id: string;
  label: string;
  items: CategoryItem[];
}

export interface CategoryItem {
  id: string;
  label: string;
  icon: string;
}
