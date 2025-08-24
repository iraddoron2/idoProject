import React from 'react';
import { styles } from '../utils/styles';

type ExerciseBoxProps = {
  icon: string;
  title: string;
  completed: boolean;
  onClick: (e: React.MouseEvent<HTMLDivElement>) => void;
};

const ExerciseBox: React.FC<ExerciseBoxProps> = ({ icon, title, completed, onClick }) => {
  return (
    <div style={styles.exerciseBox(completed)} onClick={onClick}>
      <div style={styles.exerciseConnector} />
      <div style={styles.exerciseTitle}>
        <span>{icon}</span>
        <span>{title}</span>
        {completed && <span style={{ marginLeft: 'auto' }}>✓</span>}
      </div>
    </div>
  );
};

export default ExerciseBox;
