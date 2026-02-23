import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Patient } from '../backend';

export function useCriticalAlerts() {
  const { actor, isFetching } = useActor();

  return useQuery<Patient[]>({
    queryKey: ['criticalAlerts'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCriticalAlerts();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 5000, // Poll every 5 seconds for real-time alerts
  });
}
