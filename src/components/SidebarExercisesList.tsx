import React from 'react';
import type { Exercise } from '../types';
import { styles } from '../utils/styles';

type SidebarExercisesListProps = {
  milestoneId: string;
  exercises: Exercise[];
  onToggle: (milestoneId: string, exerciseId: string) => void;
};

const SidebarExercisesList: React.FC<SidebarExercisesListProps> = ({ milestoneId, exercises, onToggle }) => {
  if (!exercises?.length) return null;

  return (
    <>
      <div style={styles.sectionTitle}>💻 Practical Exercises</div>
      {exercises.map((exercise) => (
        <div
          key={exercise.id}
          style={styles.resourceItem(exercise.completed)}
          onClick={() => onToggle(milestoneId, exercise.id)}
        >
          <div style={styles.resourceHeader}>
            <div style={styles.resourceTitle}>
              <span style={{ width: 20, textAlign: 'center' }}>{exercise.icon}</span>
              {exercise.title}
            </div>
            <div style={styles.checkbox(exercise.completed)}>
              {exercise.completed && '✓'}
            </div>
          </div>
        </div>
      ))}
    </>
  );
};

export default SidebarExercisesList;
