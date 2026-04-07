import { BugStatus } from '../constants/enums';
import { BugState } from './BugState';

export class ClosedState implements BugState {
  public readonly status = BugStatus.CLOSED;

  public canTransitionTo(nextStatus: BugStatus): boolean {
    return nextStatus === BugStatus.REOPENED;
  }
}
