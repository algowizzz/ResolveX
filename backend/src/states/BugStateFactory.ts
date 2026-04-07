import { BugStatus } from '../constants/enums';
import { AppError } from '../utils/appError';
import { BugState } from './BugState';
import { ClosedState } from './ClosedState';
import { InProgressState } from './InProgressState';
import { OpenState } from './OpenState';
import { ReopenedState } from './ReopenedState';
import { ResolvedState } from './ResolvedState';

export class BugStateFactory {
  public static fromStatus(status: BugStatus): BugState {
    switch (status) {
      case BugStatus.OPEN:
        return new OpenState();
      case BugStatus.IN_PROGRESS:
        return new InProgressState();
      case BugStatus.RESOLVED:
        return new ResolvedState();
      case BugStatus.CLOSED:
        return new ClosedState();
      case BugStatus.REOPENED:
        return new ReopenedState();
      default:
        throw new AppError(`Unknown bug status: ${status}`, 400);
    }
  }
}
