import React from 'react';
import type { RoadmapItem } from '../types';
import { styles } from '../utils/styles';
import ResourceList from './ResourceList';
import SidebarExercisesList from './SidebarExercisesList';

type SidebarProps = {
  milestone: RoadmapItem;
  toggleResource: (itemId: string, resourceId: string) => void;
  toggleExercise: (itemId: string, exerciseId: string) => void;
  closeSidebar: () => void;
};

const Sidebar: React.FC<SidebarProps> = ({ milestone, toggleResource, toggleExercise, closeSidebar }) => {
  return (
    <div style={styles.sidebar}>
      <div style={styles.sidebarHeader}>
        <div>
          <div style={styles.sidebarTitle}>{milestone.title}</div>
          <div style={styles.sidebarSubtitle}>{milestone.description}</div>
        </div>
        <button style={styles.closeButton} onClick={closeSidebar}>×</button>
      </div>

      {'resources' in milestone && (milestone.resources?.length ?? 0) > 0 && (
        <ResourceList
          resources={milestone.resources ?? []}
          milestoneId={milestone.id}
          onToggle={toggleResource}
        />
      )}

      {'exercises' in milestone && (milestone.exercises?.length ?? 0) > 0 && (
        <SidebarExercisesList
          exercises={milestone.exercises ?? []}
          milestoneId={milestone.id}
          onToggle={toggleExercise}
        />
      )}
    </div>
  );
};

export default Sidebar;
