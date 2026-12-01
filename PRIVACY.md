# Privacy Policy — BD Govt Job Auto Fill

**Last Updated:** December 1, 2026

**BD Govt Job Auto Fill** is an open-source Chrome extension designed to help applicants fill Bangladesh government job application forms (Teletalk and BPSC portals) faster.

## 1. Data We Store Locally
All information you enter in the extension's Options page—including your personal details, addresses, educational qualifications, job experience, and uploaded photo/signature—is stored **exclusively inside your own browser**:
- Profile text fields are stored using Chrome's `chrome.storage.sync` API.
- Photo and signature images are stored locally using Chrome's `chrome.storage.local` API.

## 2. No Data Collection or Third-Party Sharing
- We **do not** collect, transmit, sell, rent, or share any personal data.
- The extension **does not** communicate with any external analytics, tracking, or backend server operated by the developer.
- Your saved data is only inserted into the official Teletalk (`*.teletalk.com.bd`) or BPSC (`*.bpsc.gov.bd`) form in your active browser tab when you explicitly click **Fill Application Form** or **Fill Photo & Signature**.

## 3. Permissions Used
- **`storage`**: Saves your applicant profile, photo, and signature in your browser.
- **`activeTab`**: Checks whether the active tab is a supported application or preview page when you open the popup.
- **`scripting`**: Injects the form-filling script into the active supported tab when needed.
- **Host permissions (`*.teletalk.com.bd`, `*.bpsc.gov.bd`)**: Restricts the extension so it only runs on supported Bangladesh government recruitment portals.

## 4. Your Control
You can view, edit, or delete your saved data at any time from the extension's **Options** page, or by uninstalling the extension from Chrome.

## 5. Contact
If you have any questions about this privacy policy, please open an issue on the GitHub repository:
https://github.com/shahadathossain4536/bd-govt-job-autofill

