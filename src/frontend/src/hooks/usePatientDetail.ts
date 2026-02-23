import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Patient } from '../backend';

export function useGetPatientById(patientId: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Patient>({
    queryKey: ['patient', patientId],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getPatientById(patientId);
    },
    enabled: !!actor && !isFetching && !!patientId,
    refetchInterval: 5000, // Poll every 5 seconds
  });
}
