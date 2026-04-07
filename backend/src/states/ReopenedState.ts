import { BugStatus } from '../constants/enums';
import { BugState } from './BugState';

export class ReopenedState implements BugState {
  public readonly status = BugStatus.REOPENED;

  public canTransitionTo(nextStatus: BugStatus): boolean {
    return nextStatus === BugStatus.IN_PROGRESS;
  }
}
