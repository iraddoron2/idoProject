import type { OverallProgress, RoadmapItem } from '../types';

export const calculateProgress = (item: RoadmapItem): number => {
  let completed = 0;
  let total = 0;

  if ('resources' in item && item.resources) {
    total += item.resources.length;
    completed += item.resources.filter(r => r.completed).length;
  }
  if ('exercises' in item && item.exercises) {
    total += item.exercises.length;
    completed += item.exercises.filter(e => e.completed).length;
  }

  return total === 0 ? 0 : Math.round((completed / total) * 100);
};

export const calculateOverallProgress = (data: RoadmapItem[]): OverallProgress => {
  let completed = 0;
  let total = 0;

  data.forEach(item => {
    if ('resources' in item && item.resources) {
      total += item.resources.length;
      completed += item.resources.filter(r => r.completed).length;
    }
    if ('exercises' in item && item.exercises) {
      total += item.exercises.length;
      completed += item.exercises.filter(e => e.completed).length;
    }
  });

  return {
    completed,
    total,
    percentage: total === 0 ? 0 : Math.round((completed / total) * 100),
  };
};
