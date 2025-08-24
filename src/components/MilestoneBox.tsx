import React from 'react';
import type { RoadmapItem } from '../types';
import { calculateProgress } from '../utils/progress';
import { styles } from '../utils/styles';
import ExerciseList from './ExerciseList';

type MilestoneBoxProps = {
  item: RoadmapItem;
  isSelected: boolean;
  onSelect: (item: RoadmapItem) => void;
  toggleExercise: (itemId: string, exerciseId: string) => void;
};

const MilestoneBox: React.FC<MilestoneBoxProps> = ({ item, isSelected, onSelect, toggleExercise }) => {
  const progress = calculateProgress(item);

  return (
    <div style={styles.milestoneWrapper}>
      <div
        style={styles.milestoneBox(isSelected, progress)}
        onClick={() => onSelect(item)}
      >
        <div style={styles.milestoneHeader}>
          <div style={styles.milestoneTitle}>{item.title}</div>
          <div style={styles.milestoneStatus(progress)}>
            {progress === 100 ? '✓' : progress > 0 ? '•' : ''}
          </div>
        </div>
        <div style={styles.milestoneDescription}>{item.description}</div>
        <div style={styles.progressBar}>
          <div style={styles.progressBarTrack}>
            <div style={styles.progressBarFill(progress)} />
          </div>
          <span style={styles.progressText}>{progress}%</span>
        </div>
      </div>

      {'exercises' in item && item.exercises && (
        <ExerciseList
          itemId={item.id}
          exercises={item.exercises}
          toggleExercise={toggleExercise}
        />
      )}
    </div>
  );
};

export default MilestoneBox;
