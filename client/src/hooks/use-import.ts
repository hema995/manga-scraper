import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type ImportConfig } from "@shared/routes";
import { apiRequest } from "@/lib/queryClient";

export function useStartImport() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (config: ImportConfig) => {
      const res = await apiRequest("POST", api.import.start.path, config);
      return api.import.start.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.logs.list.path] });
    },
  });
}

export function useLogs() {
  return useQuery({
    queryKey: [api.logs.list.path],
    queryFn: async () => {
      const res = await fetch(api.logs.list.path);
      if (!res.ok) throw new Error("Failed to fetch logs");
      return api.logs.list.responses[200].parse(await res.json());
    },
    refetchInterval: 5000, // Live poll logs
  });
}
