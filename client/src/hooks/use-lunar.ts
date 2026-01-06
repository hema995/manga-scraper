import { useQuery, useMutation } from "@tanstack/react-query";
import { api, buildUrl, type LunarUploadRequestSchema } from "@shared/routes";
import { apiRequest } from "@/lib/queryClient";
import { z } from "zod";

type UploadRequest = z.infer<typeof LunarUploadRequestSchema>;

export function useCheckLunar(slug: string | null) {
  return useQuery({
    queryKey: [api.lunar.check.path, slug],
    queryFn: async () => {
      if (!slug) return null;
      const url = buildUrl(api.lunar.check.path, { slug });
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to check Lunar API");
      return api.lunar.check.responses[200].parse(await res.json());
    },
    enabled: !!slug,
    retry: false,
  });
}

export function useUploadToLunar() {
  return useMutation({
    mutationFn: async (data: UploadRequest) => {
      const res = await apiRequest("POST", api.lunar.upload.path, data);
      return api.lunar.upload.responses[200].parse(await res.json());
    },
  });
}
