import { useQuery, useMutation } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { apiRequest } from "@/lib/queryClient";

export function useBatoCompleted(page: number = 1, lang: string = 'en') {
  return useQuery({
    queryKey: [api.bato.completed.path, page, lang],
    queryFn: async () => {
      const url = `${api.bato.completed.path}?page=${page}&lang=${lang}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch completed manga");
      return api.bato.completed.responses[200].parse(await res.json());
    },
  });
}

export function useMangaDetails(id: string | null) {
  return useQuery({
    queryKey: [api.bato.manga.path, id],
    queryFn: async () => {
      if (!id) return null;
      const url = buildUrl(api.bato.manga.path, { id });
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch manga details");
      return api.bato.manga.responses[200].parse(await res.json());
    },
    enabled: !!id,
  });
}

export function useCreateZip() {
  return useMutation({
    mutationFn: async (chapters: string[]) => {
      const res = await apiRequest("POST", api.bato.createZip.path, { chapters });
      // Returns a blob/file, tricky to type with Zod for binary
      return res.blob();
    },
  });
}
