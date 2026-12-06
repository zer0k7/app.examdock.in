export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.examdock.app";

export const RELEASE_VERSION = "3.0.0";

export const RELEASE_TAG = `v${RELEASE_VERSION}`;

export const SHORT_REDIRECT_URL = "https://app.examdock.in/play";

export const SHORT_REDIRECT_ALT_URL = "https://app.examdock.in/download";

// Backwards compatibility helpers
export const RELEASE_BASE_URL = PLAY_STORE_URL;
export const APK_FILES = {
  arm64: `ExamDock-${RELEASE_TAG}.apk`,
} as const;
export const DIRECT_APK_URL = PLAY_STORE_URL;
export function triggerDirectDownload(url: string = PLAY_STORE_URL) {
  if (typeof window === "undefined") return;
  window.open(url, "_blank", "noopener,noreferrer");
}
