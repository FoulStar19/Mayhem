import type { ComponentType, LazyExoticComponent } from 'react';

export interface GameDefinition {
  id: string;
  title: string;
  description: string;
  category: 'puzzle' | 'board' | 'card' | 'strategy';
  component: LazyExoticComponent<ComponentType>;
}