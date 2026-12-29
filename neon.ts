import { defineConfig } from "@neon/config/v1";

export default defineConfig({
  // Declare your Neon services here
  auth: false,
  // Branch policy: per-branch tuning
  branch: (branch) => {
    if (branch.isDefault) {
      // Default branch: no overrides, uses project defaults
      return {};
    }
    if (!branch.exists) {
      // New non-default branches are long-lived (dev, staging): no auto-
      // expiry. For a throwaway branch, add `ttl: "7d"` here temporarily
      // or delete it with `neon branches delete <name>` when done.
      return {};
    }
    // Existing branch: no changes
    return {};
  },
});
