import { createScopedPageHooks } from "@/state/scopedHooks";

export const { usePageState, usePageWriter } = createScopedPageHooks("R08");
