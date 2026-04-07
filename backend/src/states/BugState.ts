import { BugStatus } from '../constants/enums';

export interface BugState {
  readonly status: BugStatus;
  canTransitionTo(nextStatus: BugStatus): boolean;
}
