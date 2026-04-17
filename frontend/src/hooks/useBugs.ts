import { useCallback, useEffect, useMemo, useState } from 'react';
import { bugService } from '../services/bugService';
import { userService } from '../services/userService';
import { Bug, BugStatus, Priority, User } from '../types';
import { useAuth } from './useAuth';

export interface BugFilters {
  search: string;
  status: BugStatus | 'ALL';
  priority: Priority | 'ALL';
}

export const useBugs = () => {
  const { user } = useAuth();
  const [bugs, setBugs] = useState<Bug[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<BugFilters>({
    search: '',
    status: 'ALL',
    priority: 'ALL'
  });

  const developers = useMemo(
    () => users.filter((candidate) => candidate.role === 'DEVELOPER'),
    [users]
  );

  const loadBugs = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await bugService.getVisibleBugs();
      setBugs(result);
    } catch (requestError) {
      setError((requestError as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  const loadUsersIfAdmin = useCallback(async () => {
    if (user?.role !== 'ADMIN') {
      setUsers([]);
      return;
    }

    try {
      const result = await userService.getUsers();
      setUsers(result);
    } catch (requestError) {
      setError((requestError as Error).message);
    }
  }, [user?.role]);

  useEffect(() => {
    if (!user) {
      return;
    }

    loadBugs().catch(() => undefined);
    loadUsersIfAdmin().catch(() => undefined);
  }, [loadBugs, loadUsersIfAdmin, user]);

  const filteredBugs = useMemo(() => {
    return bugs.filter((bug) => {
      const searchable = `${bug.id} ${bug.title}`.toLowerCase();
      const matchesSearch = filters.search
        ? searchable.includes(filters.search.toLowerCase())
        : true;
      const matchesStatus = filters.status === 'ALL' || bug.status === filters.status;
      const matchesPriority = filters.priority === 'ALL' || bug.priority === filters.priority;

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [bugs, filters]);

  const createBug = useCallback(
    async (payload: { title: string; description: string; priority: Priority }) => {
      await bugService.createBug(payload);
      await loadBugs();
    },
    [loadBugs]
  );

  const assignBug = useCallback(
    async (bugId: string, developerId: string) => {
      await bugService.assignBug(bugId, developerId);
      await loadBugs();
    },
    [loadBugs]
  );

  const updateStatus = useCallback(
    async (bugId: string, status: BugStatus) => {
      await bugService.updateStatus(bugId, status);
      await loadBugs();
    },
    [loadBugs]
  );

  const addComment = useCallback(
    async (bugId: string, text: string) => {
      await bugService.addComment(bugId, text);
    },
    []
  );

  return {
    bugs,
    developers,
    filteredBugs,
    filters,
    loading,
    error,
    setError,
    setFilters,
    loadBugs,
    loadUsersIfAdmin,
    createBug,
    assignBug,
    updateStatus,
    addComment
  };
};
