import { useMemo } from "react";
import type { DisplayModel } from "@/lib/display-model";
import { DEFAULT_MODEL } from "@/lib/constants";

export function useAvailableModels() {
  const models: DisplayModel[] = useMemo(
    () => [
      {
        id: DEFAULT_MODEL,
        label: "Mayday",
      },
    ],
    []
  );

  return { models, isLoading: false, error: null };
}
