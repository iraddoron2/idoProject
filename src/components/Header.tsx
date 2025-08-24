import React from 'react';
import type { OverallProgress } from '../types';
import { styles } from '../utils/styles';

type HeaderProps = {
  overallProgress: OverallProgress;
};

const Header: React.FC<HeaderProps> = ({ overallProgress }) => {
  return (
    <div style={styles.header}>
      <div style={styles.headerContent}>
        <div style={styles.logo}>
          <div style={styles.msLogo}>
            <div style={styles.msLogoSquare('#f25022')} />
            <div style={styles.msLogoSquare('#7fba00')} />
            <div style={styles.msLogoSquare('#00a4ef')} />
            <div style={styles.msLogoSquare('#ffb900')} />
          </div>
          <h1 style={styles.title}>Software Engineer Ramp-up Roadmap</h1>
        </div>

        <div style={styles.stats}>
          <div style={styles.statItem}>
            <div style={styles.statValue}>{overallProgress.completed}</div>
            <div style={styles.statLabel}>Completed</div>
          </div>
          <div style={styles.statItem}>
            <div style={styles.statValue}>{overallProgress.total}</div>
            <div style={styles.statLabel}>Total Tasks</div>
          </div>
          <div style={styles.statItem}>
            <div style={{ ...styles.statValue, color: '#5c2d91' }}>
              {overallProgress.percentage}%
            </div>
            <div style={styles.statLabel}>Progress</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
