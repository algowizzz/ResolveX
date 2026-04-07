import { BugStatus } from '../constants/enums';
import { BugState } from './BugState';

export class InProgressState implements BugState {
  public readonly status = BugStatus.IN_PROGRESS;

  public canTransitionTo(nextStatus: BugStatus): boolean {
    return nextStatus === BugStatus.RESOLVED;
  }
}
