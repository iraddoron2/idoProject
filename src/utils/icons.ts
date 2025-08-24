import type { ResourceType } from '../types';

export const getResourceIcon = (type: ResourceType): string => {
  switch (type) {
    case 'video':
      return '▶';
    case 'doc':
      return '📄';
    case 'exercise':
      return '💪';
    default:
      return '🔗';
  }
};
