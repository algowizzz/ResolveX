import { Bug, BugStatus, Comment, Priority, Role, User } from '../types';

type UnknownRecord = Record<string, unknown>;

const isRecord = (value: unknown): value is UnknownRecord =>
  typeof value === 'object' && value !== null;

const asString = (value: unknown, fallback = ''): string =>
  typeof value === 'string' ? value : fallback;

const pickId = (value: unknown): string => {
  if (typeof value === 'string') {
    return value;
  }

  if (isRecord(value)) {
    return asString(value.id) || asString(value._id);
  }

  return '';
};

const toRole = (value: unknown): Role => {
  const role = asString(value).toUpperCase();
  if (role === 'ADMIN' || role === 'DEVELOPER' || role === 'REPORTER') {
    return role;
  }

  return 'REPORTER';
};

const toStatus = (value: unknown): BugStatus => {
  const status = asString(value).toUpperCase();
  if (
    status === 'OPEN' ||
    status === 'IN_PROGRESS' ||
    status === 'RESOLVED' ||
    status === 'CLOSED' ||
    status === 'REOPENED'
  ) {
    return status;
  }

  return 'OPEN';
};

const toPriority = (value: unknown): Priority => {
  const priority = asString(value).toUpperCase();
  if (priority === 'HIGH' || priority === 'MEDIUM' || priority === 'LOW') {
    return priority;
  }

  return 'MEDIUM';
};

const normalizeUserRef = (value: unknown): User | string => {
  if (typeof value === 'string') {
    return value;
  }

  if (isRecord(value)) {
    return normalizeUser(value);
  }

  return '';
};

export const normalizeUser = (raw: unknown): User => {
  const source = isRecord(raw) ? raw : {};

  return {
    id: pickId(source),
    name: asString(source.name),
    email: asString(source.email),
    role: toRole(source.role)
  };
};

export const normalizeBug = (raw: unknown): Bug => {
  const source = isRecord(raw) ? raw : {};
  const assignedTo =
    source.assignedTo === undefined || source.assignedTo === null
      ? undefined
      : normalizeUserRef(source.assignedTo);

  return {
    id: pickId(source),
    title: asString(source.title),
    description: asString(source.description),
    status: toStatus(source.status),
    priority: toPriority(source.priority),
    createdBy: normalizeUserRef(source.createdBy),
    assignedTo,
    createdAt: asString(source.createdAt),
    updatedAt: asString(source.updatedAt)
  };
};

export const normalizeComment = (raw: unknown): Comment => {
  const source = isRecord(raw) ? raw : {};

  return {
    id: pickId(source),
    bugId: pickId(source.bugId),
    userId: normalizeUserRef(source.userId),
    text: asString(source.text),
    createdAt: asString(source.createdAt)
  };
};
