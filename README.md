# BD Govt Job Auto Fill

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Manifest V3](https://img.shields.io/badge/Chrome-Manifest%20V3-blue.svg)](extension/manifest.json)

An open-source Chrome extension (Manifest V3) to auto-fill Bangladesh government job application forms on **Teletalk** and **BPSC** portals with one click—including personal info, addresses, education, job experience, other qualifications, and `preview.php` photo/signature upload.

---

## Features

- **One-Click Application Fill:** Automatically fills Personal Information, Identification (NID / Birth Registration / Passport), Present & Permanent Addresses, SSC / HSC / Graduation / Masters education, Job Experience, and Other Qualifications (`#otherExpSection`).
- **Supported Portals:**
  - Modern Teletalk portals (DYD, CAG, BPS, etc. — `*.teletalk.com.bd`)
  - BPSC Non-Cadre (Form-5A — `bpsc.teletalk.com.bd/ncad/`, `*.bpsc.gov.bd`)
- **Preview Page Photo & Signature Upload:** Automatically attaches your saved photo and signature on `preview.php` and checks the declaration box.
- **Smart Dynamic Handling:**
  - Waits for AJAX-populated dropdowns (Upazila/P.S., HSC group, Graduation/Masters subject).
  - Handles paste-blocked inputs (e.g., mobile confirmation, address fields) with optional simulated typing.
  - Adapts to portal-specific differences (e.g., `Not Applicable` quota code differences and BPSC radio/split-DOB fields).
- **100% Local & Private:** Your profile, photo, and signature are stored only in your browser (`chrome.storage.sync` / `chrome.storage.local`). Captcha and final submission always stay manual.

---

## Installation (From Source / Developer Mode)

1. Clone or download this repository:
   ```bash
   git clone https://github.com/shahadathossain4536/bd-govt-job-autofill.git
   ```
2. Open Google Chrome and go to `chrome://extensions`.
3. Enable **Developer mode** (toggle in the top-right corner).
4. Click **Load unpacked** and select the `extension/` folder from this repository.
5. Click the extension icon → **Edit My Profile** to save your details, photo, and signature.

---

## Usage

1. Navigate to a supported Teletalk or BPSC application page (after selecting your circular/post).
2. Click the **BD Govt Job Auto Fill** icon in Chrome's toolbar.
3. Click **Fill Application Form** (or **Fill Photo & Signature** when on `preview.php`).
4. Enter the captcha manually, review all fields, and submit.

---

## Project Structure

```text
.
├── extension/               # Chrome Extension (Manifest V3) source
│   ├── manifest.json        # Extension manifest (v1.4.0)
│   ├── content.js           # Form detection & auto-fill engine
│   ├── popup.html/js/css    # Toolbar popup UI
│   ├── options.html/js/css  # Profile, photo & signature settings page
│   ├── default-profile.js   # Default profile schema
│   ├── form-options.js      # Teletalk dropdown option mappings
│   ├── background.js        # MV3 service worker
│   └── icons/               # Extension icons (16, 48, 128 px)
├── PUBLISH_GUIDE.md         # Step-by-step Chrome Web Store publishing guide
├── PRIVACY.md               # Privacy Policy for Chrome Web Store listing
├── LICENSE                  # MIT License
└── README.md                # Project documentation
```

---

## Publishing to Chrome Web Store

See [PUBLISH_GUIDE.md](PUBLISH_GUIDE.md) for step-by-step instructions on packaging, store listing copy, permission justifications, and submitting to the Chrome Web Store.

---

## Privacy

See [PRIVACY.md](PRIVACY.md). No user data is ever sent to any external server.

---

## Contributing

Contributions, bug reports, and pull requests for additional Bangladesh government job portals are welcome!

1. Fork the repository
2. Create a feature branch (`git checkout -b feat/new-portal`)
3. Commit your changes (`git commit -m "Add support for ..."`)
4. Push to your branch and open a Pull Request

---

## License

Licensed under the [MIT License](LICENSE).

> **Disclaimer:** This project is an independent open-source productivity tool and is not affiliated with, endorsed by, or connected to Teletalk Bangladesh Ltd. or the Bangladesh Public Service Commission (BPSC).

