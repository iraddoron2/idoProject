import React from 'react';
import type { Exercise } from '../types';
import { styles } from '../utils/styles';
import ExerciseBox from './ExerciseBox';

type ExerciseListProps = {
  itemId: string;
  exercises: Exercise[];
  toggleExercise: (itemId: string, exerciseId: string) => void;
};

const ExerciseList: React.FC<ExerciseListProps> = ({ itemId, exercises, toggleExercise }) => {
  if (!exercises?.length) return null;

  return (
    <div style={styles.exercisesContainer}>
      {exercises.map(exercise => (
        <ExerciseBox
          key={exercise.id}
          icon={exercise.icon}
          title={exercise.title}
          completed={exercise.completed}
          onClick={(e) => {
            e.stopPropagation();
            toggleExercise(itemId, exercise.id);
          }}
        />
      ))}
    </div>
  );
};

export default ExerciseList;
