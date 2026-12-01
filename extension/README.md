# BD Govt Job Auto Fill — Chrome Extension

Auto-fills Teletalk government job application forms (DYD and similar `*.teletalk.com.bd` portals).

## Features

- One-click form fill from your saved profile
- Universal support across Teletalk portals (**DYD, BPSC (`bpsc.teletalk.com.bd`), BPSCS, Ministries, and local saved HTML pages**)
- Editable profile in **Options** (personal info, address, education, graduation/masters applicability, job experience, and other qualifications)
- **Other Qualifications / Experiences auto-fill** (e.g. computer operation efficiency, Bangla & English typing speed 20 wpm)
- **Graduation & Masters "If Applicable" support** (properly enables and checks optional education levels on application pages)
- **Typing simulation** for paste-blocked fields (mobile, village address, job description)
- Does **not** fill captcha — you enter that manually

## Install (Developer Mode)

1. Open Chrome → `chrome://extensions`
2. Enable **Developer mode** (top right)
3. Click **Load unpacked**
4. Select the `extension` folder in this project
5. *(Optional for testing local files)*: In `chrome://extensions`, click **Details** on "BD Govt Job Auto Fill" and turn on **"Allow access to file URLs"**.

## Usage

1. Open the Teletalk application page (e.g. `https://dyd.teletalk.com.bd/.../application.php`)
2. Click the extension icon → **Fill Application Form**
3. Or open **Edit My Profile** first to update your details

## Profile data

Default profile is pre-filled from your screenshot. Update:

- Father/Mother names (English & Bengali)
- Job description text
- Any incorrect IDs (district/upazila codes match the HTML `<option value="...">`)

### District / Upazila codes

Use the numeric `value` from the form dropdowns, e.g.:

- Chandpur district = `56`
- Matlab upazila = `473`

## Files

| File | Purpose |
|------|---------|
| `manifest.json` | Extension config |
| `content.js` | Form fill logic on Teletalk pages |
| `default-profile.js` | Default applicant data |
| `popup.html/js` | Quick fill button |
| `options.html/js` | Full profile editor |
