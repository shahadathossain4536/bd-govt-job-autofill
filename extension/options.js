const JOB_FIELDS = [
  "employment_type",
  "designation",
  "organization",
  "office_address",
  "job_start_date",
  "job_end_date",
  "currently_working",
  "job_description"
];

function fillSelectOptions(selectEl, optionKey, selectedValue = "") {
  const opts = FORM_OPTIONS[optionKey] || [];
  const selected = String(selectedValue ?? "");
  selectEl.innerHTML = '<option value="">Select</option>';
  for (const o of opts) {
    const opt = document.createElement("option");
    opt.value = o.v;
    opt.textContent = o.l;
    selectEl.appendChild(opt);
  }
  if (selected && [...selectEl.options].some((o) => o.value === selected)) {
    selectEl.value = selected;
  }
}

function initSelects(root = document) {
  root.querySelectorAll("select[data-options]").forEach((sel) => {
    if (sel.options.length <= 1) {
      fillSelectOptions(sel, sel.dataset.options, sel.value);
    }
  });
}

function syncAllSelects(profile = {}) {
  document.querySelectorAll("select[data-options]").forEach((sel) => {
    fillSelectOptions(sel, sel.dataset.options, profile[sel.name] || "");
  });
}

function fillUpazilaOptions(upazilaSelect, districtCode, selectedValue = "") {
  const opts =
    (FORM_OPTIONS.upazilasByDistrict &&
      FORM_OPTIONS.upazilasByDistrict[String(districtCode)]) ||
    [];
  upazilaSelect.innerHTML = '<option value="">Select</option>';
  for (const o of opts) {
    const opt = document.createElement("option");
    opt.value = o.v;
    opt.textContent = o.l;
    if (String(o.v) === String(selectedValue)) opt.selected = true;
    upazilaSelect.appendChild(opt);
  }
}

function syncAddressSelects(profile = {}) {
  const pairs = [
    ["present_district", "present_upazila"],
    ["permanent_district", "permanent_upazila"]
  ];
  for (const [distName, upaName] of pairs) {
    const distSel = document.querySelector(`select[name="${distName}"]`);
    const upaSel = document.querySelector(`select[name="${upaName}"]`);
    if (!distSel || !upaSel) continue;
    fillSelectOptions(distSel, "districts", profile[distName] || "");
    fillUpazilaOptions(upaSel, profile[distName] || "", profile[upaName] || "");
  }
}

function setupAddressCascades() {
  document.querySelectorAll("select[data-upazila-for]").forEach((upaSel) => {
    const distName = upaSel.dataset.upazilaFor;
    const distSel = document.querySelector(`select[name="${distName}"]`);
    if (!distSel) return;
    distSel.addEventListener("change", () => {
      fillUpazilaOptions(upaSel, distSel.value, "");
    });
  });
}

function toggleOtherField(selectEl) {
  const otherValue = selectEl.dataset.otherValue;
  const otherName = selectEl.dataset.otherInput;
  if (!otherValue || !otherName) return;
  const otherLabel = document.querySelector(`label.other-field[data-other-for="${selectEl.name}"]`);
  const show = String(selectEl.value) === String(otherValue);
  if (otherLabel) {
    otherLabel.classList.toggle("show", show);
  }
}

function setupOtherFields() {
  document.querySelectorAll("select[data-other-input]").forEach((sel) => {
    sel.addEventListener("change", () => toggleOtherField(sel));
    toggleOtherField(sel);
  });
}

function refreshOtherFields() {
  document.querySelectorAll("select[data-other-input]").forEach((sel) => {
    toggleOtherField(sel);
  });
}

const GPA_RESULT_TYPES = ["4", "5"];

function toggleGpaInput(selectEl, clearOnHide = false) {
  const gpaName = selectEl.dataset.gpaInput;
  if (!gpaName) return;
  const gpaWrap = document.querySelector(`.gpa-field[data-gpa-for="${selectEl.name}"]`);
  const gpaInput = document.querySelector(`input[name="${gpaName}"]`);
  if (!gpaInput) return;
  const show = GPA_RESULT_TYPES.includes(String(selectEl.value));
  if (gpaWrap) gpaWrap.classList.toggle("show", show);
  if (show) {
    const max = selectEl.value === "4" ? "4" : "5";
    gpaInput.max = max;
    gpaInput.placeholder = `out of ${max}`;
  } else if (clearOnHide) {
    gpaInput.value = "";
  }
}

function setupGpaFields() {
  document.querySelectorAll("select[data-gpa-input]").forEach((sel) => {
    sel.addEventListener("change", () => toggleGpaInput(sel, true));
  });
}

function refreshGpaFields() {
  document.querySelectorAll("select[data-gpa-input]").forEach((sel) => {
    toggleGpaInput(sel);
  });
}

function toggleYesNoDetail(selectEl, clearOnHide = false) {
  const detailLabel = document.querySelector(
    `label.yesno-detail[data-yesno-for="${selectEl.name}"]`
  );
  const show = String(selectEl.value) === "1";
  if (detailLabel) {
    detailLabel.classList.toggle("show", show);
    const input = detailLabel.querySelector("input");
    if (input && !show && clearOnHide) input.value = "";
  }
}

function setupYesNoFields() {
  document.querySelectorAll("select[data-yesno-input]").forEach((sel) => {
    sel.addEventListener("change", () => toggleYesNoDetail(sel, true));
  });
}

function refreshYesNoFields() {
  document.querySelectorAll("select[data-yesno-input]").forEach((sel) => {
    toggleYesNoDetail(sel, false);
  });
}

function syncStaticSelects(profile = {}) {
  document.querySelectorAll("#profileForm select").forEach((sel) => {
    if (!sel.name || sel.dataset.options) return;
    if (sel.closest("#jobsContainer")) return;
    if (!(sel.name in profile)) return;
    const value = profile[sel.name] ?? "";
    if ([...sel.options].some((o) => o.value === String(value))) {
      sel.value = String(value);
    }
  });
}

function normalizeProfile(profile) {
  const p = { ...profile };
  if (p.job && !p.jobs) {
    p.jobs = [p.job];
    delete p.job;
  }
  if (!p.jobs) p.jobs = [];
  p.same_as_present = !!p.same_as_present;
  p.if_applicable_gra = p.if_applicable_gra !== undefined ? !!p.if_applicable_gra : true;
  p.if_applicable_mas = !!p.if_applicable_mas;
  p.if_applicable_exp = !!p.if_applicable_exp;
  p.auto_fill_other_exp = p.auto_fill_other_exp !== false;
  p.other_exp_computer = p.other_exp_computer || "Yes";
  p.other_exp_typing = p.other_exp_typing || "Yes";
  p.other_exp_default = p.other_exp_default || "Yes";
  p.useTypingSimulation = !!p.useTypingSimulation;
  p.typingDelayMs = Number(p.typingDelayMs) || 5;
  p.jobs = p.jobs.map((job) => ({
    ...job,
    currently_working: !!job.currently_working
  }));
  return p;
}

function setupSectionToggle(checkboxId, fieldsId, onChange) {
  const cb = document.getElementById(checkboxId);
  const fields = document.getElementById(fieldsId);
  if (!cb || !fields) return;
  const update = () => {
    fields.classList.toggle("disabled-section", !cb.checked);
    fields.querySelectorAll("input, textarea, select").forEach((el) => {
      el.disabled = !cb.checked;
    });
    if (onChange) onChange(cb.checked);
  };
  cb.addEventListener("change", update);
  update();
}

function createJobCard(job, index) {
  const tpl = document.getElementById("jobTemplate");
  const node = tpl.content.cloneNode(true);
  const card = node.querySelector(".job-card");
  card.dataset.jobIndex = String(index);
  card.querySelector(".job-title").textContent = `Job #${index + 1}`;

  JOB_FIELDS.forEach((field) => {
    const el = card.querySelector(`[data-field="${field}"]`);
    if (!el) return;
    if (el.tagName === "SELECT") {
      fillSelectOptions(el, el.dataset.options, job[field]);
    } else if (el.type === "checkbox") {
      el.checked = !!job[field];
    } else {
      el.value = job[field] ?? "";
    }
  });

  card.querySelector(".btn-remove-job").addEventListener("click", () => {
    card.remove();
    renumberJobs();
    validateJobDates();
  });

  card.querySelectorAll(".btn-move-job").forEach((btn) => {
    btn.addEventListener("click", () => moveJobCard(card, btn.dataset.dir));
  });

  const startInput = card.querySelector('[data-field="job_start_date"]');
  if (startInput) {
    startInput.addEventListener("change", validateJobDates);
  }

  return card;
}

function moveJobCard(card, dir) {
  const container = document.getElementById("jobsContainer");
  if (dir === "up" && card.previousElementSibling) {
    container.insertBefore(card, card.previousElementSibling);
  } else if (dir === "down" && card.nextElementSibling) {
    container.insertBefore(card.nextElementSibling, card);
  }
  renumberJobs();
}

function renumberJobs() {
  const cards = document.querySelectorAll("#jobsContainer .job-card");
  cards.forEach((card, i) => {
    card.dataset.jobIndex = String(i);
    card.querySelector(".job-title").textContent = `Job #${i + 1}`;
    const up = card.querySelector('.btn-move-job[data-dir="up"]');
    const down = card.querySelector('.btn-move-job[data-dir="down"]');
    if (up) up.disabled = i === 0;
    if (down) down.disabled = i === cards.length - 1;
  });
}

function validateJobDates() {
  const graYear = Number(
    document.querySelector('select[name="gra_year"]')?.value || 0
  );
  let warn = document.getElementById("jobDateWarn");
  if (!warn) {
    warn = document.createElement("div");
    warn.id = "jobDateWarn";
    warn.className = "job-date-warn";
    const container = document.getElementById("jobsContainer");
    container.parentNode.insertBefore(warn, container.nextSibling);
  }

  if (!graYear) {
    warn.classList.remove("show");
    warn.textContent = "";
    return;
  }

  const bad = [];
  document.querySelectorAll("#jobsContainer .job-card").forEach((card, i) => {
    const start = card.querySelector('[data-field="job_start_date"]')?.value;
    if (!start) return;
    const startYear = Number(start.slice(0, 4));
    if (startYear < graYear) {
      bad.push(`Job #${i + 1} start (${startYear})`);
    }
  });

  if (bad.length) {
    warn.textContent = `${bad.join(", ")} is before Graduation year ${graYear}. Teletalk will reject this.`;
    warn.classList.add("show");
  } else {
    warn.classList.remove("show");
    warn.textContent = "";
  }
}

function renderJobs(jobs) {
  const container = document.getElementById("jobsContainer");
  container.innerHTML = "";
  jobs.forEach((job, i) => {
    container.appendChild(createJobCard(job, i));
  });
  renumberJobs();
  validateJobDates();
}

function readJobs() {
  const jobs = [];
  document.querySelectorAll("#jobsContainer .job-card").forEach((card) => {
    const job = {};
    JOB_FIELDS.forEach((field) => {
      const el = card.querySelector(`[data-field="${field}"]`);
      if (!el) return;
      job[field] = el.type === "checkbox" ? el.checked : el.value;
    });
    jobs.push(job);
  });
  return jobs;
}

function readForm() {
  const form = document.getElementById("profileForm");
  const profile = { jobs: readJobs() };
  for (const el of form.elements) {
    if (!el.name || el.name.startsWith("job.")) continue;
    if (el.closest("#jobsContainer")) continue;
    if (el.type === "checkbox") {
      profile[el.name] = el.checked;
    } else if (el.name) {
      profile[el.name] = el.value;
    }
  }
  return normalizeProfile(profile);
}

function writeForm(profile) {
  const p = normalizeProfile(profile);
  const form = document.getElementById("profileForm");

  for (const el of form.elements) {
    if (!el.name || el.closest("#jobsContainer")) continue;
    if (el.tagName === "SELECT") continue;
    if (el.name.endsWith("_district") || el.name.endsWith("_upazila")) continue;
    if (!(el.name in p)) continue;
    if (el.type === "checkbox") {
      el.checked = !!p[el.name];
    } else {
      el.value = p[el.name] ?? "";
    }
  }

  syncAllSelects(p);
  syncStaticSelects(p);
  syncAddressSelects(p);
  renderJobs(p.jobs);

  ["ssc_result", "hsc_result", "gra_result", "mas_result", "nid_no", "breg_no", "passport_no", "quota_details"].forEach(
    (name) => {
      const input = form.elements[name];
      if (input && name in p) input.value = p[name] ?? "";
    }
  );

  refreshOtherFields();
  refreshGpaFields();
  refreshYesNoFields();
  document.getElementById("sameAsPresentCheck")?.dispatchEvent(new Event("change"));
  document.getElementById("graApplicableCheck")?.dispatchEvent(new Event("change"));
  document.getElementById("masApplicableCheck")?.dispatchEvent(new Event("change"));
  document.getElementById("expApplicableCheck")?.dispatchEvent(new Event("change"));
  document.getElementById("otherExpApplicableCheck")?.dispatchEvent(new Event("change"));
  validateJobDates();
}

async function loadProfile() {
  const stored = await chrome.storage.sync.get("profile");
  writeForm(stored.profile || DEFAULT_PROFILE);
}

async function saveProfile() {
  const profile = readForm();
  await chrome.storage.sync.set({ profile });
  const status = document.getElementById("saveStatus");
  status.textContent = "Saved!";
  setTimeout(() => {
    status.textContent = "";
  }, 2500);
}

document.getElementById("saveBtn").addEventListener("click", saveProfile);
document.getElementById("resetBtn").addEventListener("click", async () => {
  if (confirm("Reset all fields to default sample data?")) {
    writeForm(DEFAULT_PROFILE);
    await saveProfile();
  }
});

document.getElementById("addJobBtn").addEventListener("click", () => {
  const container = document.getElementById("jobsContainer");
  const index = container.querySelectorAll(".job-card").length;
  container.appendChild(
    createJobCard(
      {
        employment_type: "",
        designation: "",
        organization: "",
        office_address: "",
        job_start_date: "",
        job_end_date: "",
        currently_working: false,
        job_description: ""
      },
      index
    )
  );
  renumberJobs();
  validateJobDates();
});

setupSectionToggle("sameAsPresentCheck", "permanentFields");
setupSectionToggle("graApplicableCheck", "graduationFields", () => {
  refreshGpaFields();
  refreshOtherFields();
  validateJobDates();
});
setupSectionToggle("masApplicableCheck", "mastersFields", () => {
  refreshGpaFields();
  refreshOtherFields();
});
setupSectionToggle("expApplicableCheck", "jobsContainer");
setupSectionToggle("otherExpApplicableCheck", "otherExpFields");

document
  .querySelector('select[name="gra_year"]')
  ?.addEventListener("change", validateJobDates);

setupAddressCascades();
setupOtherFields();
setupGpaFields();
setupYesNoFields();
setupMediaFields();
loadProfile();
loadMedia();

const MEDIA_RULES = {
  photo: {
    label: "Photo",
    minBytes: 4 * 1024,
    maxBytes: 100 * 1024,
    width: 300,
    height: 300
  },
  signature: {
    label: "Signature",
    minBytes: 3 * 1024,
    maxBytes: 60 * 1024,
    width: 300,
    height: 80
  }
};

function setMediaStatus(message, isError = false) {
  const el = document.getElementById("mediaStatus");
  if (!el) return;
  el.textContent = message || "";
  el.classList.toggle("error", !!isError);
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
}

function loadImageMeta(dataUrl) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () =>
      resolve({ width: img.naturalWidth, height: img.naturalHeight });
    img.onerror = () => reject(new Error("Invalid image file"));
    img.src = dataUrl;
  });
}

function formatBytes(n) {
  if (n < 1024) return `${n} B`;
  return `${(n / 1024).toFixed(1)} KB`;
}

function renderMediaPreview(kind, media) {
  const img = document.getElementById(`${kind}Preview`);
  const meta = document.getElementById(`${kind}Meta`);
  if (!img || !meta) return;
  if (!media?.dataUrl) {
    img.removeAttribute("src");
    meta.textContent = `No ${kind} saved`;
    return;
  }
  img.src = media.dataUrl;
  meta.textContent = `${media.name || kind} · ${media.width}×${media.height} · ${formatBytes(media.size || 0)}`;
}

async function validateAndStoreMedia(kind, file) {
  const rules = MEDIA_RULES[kind];
  if (!file) return;
  const isJpg =
    /jpe?g$/i.test(file.name) ||
    file.type === "image/jpeg" ||
    file.type === "image/jpg";
  if (!isJpg) {
    setMediaStatus(`${rules.label} must be JPG format.`, true);
    return;
  }
  if (file.size < rules.minBytes || file.size > rules.maxBytes) {
    setMediaStatus(
      `${rules.label} size must be ${formatBytes(rules.minBytes)}–${formatBytes(rules.maxBytes)} (got ${formatBytes(file.size)}).`,
      true
    );
    return;
  }

  const dataUrl = await readFileAsDataUrl(file);
  const dims = await loadImageMeta(dataUrl);
  if (dims.width !== rules.width || dims.height !== rules.height) {
    setMediaStatus(
      `${rules.label} must be ${rules.width}×${rules.height}px (got ${dims.width}×${dims.height}).`,
      true
    );
    return;
  }

  const media = {
    dataUrl,
    name: file.name,
    size: file.size,
    width: dims.width,
    height: dims.height,
    type: "image/jpeg"
  };
  const stored = await chrome.storage.local.get("media");
  const next = { ...(stored.media || {}), [kind]: media };
  await chrome.storage.local.set({ media: next });
  renderMediaPreview(kind, media);
  setMediaStatus(`${rules.label} saved.`);
}

async function clearMedia(kind) {
  const stored = await chrome.storage.local.get("media");
  const next = { ...(stored.media || {}) };
  delete next[kind];
  await chrome.storage.local.set({ media: next });
  renderMediaPreview(kind, null);
  const input = document.getElementById(`${kind}File`);
  if (input) input.value = "";
  setMediaStatus(`${MEDIA_RULES[kind].label} cleared.`);
}

async function loadMedia() {
  const stored = await chrome.storage.local.get("media");
  const media = stored.media || {};
  renderMediaPreview("photo", media.photo);
  renderMediaPreview("signature", media.signature);
}

function setupMediaFields() {
  const photoInput = document.getElementById("photoFile");
  const signatureInput = document.getElementById("signatureFile");
  if (photoInput) {
    photoInput.addEventListener("change", async () => {
      try {
        await validateAndStoreMedia("photo", photoInput.files?.[0]);
      } catch (err) {
        setMediaStatus(err.message || "Photo upload failed", true);
      }
      photoInput.value = "";
    });
  }
  if (signatureInput) {
    signatureInput.addEventListener("change", async () => {
      try {
        await validateAndStoreMedia("signature", signatureInput.files?.[0]);
      } catch (err) {
        setMediaStatus(err.message || "Signature upload failed", true);
      }
      signatureInput.value = "";
    });
  }
  document
    .getElementById("clearPhotoBtn")
    ?.addEventListener("click", () => clearMedia("photo"));
  document
    .getElementById("clearSignatureBtn")
    ?.addEventListener("click", () => clearMedia("signature"));
}
