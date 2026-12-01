async function getProfile() {
  const stored = await chrome.storage.sync.get("profile");
  return stored.profile || DEFAULT_PROFILE;
}

async function getMedia() {
  const stored = await chrome.storage.local.get("media");
  return stored.media || {};
}

async function getActiveTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab;
}

async function checkPage() {
  const statusEl = document.getElementById("status");
  const fillBtn = document.getElementById("fillBtn");
  const previewBtn = document.getElementById("fillPreviewBtn");

  fillBtn.hidden = false;
  previewBtn.hidden = true;
  fillBtn.disabled = true;
  previewBtn.disabled = true;

  try {
    const tab = await getActiveTab();
    const isTeletalk =
      tab.url?.includes("teletalk.com.bd") ||
      tab.url?.includes("bpsc.gov.bd") ||
      tab.url?.startsWith("file://") ||
      tab.url?.includes("localhost") ||
      tab.url?.includes("127.0.0.1");

    if (!tab?.id || !isTeletalk) {
      statusEl.textContent = "Open a Teletalk / BPSC application page first.";
      statusEl.className = "status error";
      return;
    }

    let res;
    try {
      res = await chrome.tabs.sendMessage(tab.id, { action: "ping" });
    } catch {
      // Content script wasn't injected yet (e.g. extension was just reloaded or tab was open before install)
      await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ["form-options.js", "content.js"]
      });
      res = await chrome.tabs.sendMessage(tab.id, { action: "ping" });
    }

    // Application form must win over preview heuristics (app page also has Photo Preview img).
    if (res?.hasForm || res?.pageType === "application") {
      statusEl.textContent = "Application form detected. Ready to fill.";
      statusEl.className = "status ready";
      fillBtn.hidden = false;
      previewBtn.hidden = true;
      fillBtn.disabled = false;
      return;
    }

    if (res?.pageType === "preview" || res?.hasPreview) {
      statusEl.textContent = "Preview page detected. Ready to fill photo & signature.";
      statusEl.className = "status ready";
      fillBtn.hidden = true;
      previewBtn.hidden = false;
      previewBtn.disabled = false;
      return;
    }

    if (res?.pageType === "post_selection" || res?.isPostSelection) {
      statusEl.textContent = "Post selection step detected. Choose your post and click 'Next' to open the application form.";
      statusEl.className = "status info";
      fillBtn.hidden = false;
      previewBtn.hidden = true;
      fillBtn.disabled = true;
      return;
    }

    if (res?.pageType === "access_denied" || res?.isAccessDenied) {
      statusEl.textContent = "Access Denied: Direct navigation or session expired. Start from the circulars/home page first.";
      statusEl.className = "status error";
      fillBtn.hidden = false;
      previewBtn.hidden = true;
      fillBtn.disabled = true;
      return;
    }

    statusEl.textContent = "Page open, but no fillable form found.";
    statusEl.className = "status error";
  } catch {
    const tab = await getActiveTab().catch(() => null);
    if (tab?.url?.startsWith("file://")) {
      statusEl.textContent = "For local HTML files, enable 'Allow access to file URLs' in chrome://extensions.";
    } else {
      statusEl.textContent = "Reload the application page, then try again.";
    }
    statusEl.className = "status error";
  }
}

document.getElementById("fillBtn").addEventListener("click", async () => {
  const fillBtn = document.getElementById("fillBtn");
  const statusEl = document.getElementById("status");
  fillBtn.disabled = true;
  fillBtn.textContent = "Filling…";

  try {
    const tab = await getActiveTab();
    const profile = await getProfile();
    const res = await chrome.tabs.sendMessage(tab.id, {
      action: "fillForm",
      profile
    });
    if (res?.ok) {
      statusEl.textContent = "Done! Check the form on the page.";
      statusEl.className = "status ready";
    } else {
      throw new Error(res?.error || "Unknown error");
    }
  } catch (err) {
    statusEl.textContent = err.message || "Failed to fill form.";
    statusEl.className = "status error";
  }

  fillBtn.textContent = "Fill Application Form";
  fillBtn.disabled = false;
});

document.getElementById("fillPreviewBtn").addEventListener("click", async () => {
  const previewBtn = document.getElementById("fillPreviewBtn");
  const statusEl = document.getElementById("status");
  previewBtn.disabled = true;
  previewBtn.textContent = "Uploading…";

  try {
    const tab = await getActiveTab();
    const media = await getMedia();
    if (!media.photo?.dataUrl && !media.signature?.dataUrl) {
      throw new Error("Save photo & signature in Options first.");
    }
    const res = await chrome.tabs.sendMessage(tab.id, {
      action: "fillPreview",
      media
    });
    if (res?.ok) {
      statusEl.textContent = "Photo & signature filled. Review before submit.";
      statusEl.className = "status ready";
    } else {
      throw new Error(res?.error || "Unknown error");
    }
  } catch (err) {
    statusEl.textContent = err.message || "Failed to fill photo/signature.";
    statusEl.className = "status error";
  }

  previewBtn.textContent = "Fill Photo & Signature";
  previewBtn.disabled = false;
});

document.getElementById("optionsBtn").addEventListener("click", () => {
  chrome.runtime.openOptionsPage();
});

checkPage();
