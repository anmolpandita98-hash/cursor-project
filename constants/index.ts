import { NavLink, CategoryGroup } from '../types';

export const NAV_LINKS: NavLink[] = [
  { label: 'Solutions', href: '#', active: false },
  { label: 'Use Case', href: '#', active: false },
  { label: 'Guides', href: '#', active: false },
  { label: 'Change Log', href: '#', active: false },
];

export const FOOTER_LINKS: NavLink[] = [
  { label: 'Solutions', href: '#', active: false },
  { label: 'Use Case', href: '#', active: false },
  { label: 'Security', href: '#', active: false },
  { label: 'About Us', href: '#', active: false },
  { label: 'Knowledge Base', href: '#', active: false },
];

export const CATEGORIES: CategoryGroup[] = [
  {
    id: 'category-one',
    label: 'Category One',
    items: [
      { id: 'brokers', label: 'Brokers', icon: 'network' },
      { id: 'lawyers', label: 'Lawyers', icon: 'square-d' },
      { id: 'lenders', label: 'Lenders', icon: 'lightning' },
    ],
  },
];

export const SOLUTIONS_LIST = [
  { id: '1', label: 'Solutions', icon: 'ai-brain' },
  { id: '2', label: 'Solutions', icon: 'envelope' },
  { id: '3', label: 'Solutions', icon: 'documents' },
  { id: '4', label: 'Solutions', icon: 'skull' },
  { id: '5', label: 'Solutions', icon: 'monitor' },
];

export const ARTICLES = [
  {
    id: '1',
    title: 'Quickstart',
    description: 'Deploy Your First Docs Site In Minutes With Our Step-By-Step Guide',
    iconType: 'triangle' as const,
    gradientFrom: 'from-orange-500',
    gradientTo: 'to-purple-600',
    isGradient: true,
  },
  {
    id: '2',
    title: 'Quickstart',
    description: 'Deploy Your First Docs Site In Minutes With Our Step-By-Step Guide',
    iconType: 'dots' as const,
    gradientFrom: 'from-purple-600',
    gradientTo: 'to-purple-600',
    isGradient: false,
  },
];

export const BROKER_SOLUTIONS = [
  'Broker Solutions',
  'Broker Solutions',
  'Broker Solutions',
  'Broker Solutions',
];
