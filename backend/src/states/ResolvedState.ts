import { BugStatus } from '../constants/enums';
import { BugState } from './BugState';

export class ResolvedState implements BugState {
  public readonly status = BugStatus.RESOLVED;

  public canTransitionTo(nextStatus: BugStatus): boolean {
    return nextStatus === BugStatus.CLOSED || nextStatus === BugStatus.REOPENED;
  }
}
