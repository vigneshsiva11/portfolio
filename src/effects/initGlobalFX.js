import { initBackgroundFX } from "./backgroundFX";

let initialized = false;
let cleanupFns = [];

export const initGlobalFX = () => {
  if (initialized) {
    return () => {};
  }

  initialized = true;
  cleanupFns = [initBackgroundFX()].filter(Boolean);

  return () => {
    cleanupFns.forEach((cleanup) => {
      if (typeof cleanup === "function") {
        cleanup();
      }
    });

    cleanupFns = [];
    initialized = false;
  };
};
