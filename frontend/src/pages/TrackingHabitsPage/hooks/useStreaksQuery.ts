import { useQuery } from '@tanstack/react-query';
import { fetchStreaks } from '@/api/habit';

export function useStreaksQuery(createdBy: string | undefined) {
  return useQuery({
    queryKey: ['streaks', createdBy],
    queryFn: () => fetchStreaks(createdBy!),
    enabled: !!createdBy,
    staleTime: 0, // Always refetch when invalidated
  });
}
