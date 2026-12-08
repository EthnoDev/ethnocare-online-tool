import { track } from "@vercel/analytics";
import { REGION_LABELS } from "./trackRegionSelected";

export const trackDistributorsCompleted = (regionKey) => {
  track("Distributors Completed", {
    region: REGION_LABELS[regionKey] ?? regionKey ?? "unknown",
  });
};
