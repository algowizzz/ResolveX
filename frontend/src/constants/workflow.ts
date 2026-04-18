import { BugStatus } from '../types';

export const STATUS_TRANSITIONS: Record<BugStatus, BugStatus[]> = {
  OPEN: ['IN_PROGRESS'],
  IN_PROGRESS: ['RESOLVED'],
  RESOLVED: ['CLOSED', 'REOPENED'],
  CLOSED: ['REOPENED'],
  REOPENED: ['IN_PROGRESS']
};

export const STATUS_OPTIONS: Array<BugStatus | 'ALL'> = [
  'ALL',
  'OPEN',
  'IN_PROGRESS',
  'RESOLVED',
  'CLOSED',
  'REOPENED'
];

export const PRIORITY_OPTIONS: Array<'ALL' | 'HIGH' | 'MEDIUM' | 'LOW'> = [
  'ALL',
  'HIGH',
  'MEDIUM',
  'LOW'
];
