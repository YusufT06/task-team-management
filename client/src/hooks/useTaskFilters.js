import { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTasks } from '../store/store';

const defaultFilters = {
  search: '',
  status: '',
  priority: '',
  sort: 'dueDate',
  order: 'asc',
  page: 1,
  limit: 10,
};

export const useTaskFilters = () => {
  const [filters, setFilters] = useState(defaultFilters);
  const dispatch = useDispatch();
  const { pagination } = useSelector((state) => state.tasks);

  const updateFilter = useCallback((key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
      page: key === 'page' ? value : 1,
    }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(defaultFilters);
  }, []);

  useEffect(() => {
    dispatch(fetchTasks(filters));
  }, [dispatch, filters]);

  return {
    filters,
    updateFilter,
    resetFilters,
    pagination,
  };
};

export default useTaskFilters;
