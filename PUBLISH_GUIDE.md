# Step-by-Step Guide: Publishing "BD Govt Job Auto Fill" to the Chrome Web Store

This guide walks you through everything needed to package and publish the extension in `/Users/shahadathossain/Downloads/job/extension/` to the **Chrome Web Store**.

---

## Step 1: Register as a Chrome Web Store Developer
1. Go to the [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole).
2. Sign in with the Google account you want to own the extension.
3. Pay the **one-time \$5 USD registration fee**.
4. Complete your developer profile (contact email, verification, and 2-Step Verification on your Google account).

---

## Step 2: Prepare the Extension for Production
Before zipping `extension/`, check `manifest.json`:

1. **Optional (Recommended for Store Review):** Remove `"file:///*"` from `host_permissions` and `content_scripts[0].matches` in `extension/manifest.json` if you only want users to run it on live `*.teletalk.com.bd` and `*.bpsc.gov.bd` portals. *(Keeping `file:///*` is mainly for local HTML testing and can trigger extra review questions.)*
2. **Verify Icons:** Confirm all three PNG icons exist in `extension/icons/`:
   - `icons/icon16.png` (16×16)
   - `icons/icon48.png` (48×48)
   - `icons/icon128.png` (128×128)
3. **Verify Version:** Each upload to the Chrome Web Store must have a strictly higher `"version"` in `manifest.json` (currently `1.4.0`).

---

## Step 3: Create the `.zip` Package
The `.zip` must contain the **contents** of `extension/` at the root of the archive (so `manifest.json` is at the top level, NOT inside an `extension/` subfolder), and must exclude hidden/dev files like `.DS_Store` or `.git`.

Run this command in Terminal:

```bash
cd /Users/shahadathossain/Downloads/job/extension
zip -r ../bd-govt-job-autofill-v1.4.0.zip . -x "*.DS_Store" -x "README.md"
```

This creates `bd-govt-job-autofill-v1.4.0.zip` in `/Users/shahadathossain/Downloads/job/`.

---

## Step 4: Prepare Store Listing Assets
Have these ready before filling out the dashboard:
- **Store Icon:** `extension/icons/icon128.png` (128×128 PNG).
- **Screenshots (Required — at least 1, up to 5):**
  - Exact size: **1280×800** or **640×400** (PNG or JPEG, no alpha/transparency).
  - Recommended shots:
    1. The extension popup on a Teletalk/BPSC application form.
    2. The Options page showing saved applicant profile & photo/signature setup.
    3. A filled application form (blur any real personal NID/phone details).
- **Small Promo Tile (Optional):** 440×280 PNG/JPEG.

---

## Step 5: Upload & Fill Out Store Listing
1. In the Developer Dashboard, click **New Item**.
2. Upload `bd-govt-job-autofill-v1.4.0.zip`.
3. Fill out the **Store Listing** tab:
   - **Title:** `BD Govt Job Auto Fill`
   - **Summary (max 132 chars):**
     `Auto-fill Bangladesh govt job application forms (Teletalk & BPSC) with your saved profile, photo, and signature in one click.`
   - **Description (copy-paste ready):**
     ```text
     Save time when applying for Bangladesh government jobs on Teletalk and BPSC portals.

     Key Features:
     - One-Click Form Auto-Fill: Automatically fills personal details, identification (NID/Birth Reg/Passport), present & permanent addresses, SSC/HSC/Graduation/Masters education, job experience, and other qualifications.
     - Preview Page Upload: Automatically attaches your saved photo and signature on preview.php.
     - Wide Portal Support: Works on Teletalk portals (DYD, CAG, BPS, etc.) and BPSC Non-Cadre (Form-5A) application pages.
     - Local Profile Storage: Save your profile, photo, and signature once in the Options page.
     - Manual Final Review: Captcha and final submission always stay manual so you can verify everything before submitting.

     Note: This extension is an independent productivity tool and is not affiliated with Teletalk or BPSC.
     ```
   - **Category:** `Productivity` (or `Tools`)
   - **Language:** `English`

---

## Step 6: Fill Out Privacy & Permission Justifications
The Chrome Web Store review team requires clear, specific reasons for every permission. Copy-paste these into the **Privacy** tab:

- **Single Purpose Description:**
  `Helps applicants auto-fill Bangladesh government job application forms (Teletalk and BPSC portals) using their locally saved profile, photo, and signature.`

- **Permission Justifications:**
  - **`storage`:** `Stores the user's applicant profile (name, address, education, experience) locally and via Chrome sync, and stores the user's photo and signature locally in the browser so they do not have to re-enter them on every job application.`
  - **`activeTab`:** `Detects whether the currently active browser tab is a supported Teletalk or BPSC application/preview page and sends the fill command when the user clicks the extension button.`
  - **`scripting`:** `Injects the form-filling script into the active Teletalk or BPSC tab when the user opens the extension popup on an already-loaded page.`
  - **`host_permissions` (`*.teletalk.com.bd`, `*.bpsc.gov.bd`):** `Scoped strictly to Bangladesh government recruitment portals so the extension can read form fields and fill saved applicant data only on those domains.`

- **Data Usage & Privacy Policy:**
  - **Does your extension collect or transmit user data to remote servers?** **No.** All profile data, photos, and signatures stay inside the user's browser (`chrome.storage.sync` and `chrome.storage.local`) and are only entered into the official Teletalk/BPSC form when the user clicks the fill button.
  - **Privacy Policy URL:** Host a simple plain-text or GitHub Pages page (e.g. on GitHub Pages) stating:
    > *"BD Govt Job Auto Fill stores your profile details, photo, and signature exclusively in your browser's local/sync storage (`chrome.storage`). No personal data is ever collected, transmitted, sold, or shared with any third-party server."*

---

## Step 7: Submit for Review
1. On the **Distribution** tab, choose **Public** (or **Unlisted** if you only want people with the direct link to install it).
2. Click **Save Draft**, verify all checkmarks are green, and click **Submit for Review**.
3. Google's review typically takes **1–3 business days**. You will receive an email once it is approved or if any clarification is requested.

---

## Step 8: Publishing Future Updates
Whenever you fix a bug or add support for a new portal:
1. Increment `"version"` in `extension/manifest.json` (e.g., `1.4.0` → `1.4.1`).
2. Re-run the `zip` command from Step 3 with the new version filename.
3. Open your item in the Developer Dashboard → **Package** → **Upload new package** → **Submit for Review**.

