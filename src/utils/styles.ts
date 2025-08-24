import type { CSSProperties } from 'react'
// import excelImage from '../assets/images/excel-image.svg'
import type { ResourceType } from '../types'

type StyleFn<T extends unknown[] = [], R = CSSProperties> = (...args: T) => R

export const styles = {
  container: {
    minHeight: '100vh',
    position: 'relative', // חובה בשביל ה-"before"
    overflow: 'hidden',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  } as CSSProperties,
  bgLeft: {
    position: 'absolute',
    top: '50%',
    left: -250,
    transform: 'translateY(-50%)',
    width: '1200px',
    height: '1200px',
    backgroundRepeat: 'no-repeat',
    backgroundSize: 'contain',
    backgroundPosition: 'center',
    zIndex: 0, // מתחת לתוכן
    pointerEvents: 'none',
    userSelect: 'none',
  } as CSSProperties,

  backgroundGlow: {
    position: 'absolute' as const,
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '100%',
    height: '100%',
    background: `radial-gradient(circle at center, rgba(0, 255, 0, 0.25) 0%, rgba(0, 255, 0, 0) 70%)`,
    zIndex: 0, // נשאר מאחור
    pointerEvents: 'none',
  } as CSSProperties,

  header: {
    background: 'white',
    boxShadow: '0 2px 10px rgba(2, 2, 2, 0.1)',
    padding: '20px 40px',
    position: 'sticky',
    top: 0,
    zIndex: 100,
  } as CSSProperties,

  headerContent: {
    maxWidth: '1400px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  } as CSSProperties,

  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
  } as CSSProperties,

  msLogo: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gridTemplateRows: '1fr 1fr',
    gap: '2px',
    width: '30px',
    height: '30px',
  } as CSSProperties,

  msLogoSquare: ((color: string) => ({
    background: color,
    width: '14px',
    height: '14px',
  })) as StyleFn<[string]>,

  title: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#323130',
  } as CSSProperties,

  stats: {
    display: 'flex',
    gap: '40px',
  } as CSSProperties,

  statItem: {
    textAlign: 'center',
  } as CSSProperties,

  statValue: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#323130',
  } as CSSProperties,

  statLabel: {
    fontSize: '14px',
    color: '#605e5c',
  } as CSSProperties,

  mainContent: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '40px',
    display: 'flex',
    gap: '40px',
  } as CSSProperties,

  roadmapContainer: {
    flex: 1,
    position: 'relative',
  } as CSSProperties,

  verticalLine: {
    position: 'absolute',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '3px',
    height: '100%',
    background: '#d4d4d4',
    zIndex: 0,
  } as CSSProperties,

  milestonesContainer: {
    position: 'relative',
    zIndex: 1,
  } as CSSProperties,

  milestoneWrapper: {
    position: 'relative',
    display: 'flex',
    justifyContent: 'center',
    marginBottom: '40px',
    border: 'solid red 2px',
  } as CSSProperties,

  milestoneBox: ((isSelected: boolean, progress: number) => ({
    background: 'white',
    borderRadius: '12px',
    padding: '25px 35px',
    width: '400px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: isSelected
      ? '0 0 0 3px #0078d4, 0 10px 30px rgba(0,0,0,0.15)'
      : '0 4px 15px rgba(0,0,0,0.1)',
    borderLeft: `4px solid ${progress === 100 ? '#107c10' : progress > 0 ? '#ff8c00' : '#d4d4d4'}`,
    transform: isSelected ? 'scale(1.02)' : 'scale(1)',
    position: 'relative',
    border: 'solid yellow 2px',
  })) as StyleFn<[boolean, number]>,

  milestoneHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '10px',
  } as CSSProperties,

  milestoneTitle: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#323130',
  } as CSSProperties,

  milestoneStatus: ((progress: number) => ({
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    background: progress === 100 ? '#107c10' : progress > 0 ? '#ff8c00' : '#d4d4d4',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    fontSize: '14px',
  })) as StyleFn<[number]>,

  milestoneDescription: {
    color: '#605e5c',
    fontSize: '14px',
    marginBottom: '15px',
  } as CSSProperties,

  progressBar: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  } as CSSProperties,

  progressBarTrack: {
    flex: 1,
    height: '6px',
    background: '#f3f2f1',
    borderRadius: '3px',
    overflow: 'hidden',
  } as CSSProperties,

  progressBarFill: ((progress: number) => ({
    width: `${progress}%`,
    height: '100%',
    background: 'linear-gradient(90deg, #0078d4, #5c2d91)',
    transition: 'width 0.3s ease',
  })) as StyleFn<[number]>,

  progressText: {
    fontSize: '13px',
    fontWeight: 'bold',
    color: '#323130',
  } as CSSProperties,

  exercisesContainer: {
    position: 'absolute',
    left: '0px',
    top: '50%',
    transform: 'translateY(-50%)',
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
    border: 'solid blue 6px',
  } as CSSProperties,

  exerciseBox: ((completed: boolean) => ({
    background: completed ? '#f0fdf4' : 'white',
    border: `2px solid ${completed ? '#107c10' : '#d4d4d4'}`,
    borderRadius: '8px',
    padding: '12px 20px',
    minWidth: '220px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    position: 'relative',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
  })) as StyleFn<[boolean]>,

  exerciseConnector: {
    position: 'absolute',
    left: '-30px',
    top: '50%',
    width: '30px',
    height: '2px',
    borderTop: '2px dashed #d4d4d4',
    border: 'solid green 2px',
  } as CSSProperties,

  exerciseTitle: {
    fontSize: '14px',
    fontWeight: 600,
    color: '#323130',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  } as CSSProperties,

  sidebar: {
    width: '400px',
    background: 'white',
    borderRadius: '12px',
    padding: '25px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
    maxHeight: 'calc(100vh - 160px)',
    overflowY: 'auto',
    position: 'sticky',
    top: '100px',
  } as CSSProperties,

  sidebarHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '20px',
  } as CSSProperties,

  sidebarTitle: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#323130',
    marginBottom: '5px',
  } as CSSProperties,

  sidebarSubtitle: {
    fontSize: '14px',
    color: '#605e5c',
  } as CSSProperties,

  closeButton: {
    background: 'transparent',
    border: 'none',
    fontSize: '24px',
    color: '#605e5c',
    cursor: 'pointer',
    padding: 0,
    width: '30px',
    height: '30px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  } as CSSProperties,

  sectionTitle: {
    fontSize: '14px',
    fontWeight: 600,
    color: '#605e5c',
    textTransform: 'uppercase',
    marginBottom: '15px',
    marginTop: '25px',
  } as CSSProperties,

  resourceItem: ((completed: boolean) => ({
    background: completed ? '#f0fdf4' : '#f3f2f1',
    borderRadius: '8px',
    padding: '15px',
    marginBottom: '12px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    border: completed ? '2px solid #107c10' : '2px solid transparent',
  })) as StyleFn<[boolean]>,

  resourceHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '8px',
  } as CSSProperties,

  resourceTitle: {
    fontSize: '15px',
    fontWeight: 600,
    color: '#323130',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  } as CSSProperties,

  resourceIcon: ((type: ResourceType) => ({
    width: '20px',
    height: '20px',
    borderRadius: '4px',
    background:
      type === 'video'
        ? '#ff0000'
        : type === 'doc'
        ? '#0078d4'
        : type === 'exercise'
        ? '#107c10'
        : '#5c2d91',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '12px',
  })) as StyleFn<[ResourceType]>,

  resourceDescription: {
    fontSize: '13px',
    color: '#605e5c',
    marginBottom: '8px',
    marginLeft: '28px',
  } as CSSProperties,

  resourceLink: {
    fontSize: '12px',
    color: '#0078d4',
    textDecoration: 'none',
    marginLeft: '28px',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
  } as CSSProperties,

  checkbox: ((checked: boolean) => ({
    width: '20px',
    height: '20px',
    borderRadius: '50%',
    border: checked ? 'none' : '2px solid #d4d4d4',
    background: checked ? '#107c10' : 'transparent',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '12px',
  })) as StyleFn<[boolean]>,
}
