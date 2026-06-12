import { useQuery } from '@tanstack/react-query';
import { fetchHabits } from '@/api/habit';

export function useHabitsQuery() {
  return useQuery({
    queryKey: ['habits'],
    queryFn: fetchHabits,
    staleTime: 0, // Always refetch when invalidated
    gcTime: 10 * 60 * 1000, // 10 min
    retry: 3,
  });
}
