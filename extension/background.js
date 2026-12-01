importScripts("default-profile.js");

chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.sync.get("profile", (data) => {
    if (!data.profile) {
      chrome.storage.sync.set({ profile: DEFAULT_PROFILE });
    }
  });
});
