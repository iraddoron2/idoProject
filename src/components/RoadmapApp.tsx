import React, { useState } from 'react';
import ExcelIcon from '../assets/images/excel-image.svg';
import type { Exercise, Resource, RoadmapItem } from '../types';
import { calculateOverallProgress } from '../utils/progress';
import { styles } from '../utils/styles';
import Header from './Header';
import MilestoneList from './MilestoneList';
import Sidebar from './Sidebar';

const ExcelIconWrapper = () => {
  return (
    <div
      style={{
        ...styles.bgLeft,
        backgroundImage: `url(${ExcelIcon})`, // שימוש ב־URL
        backgroundSize: 'contain',
        backgroundRepeat: 'no-repeat',
        width: '1000px', // גודל מותאם אישית
        height: '1000px', // גודל מותאם אישית
        position: 'absolute',
        top: '20px',
        left: '20px',
        zIndex: 1000, // לוודא שזה מעל כל אלמנט אחר
        pointerEvents: 'none', // לא לחסום קליקים
        userSelect: 'none', // לא לאפשר בחירת טקסט
      }}
    />
  )
}

const initialData: RoadmapItem[] = [
  {
    id: 'day1',
    title: 'First Day in Microsoft',
    description: 'Onboarding, accounts setup, and orientation',
    type: 'milestone',
    resources: [
      {
        id: 'r1',
        title: 'Welcome to Microsoft',
        description: 'Onboarding video and company culture',
        type: 'video',
        link: 'https://aka.ms/welcome',
        completed: false,
      },
      {
        id: 'r2',
        title: 'IT Setup Guide',
        description: 'Configure your dev environment',
        type: 'doc',
        link: 'https://docs.microsoft.com/setup',
        completed: false,
      },
      {
        id: 'r3',
        title: 'Security Training',
        description: 'Mandatory security compliance',
        type: 'exercise',
        link: 'https://aka.ms/security',
        completed: false,
      },
    ],
  },
  {
    id: 'tech1',
    title: 'Technical Skills Preparation #1',
    description: 'Fundamentals of Azure and cloud computing',
    type: 'milestone',
    resources: [
      {
        id: 'r4',
        title: 'Azure Fundamentals',
        description: 'AZ-900 learning path',
        type: 'doc',
        link: 'https://docs.microsoft.com/azure',
        completed: false,
      },
      {
        id: 'r5',
        title: 'Cloud Computing Basics',
        description: 'Understanding IaaS, PaaS, SaaS',
        type: 'video',
        link: 'https://aka.ms/cloudbasics',
        completed: false,
      },
    ],
  },
  {
    id: 'exercises1',
    title: 'Exercises 1-3',
    description: 'Hands-on labs for Azure basics',
    type: 'exercises',
    exercises: [
      { id: 'ex1', title: 'Exercise 1: Create Azure Account', icon: '1️⃣', completed: false },
      { id: 'ex2', title: 'Exercise 2: Deploy First VM', icon: '2️⃣', completed: false },
      { id: 'ex3', title: 'Exercise 3: Setup Storage Account', icon: '3️⃣', completed: false },
    ],
  },
  {
    id: 'tech2',
    title: 'Technical Skills Preparation #2',
    description: 'C# and .NET Core development',
    type: 'milestone',
    resources: [
      {
        id: 'r6',
        title: 'C# Programming Guide',
        description: 'Complete C# documentation',
        type: 'doc',
        link: 'https://docs.microsoft.com/csharp',
        completed: false,
      },
      {
        id: 'r7',
        title: '.NET Core Fundamentals',
        description: 'Building modern applications',
        type: 'video',
        link: 'https://aka.ms/dotnetcore',
        completed: false,
      },
    ],
  },
  {
    id: 'exercises2',
    title: 'Exercises 4-7',
    description: 'C# programming challenges',
    type: 'exercises',
    exercises: [
      { id: 'ex4', title: 'Exercise 4: Hello World API', icon: '4️⃣', completed: false },
      { id: 'ex5', title: 'Exercise 5: CRUD Operations', icon: '5️⃣', completed: false },
      { id: 'ex6', title: 'Exercise 6: Authentication', icon: '6️⃣', completed: false },
      { id: 'ex7', title: 'Exercise 7: Unit Testing', icon: '7️⃣', completed: false },
    ],
  },
  {
    id: 'tech3',
    title: 'Technical Skills Preparation #3',
    description: 'DevOps and CI/CD pipelines',
    type: 'milestone',
    resources: [
      {
        id: 'r8',
        title: 'Azure DevOps Guide',
        description: 'Setting up pipelines',
        type: 'doc',
        link: 'https://docs.microsoft.com/devops',
        completed: false,
      },
      {
        id: 'r9',
        title: 'Git and Version Control',
        description: 'Best practices for teams',
        type: 'video',
        link: 'https://aka.ms/git',
        completed: false,
      },
    ],
  },
  {
    id: 'exercises3',
    title: 'Exercises 8-10',
    description: 'DevOps and deployment exercises',
    type: 'exercises',
    exercises: [
      { id: 'ex8', title: 'Exercise 8: Setup CI Pipeline', icon: '8️⃣', completed: false },
      { id: 'ex9', title: 'Exercise 9: Automated Testing', icon: '9️⃣', completed: false },
      { id: 'ex10', title: 'Exercise 10: Deploy to Production', icon: '🚀', completed: false },
    ],
  },
];

const RoadmapApp: React.FC = () => {
  const [selectedMilestone, setSelectedMilestone] = useState<RoadmapItem | null>(null);
  const [roadmapData, setRoadmapData] = useState<RoadmapItem[]>(initialData);

  const toggleResource = (itemId: string, resourceId: string) => {
    setRoadmapData(prev =>
      prev.map(item => {
        if (
          item.id === itemId &&
          item.type === 'milestone' &&
          Array.isArray(item.resources)
        ) {
          const updatedResources: Resource[] = item.resources.map(r =>
            r.id === resourceId ? { ...r, completed: !r.completed } : r
          );
          return { ...item, resources: updatedResources };
        }
        return item;
      })
    );
  };

  const toggleExercise = (itemId: string, exerciseId: string) => {
    setRoadmapData(prev =>
      prev.map(item => {
        if (item.id === itemId && item.type === 'exercises' && Array.isArray(item.exercises)) {
          const updatedExercises: Exercise[] = item.exercises.map(e =>
            e.id === exerciseId ? { ...e, completed: !e.completed } : e
          );
          return { ...item, exercises: updatedExercises };
        }
        return item;
      })
    );
  };

  const overallProgress = calculateOverallProgress(roadmapData);

  return (
    <div style={styles.container}>
        <ExcelIconWrapper/>
        <div style={styles.backgroundGlow}></div>
      <Header overallProgress={overallProgress} />

      <div style={styles.mainContent}>
        <div style={styles.roadmapContainer}>
          <div style={styles.verticalLine} />
          <MilestoneList
            data={roadmapData}
            selectedMilestone={selectedMilestone}
            setSelectedMilestone={setSelectedMilestone}
            toggleExercise={toggleExercise}
          />
        </div>

        {selectedMilestone && (
          <Sidebar
            milestone={selectedMilestone}
            toggleResource={toggleResource}
            toggleExercise={toggleExercise}
            closeSidebar={() => setSelectedMilestone(null)}
          />
        )}
      </div>
    </div>
  );
};

export default RoadmapApp;
