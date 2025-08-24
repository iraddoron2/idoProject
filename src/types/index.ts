export interface ResourceTypeMap {
  video: 'video'
  doc: 'doc'
  exercise: 'exercise'
  link: 'link'
}

// ואז לקבל את ה־union:
export type ResourceType = ResourceTypeMap[keyof ResourceTypeMap]

export interface Resource {
  id: string;
  title: string;
  description: string;
  type: ResourceType;
  link: string;
  completed: boolean;
}

export interface Exercise {
  id: string;
  title: string;
  icon: string; // emoji or short text
  completed: boolean;
}

export interface MilestoneItem {
  id: string;
  title: string;
  description: string;
  type: 'milestone';
  resources: Resource[];
  exercises?: never;
}

export interface ExercisesItem {
  id: string;
  title: string;
  description: string;
  type: 'exercises';
  exercises: Exercise[];
  resources?: never;
}

export type RoadmapItem = MilestoneItem | ExercisesItem;

export interface OverallProgress {
  completed: number;
  total: number;
  percentage: number;
}
