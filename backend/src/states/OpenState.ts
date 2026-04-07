import { BugStatus } from '../constants/enums';
import { BugState } from './BugState';

export class OpenState implements BugState {
  public readonly status = BugStatus.OPEN;

  public canTransitionTo(nextStatus: BugStatus): boolean {
    return nextStatus === BugStatus.IN_PROGRESS;
  }
}
