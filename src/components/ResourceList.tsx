import React from 'react';
import type { Resource } from '../types';
import { getResourceIcon } from '../utils/icons';
import { styles } from '../utils/styles';

type ResourceListProps = {
  resources: Resource[];
  milestoneId: string;
  onToggle: (milestoneId: string, resourceId: string) => void;
};

const ResourceList: React.FC<ResourceListProps> = ({ resources, milestoneId, onToggle }) => {
  if (!resources?.length) return null;

  return (
    <>
      <div style={styles.sectionTitle}>📚 Learning Resources</div>
      {resources.map((resource) => (
        <div
          key={resource.id}
          style={styles.resourceItem(resource.completed)}
          onClick={() => onToggle(milestoneId, resource.id)}
        >
          <div style={styles.resourceHeader}>
            <div style={styles.resourceTitle}>
              <div style={styles.resourceIcon(resource.type)}>
                {getResourceIcon(resource.type)}
              </div>
              {resource.title}
            </div>
            <div style={styles.checkbox(resource.completed)}>
              {resource.completed && '✓'}
            </div>
          </div>
          <div style={styles.resourceDescription}>{resource.description}</div>
          <a
            href={resource.link}
            target="_blank"
            rel="noopener noreferrer"
            style={styles.resourceLink}
            onClick={(e) => e.stopPropagation()}
          >
            Open Resource →
          </a>
        </div>
      ))}
    </>
  );
};

export default ResourceList;
