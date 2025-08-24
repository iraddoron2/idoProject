import React from 'react';
import type { RoadmapItem } from '../types';
import { styles } from '../utils/styles';
import MilestoneBox from './MilestoneBox';

type MilestoneListProps = {
  data: RoadmapItem[];
  selectedMilestone: RoadmapItem | null;
  setSelectedMilestone: (item: RoadmapItem) => void;
  toggleExercise: (itemId: string, exerciseId: string) => void;
};

const MilestoneList: React.FC<MilestoneListProps> = ({
  data,
  selectedMilestone,
  setSelectedMilestone,
  toggleExercise,
}) => {
  return (
    <div style={styles.milestonesContainer}>
      {data.map((item) => (
        <MilestoneBox
          key={item.id}
          item={item}
          isSelected={selectedMilestone?.id === item.id}
          onSelect={setSelectedMilestone}
          toggleExercise={toggleExercise}
        />
      ))}
    </div>
  );
};

export default MilestoneList;
