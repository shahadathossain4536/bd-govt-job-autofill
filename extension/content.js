/* global DEFAULT_PROFILE, FORM_OPTIONS */

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const FIELD_ALIASES = {
  // Personal Info
  name: ["name", "applicant_name", "applicantName", "applicant_name_eng", "name_eng", "txt_name", "full_name"],
  name_bn: ["name_bn", "applicant_name_bn", "applicantNameBn", "name_bangla", "applicant_name_bangla", "txt_name_bn", "bn_name"],
  father: ["father", "father_name", "fathers_name", "fatherName", "father_name_eng", "txt_father", "fathername", "fathersname"],
  father_bn: ["father_bn", "father_name_bn", "fathers_name_bn", "fatherNameBn", "father_bangla", "bn_father"],
  mother: ["mother", "mother_name", "mothers_name", "motherName", "mother_name_eng", "txt_mother", "mothername", "mothersname"],
  mother_bn: ["mother_bn", "mother_name_bn", "mothers_name_bn", "motherNameBn", "mother_bangla", "bn_mother"],
  dob: ["dob", "date_of_birth", "birth_date", "dob_date"],
  nationality: ["nationality", "national", "nationality_id"],
  religion: ["religion", "religion_id"],
  gender: ["gender", "sex"],
  marital_status: ["marital_status", "marital", "m_status", "marital_status_id", "mstatus"],
  spouse_name: ["spouse_name", "spouse", "husband_name", "wife_name", "s_name"],
  mobile: ["mobile", "mobile_no", "contact_mobile", "phone", "phone_no", "mobile_number", "mobileno"],
  confirm_mobile: ["confirm_mobile", "conf_mobile", "re_mobile", "confirm_mobile_no", "confirm_phone", "confirmmobile"],
  email: ["email", "email_address", "e_mail"],
  quota: ["quota", "ff_status", "quota_type", "quota_code", "quota_id", "ffq"],
  quota_details: ["quota_details", "ff_details", "quota_desc"],
  dep_status: ["dep_status", "departmental_status", "dept_status", "department_status"],

  // Identification
  nid: ["nid", "nid_option", "has_nid", "national_id"],
  nid_no: ["nid_no", "nid_number", "national_id_no", "nid_num"],
  breg: ["breg", "birth_reg", "has_breg", "birth_registration"],
  breg_no: ["breg_no", "birth_reg_no", "breg_number", "birth_registration_no"],
  passport: ["passport", "has_passport"],
  passport_no: ["passport_no", "passport_number"],

  // Present Address
  present_careof: ["present_careof", "care_of", "present_care", "p_careof", "pre_careof", "present_co", "careof"],
  present_village: ["present_village", "village", "present_vill", "p_village", "pre_village", "present_road", "present_address", "address"],
  present_district: ["present_district", "district", "present_dist", "p_district", "pre_district", "dist", "menu_one"],
  present_upazila: ["present_upazila", "upazila", "thana", "present_thana", "p_upazila", "pre_upazila", "ps", "menu_one_list"],
  present_post: ["present_post", "post", "post_office", "present_po", "p_post", "pre_post"],
  present_postcode: ["present_postcode", "present_pcode", "p_postcode", "pre_postcode", "postcode", "present_code"],
  same_as_present: ["same_as_present", "sameas", "same_as", "sameAsPresent", "chk_same", "copy"],

  // Permanent Address
  permanent_careof: ["permanent_careof", "per_careof", "per_care", "perm_careof", "permanent_co", "permanent_care"],
  permanent_village: ["permanent_village", "per_village", "perm_village", "per_vill", "permanent_road", "permanent_address", "permanent_vill"],
  permanent_district: ["permanent_district", "per_district", "perm_district", "per_dist", "menu_two"],
  permanent_upazila: ["permanent_upazila", "per_upazila", "perm_upazila", "per_thana", "permanent_thana", "menu_two_list"],
  permanent_post: ["permanent_post", "per_post", "perm_post", "per_po", "permanent_po"],
  permanent_postcode: ["permanent_postcode", "permanent_pcode", "per_postcode", "perm_postcode", "per_code", "permanent_code"],

  // SSC
  ssc_exam: ["ssc_exam", "ssc_examination", "ssc_degree", "ssc_name", "exam1"],
  ssc_roll: ["ssc_roll", "ssc_roll_no", "ssc_rollno", "roll1"],
  ssc_reg: ["ssc_reg", "ssc_reg_no", "ssc_regno", "reg1"],
  ssc_group: ["ssc_group", "ssc_group_subject", "ssc_sub", "subject1"],
  ssc_group_other: ["ssc_group_other", "ssc_sub_other", "other_subject1"],
  ssc_board: ["ssc_board", "ssc_education_board", "institute1"],
  ssc_board_other: ["ssc_board_other", "other_institute1"],
  ssc_result_type: ["ssc_result_type", "ssc_gpa_type", "ssc_grade_type", "result1"],
  ssc_result: ["ssc_result", "ssc_gpa", "ssc_grade", "ssc_point", "result_gpa1"],
  ssc_year: ["ssc_year", "ssc_passing_year", "ssc_pass_year", "year1"],

  // HSC
  hsc_exam: ["hsc_exam", "hsc_examination", "hsc_degree", "hsc_name", "exam2"],
  hsc_roll: ["hsc_roll", "hsc_roll_no", "hsc_rollno", "roll2"],
  hsc_reg: ["hsc_reg", "hsc_reg_no", "hsc_regno", "reg2"],
  hsc_group: ["hsc_group", "hsc_group_subject", "hsc_sub", "subject2"],
  hsc_group_other: ["hsc_group_other", "hsc_sub_other", "other_subject2"],
  hsc_board: ["hsc_board", "hsc_education_board", "institute2"],
  hsc_board_other: ["hsc_board_other", "other_institute2"],
  hsc_result_type: ["hsc_result_type", "hsc_gpa_type", "hsc_grade_type", "result2"],
  hsc_result: ["hsc_result", "hsc_gpa", "hsc_grade", "hsc_point", "result_gpa2"],
  hsc_year: ["hsc_year", "hsc_passing_year", "hsc_pass_year", "year2"],

  // Graduation
  if_applicable_gra: ["if_applicable_gra", "gra_applicable", "if_gra_applicable", "chk_gra"],
  gra_exam: ["gra_exam", "grad_exam", "graduation_exam", "degree_exam", "exam3"],
  gra_institute: ["gra_institute", "grad_institute", "gra_university", "graduation_institute", "institute3"],
  gra_institute_other: ["gra_institute_other", "grad_institute_other", "gra_university_other", "other_institute3"],
  gra_year: ["gra_year", "grad_year", "gra_passing_year", "graduation_year", "year3"],
  gra_subject: ["gra_subject", "grad_subject", "gra_dept", "graduation_subject", "subject3"],
  gra_subject_other: ["gra_subject_other", "grad_subject_other", "other_subject3"],
  gra_result_type: ["gra_result_type", "grad_result_type", "gra_gpa_type", "result3"],
  gra_result: ["gra_result", "grad_result", "gra_cgpa", "gra_gpa", "gra_grade", "result_gpa3"],
  gra_duration: ["gra_duration", "grad_duration", "gra_course_duration", "duration3"],

  // Masters
  if_applicable_mas: ["if_applicable_mas", "mas_applicable", "if_mas_applicable", "chk_mas", "masters"],
  mas_exam: ["mas_exam", "master_exam", "masters_exam", "exam4"],
  mas_institute: ["mas_institute", "master_institute", "mas_university", "masters_institute", "institute4"],
  mas_institute_other: ["mas_institute_other", "master_institute_other", "other_institute4"],
  mas_year: ["mas_year", "master_year", "mas_passing_year", "year4"],
  mas_subject: ["mas_subject", "master_subject", "mas_dept", "subject4"],
  mas_subject_other: ["mas_subject_other", "master_subject_other", "other_subject4"],
  mas_result_type: ["mas_result_type", "master_result_type", "result4"],
  mas_result: ["mas_result", "master_result", "mas_cgpa", "mas_gpa", "result_gpa4"],
  mas_duration: ["mas_duration", "master_duration", "mas_course_duration", "duration4"],

  // Experience
  if_applicable_exp: ["if_applicable_exp", "exp_applicable", "if_exp_applicable", "chk_exp", "job_no"]
};

function isBpscForm() {
  return (
    !!document.querySelector('input[name="fathername"], select[name="exam1"], select[name="b_day"], input[name="mobileno"], input[name="info_yes"]') ||
    document.title.includes("Bangladesh Public Service Commission") ||
    /BPSC Form/i.test(document.body?.innerText || "")
  );
}

function findField(key, root = document) {
  if (!key) return null;
  if (typeof key !== "string") return key;

  // 1. Exact ID
  const byId = document.getElementById(key);
  if (byId) return byId;

  // 2. Exact Name
  const byName = root.querySelector(`[name="${key}"]`);
  if (byName) return byName;

  // 3. Known Aliases
  const aliases = FIELD_ALIASES[key] || [];
  for (const alias of aliases) {
    const el = document.getElementById(alias) || root.querySelector(`[name="${alias}"]`);
    if (el) return el;
  }

  // 4. Case-insensitive Name or ID match
  const byQuery = root.querySelector(`[id="${key}" i], [name="${key}" i]`);
  if (byQuery) return byQuery;

  for (const alias of aliases) {
    const el = root.querySelector(`[id="${alias}" i], [name="${alias}" i]`);
    if (el) return el;
  }

  return null;
}

function getEl(id) {
  return findField(id);
}

function findApplicationForm() {
  const byKnownId =
    document.getElementById("applicationForm") ||
    document.getElementById("app_form") ||
    document.getElementById("appForm") ||
    document.getElementById("form1") ||
    document.getElementById("form5a") ||
    document.getElementById("bpsc_form") ||
    document.getElementById("bcs_form");
  if (byKnownId) return byKnownId;

  const byKnownName = document.querySelector(
    'form[name="applicationForm"], form[name="app_form"], form[name="form1"], form[name="form5a"], form[name="bpsc_form"], form[name="bcs_form"], form[action*="application"], form[action*="app_"]'
  );
  if (byKnownName) return byKnownName;

  for (const form of document.forms) {
    if (form.querySelector('input:not([type="hidden"])[name*="name" i], input:not([type="hidden"])[name*="father" i], input:not([type="hidden"])[name*="roll" i], select[name*="exam" i], select[name="b_day"]')) {
      return form;
    }
  }

  if (document.querySelector('input:not([type="hidden"])[name*="name" i], input:not([type="hidden"])[name*="father" i], input:not([type="hidden"])[name*="fathername" i]')) {
    return document.body;
  }

  return null;
}

function hasApplicationForm() {
  return !!findApplicationForm() && hasApplicantFields();
}

function hasApplicantFields() {
  return !!document.querySelector(
    'input:not([type="hidden"])[name*="name" i], input:not([type="hidden"])[id*="name" i], input:not([type="hidden"])[name*="father" i], input:not([type="hidden"])[name*="fathername" i], input:not([type="hidden"])[name*="mothername" i], input:not([type="hidden"])[name*="roll" i], select[name*="exam" i], select[name="b_day"], input:not([type="hidden"])[name*="mobile" i], input:not([type="hidden"])[name*="mobileno" i]'
  );
}

function dispatch(el, type) {
  el.dispatchEvent(new Event(type, { bubbles: true }));
}

/** Set value bypassing paste blocks; optionally simulate per-character typing */
async function fillField(el, value, opts = {}) {
  if (!el || value == null || value === "") return;
  const str = String(value);
  const { typing = false, delay = 5 } = opts;

  try {
    el.focus();
  } catch (e) {}

  if (typing && str.length > 0) {
    if (el.tagName === "SELECT") {
      el.value = str;
      dispatch(el, "change");
      dispatch(el, "input");
      if (typeof el.onchange === "function") {
        try { el.onchange(); } catch (e) {}
      }
      return;
    }

    const proto =
      el.tagName === "TEXTAREA"
        ? window.HTMLTextAreaElement.prototype
        : window.HTMLInputElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(proto, "value")?.set;

    el.value = "";
    dispatch(el, "input");

    for (const ch of str) {
      if (setter) {
        setter.call(el, el.value + ch);
      } else {
        el.value += ch;
      }
      el.dispatchEvent(
        new KeyboardEvent("keydown", { key: ch, bubbles: true, cancelable: true })
      );
      el.dispatchEvent(
        new InputEvent("input", {
          bubbles: true,
          inputType: "insertText",
          data: ch
        })
      );
      el.dispatchEvent(
        new KeyboardEvent("keyup", { key: ch, bubbles: true })
      );
      if (delay > 0) await sleep(delay);
    }
    dispatch(el, "change");
    if (typeof el.onchange === "function") {
      try { el.onchange(); } catch (e) {}
    }
    return;
  }

  if (el.tagName === "SELECT") {
    el.value = str;
    dispatch(el, "change");
    if (typeof el.onchange === "function") {
      try { el.onchange(); } catch (e) {}
    }
    return;
  }

  const proto =
    el.tagName === "TEXTAREA"
      ? window.HTMLTextAreaElement.prototype
      : window.HTMLInputElement.prototype;
  const setter = Object.getOwnPropertyDescriptor(proto, "value")?.set;
  if (setter) setter.call(el, str);
  else el.value = str;

  dispatch(el, "input");
  dispatch(el, "change");
  if (typeof el.onchange === "function") {
    try { el.onchange(); } catch (e) {}
  }
}

function fillRadio(nameOrEl, targetValue) {
  const name = typeof nameOrEl === "string" ? nameOrEl : (nameOrEl?.name || nameOrEl?.id);
  if (!name) return false;
  const radios = Array.from(document.querySelectorAll(`input[type="radio"][name="${name}"]`));
  if (!radios.length) return false;

  const target = String(targetValue).trim().toLowerCase();
  let matched = radios.find((r) => r.value.trim().toLowerCase() === target);

  if (!matched) {
    if (target === "yes" || target === "1" || target === "true") {
      matched = radios.find((r) => r.value === "1" || r.value.toLowerCase() === "yes" || r.id?.endsWith("01") || r.id?.endsWith("1"));
    } else if (target === "no" || target === "0" || target === "false" || target === "2") {
      matched = radios.find((r) => r.value === "2" || r.value === "0" || r.value.toLowerCase() === "no" || r.id?.endsWith("02") || r.id?.endsWith("2"));
    } else if (target === "married") {
      matched = radios.find((r) => r.value === "1" || r.id?.includes("01"));
    } else if (target === "single") {
      matched = radios.find((r) => r.value === "2" || r.id?.includes("02"));
    }
  }

  if (matched) {
    matched.click();
    matched.checked = true;
    dispatch(matched, "input");
    dispatch(matched, "change");
    return true;
  }
  return false;
}

async function fillSelect(keyOrEl, value, profile) {
  const el = typeof keyOrEl === "string" ? findField(keyOrEl) : keyOrEl;
  if (!el) return;

  // If the target element is a radio button or group, delegate to fillRadio
  if (el.type === "radio" || document.querySelector(`input[type="radio"][name="${el.name}"]`)) {
    fillRadio(el.name, value);
    return;
  }

  if (el.tagName !== "SELECT" || value == null || value === "") return;

  const targetStr = String(value).trim().toLowerCase();
  const options = Array.from(el.options);

  // Special case: Teletalk quota "Not Applicable" code varies (8 on DYD/CAG, 9 on BPS)
  if ((el.name === "quota" || el.id === "quota") && targetStr === "8") {
    const opt8 = options.find((o) => o.value === "8");
    if (opt8 && !/not\s*applicable/i.test(opt8.textContent)) {
      const notApp = options.find((o) => /not\s*applicable/i.test(o.textContent));
      if (notApp) {
        await fillField(el, notApp.value, { typing: false, delay: profile.typingDelayMs });
        return;
      }
    }
  }

  // Special case: BPSC quota (name="ffq")
  if ((el.name === "ffq" || el.id === "ffq")) {
    if (targetStr === "8" || targetStr.includes("non") || targetStr.includes("general") || targetStr.includes("applicable")) {
      const nonFf = options.find((o) => o.value === "4" || /non freedom fighter/i.test(o.textContent));
      if (nonFf) {
        await fillField(el, nonFf.value, { typing: false, delay: profile.typingDelayMs });
        return;
      }
    } else if (targetStr === "2" || targetStr.includes("freedom")) {
      const ff = options.find((o) => o.value === "2" || /freedom fighter/i.test(o.textContent));
      if (ff) {
        await fillField(el, ff.value, { typing: false, delay: profile.typingDelayMs });
        return;
      }
    }
  }

  // 1. Direct value exact match
  let matched = options.find((o) => o.value === String(value));

  // 2. Case-insensitive value match
  if (!matched) {
    matched = options.find((o) => o.value.trim().toLowerCase() === targetStr);
  }

  // 3. Exact text match
  if (!matched) {
    matched = options.find((o) => o.textContent.trim().toLowerCase() === targetStr);
  }

  // 4. Label lookup from FORM_OPTIONS if value was an ID code
  if (!matched && typeof FORM_OPTIONS !== "undefined") {
    const fieldKey = typeof keyOrEl === "string" ? keyOrEl : el.name || el.id;
    const specificList = FORM_OPTIONS[fieldKey];
    if (Array.isArray(specificList)) {
      const foundItem = specificList.find((item) => String(item.v) === String(value));
      if (foundItem) {
        const itemLabel = foundItem.l.trim().toLowerCase();
        matched = options.find(
          (o) =>
            o.textContent.trim().toLowerCase() === itemLabel ||
            o.value.trim().toLowerCase() === itemLabel ||
            o.textContent.trim().toLowerCase().includes(itemLabel)
        );
      }
    }

    if (!matched) {
      for (const optList of Object.values(FORM_OPTIONS)) {
        if (Array.isArray(optList)) {
          const foundItem = optList.find((item) => String(item.v) === String(value));
          if (foundItem) {
            const itemLabel = foundItem.l.trim().toLowerCase();
            matched = options.find(
              (o) =>
                o.textContent.trim().toLowerCase() === itemLabel ||
                o.value.trim().toLowerCase() === itemLabel ||
                o.textContent.trim().toLowerCase().includes(itemLabel)
            );
            if (matched) break;
          }
        }
      }
    }
  }

  // 5. Partial text match
  if (!matched && targetStr.length > 2) {
    matched = options.find((o) => o.textContent.trim().toLowerCase().includes(targetStr));
  }

  if (matched) {
    await fillField(el, matched.value, {
      typing: false,
      delay: profile.typingDelayMs
    });
  }
}

async function fillInput(keyOrEl, value, profile, forceTyping = false) {
  const el = typeof keyOrEl === "string" ? findField(keyOrEl) : keyOrEl;
  if (!el || value == null || value === "") return;
  const pasteBlocked =
    el.getAttribute("onpaste") === "return false" ||
    el.hasAttribute("onpaste");
  const isMobile =
    (el.name && /mobile/i.test(el.name)) || (el.id && /mobile/i.test(el.id));
  await fillField(el, value, {
    typing: profile.useTypingSimulation && (forceTyping || pasteBlocked || isMobile),
    delay: profile.typingDelayMs
  });
}

async function fillDateOfBirth(profile) {
  const dobVal = profile.dob;
  if (!dobVal) return;

  const singleDob = findField("dob");
  if (singleDob && singleDob.tagName === "INPUT" && singleDob.type !== "hidden") {
    await fillInput(singleDob, dobVal, profile);
  }

  // Also check if there are split day, month, year fields (BPSC Form 5A: b_day, b_month, b_year)
  const dayEl =
    findField("b_day") ||
    document.querySelector('select[name="b_day"], select[name*="day" i], select[id*="day" i], input[name*="dob_day" i]');
  const monthEl =
    findField("b_month") ||
    document.querySelector('select[name="b_month"], select[name*="month" i], select[id*="month" i], input[name*="dob_month" i]');
  const yearEl =
    findField("b_year") ||
    document.querySelector('select[name="b_year"], select[id="b_year"], select[id*="dob_year" i], input[name*="dob_year" i]') ||
    document.querySelector('select[name*="year" i]:not([name*="ssc"]):not([name*="hsc"]):not([name*="gra"]):not([name*="mas"]):not([name*="year1"]):not([name*="year2"]):not([name*="year3"]):not([name*="year4"]):not([name*="t_year"]):not([name*="f_year"])');

  if (dayEl || monthEl || yearEl) {
    const parts = dobVal.split("-");
    if (parts.length === 3) {
      const [year, month, day] = parts;
      const monthIndex = parseInt(month, 10);
      const dayNum = parseInt(day, 10);
      const twoDigitDay = dayNum < 10 ? `0${dayNum}` : String(dayNum);
      const twoDigitMonth = monthIndex < 10 ? `0${monthIndex}` : String(monthIndex);

      if (dayEl) {
        if (dayEl.tagName === "SELECT") {
          await fillSelect(dayEl, twoDigitDay, profile);
          if (!dayEl.value || dayEl.value === "0") await fillSelect(dayEl, String(dayNum), profile);
        } else {
          await fillInput(dayEl, twoDigitDay, profile);
        }
      }

      if (monthEl) {
        if (monthEl.tagName === "SELECT") {
          await fillSelect(monthEl, twoDigitMonth, profile);
          if (!monthEl.value || monthEl.value === "0") await fillSelect(monthEl, String(monthIndex), profile);
        } else {
          await fillInput(monthEl, twoDigitMonth, profile);
        }
      }

      if (yearEl) {
        if (yearEl.tagName === "SELECT") {
          await fillSelect(yearEl, year, profile);
        } else {
          await fillInput(yearEl, year, profile);
        }
      }
    }
  }
}

async function waitForSelectOption(selectKey, optionValue, timeout = 5000) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    const el = findField(selectKey);
    if (el && el.tagName === "SELECT") {
      const has = Array.from(el.options).some(
        (o) => o.value === String(optionValue) || o.textContent.trim().toLowerCase() === String(optionValue).trim().toLowerCase()
      );
      if (has) return el;
    }
    await sleep(100);
  }
  return findField(selectKey);
}

async function fillYesNoSelect(key, value, numberFieldKey, numberValue, profile) {
  const sel = findField(key);
  if (!sel) return;

  const isYes = String(value) === "1" || String(value).toLowerCase() === "yes" || value === true;

  if (sel.tagName === "SELECT") {
    await fillSelect(sel, isYes ? "Yes" : "No", profile);
    if (!sel.value) await fillSelect(sel, value, profile);
  } else if (sel.type === "radio" || document.querySelector(`input[type="radio"][name="${sel.name}"]`)) {
    fillRadio(sel.name, isYes ? "1" : "2");
  }

  await sleep(150);
  if (isYes && numberValue) {
    const numEl = findField(numberFieldKey);
    if (numEl) {
      numEl.style.display = "";
      await fillInput(numEl, numberValue, profile, true);
    }
  }
}

async function fillPresentAddress(profile) {
  await fillInput("present_careof", profile.present_careof, profile);
  await fillInput("present_village", profile.present_village, profile, true);
  await fillSelect("present_district", profile.present_district, profile);
  await sleep(400);
  await waitForSelectOption("present_upazila", profile.present_upazila);
  await fillSelect("present_upazila", profile.present_upazila, profile);
  await fillInput("present_post", profile.present_post, profile);
  await fillInput("present_postcode", profile.present_postcode, profile);
}

function setSameAsPresent(checked) {
  const cb = getEl("same_as_present");
  if (!cb) return;
  ensureSiteCheckbox(cb, checked);
}

function enablePermanentFields() {
  [
    "permanent_careof",
    "permanent_village",
    "permanent_district",
    "permanent_upazila",
    "permanent_post",
    "permanent_postcode"
  ].forEach((id) => {
    const el = getEl(id);
    if (el) el.disabled = false;
  });
}

async function fillPermanentAddress(profile) {
  if (profile.same_as_present) {
    setSameAsPresent(true);
    return;
  }

  setSameAsPresent(false);
  await sleep(150);
  enablePermanentFields();

  await fillInput("permanent_careof", profile.permanent_careof, profile);
  await fillInput("permanent_village", profile.permanent_village, profile, true);
  await fillSelect("permanent_district", profile.permanent_district, profile);
  await sleep(400);
  await waitForSelectOption("permanent_upazila", profile.permanent_upazila);
  await fillSelect("permanent_upazila", profile.permanent_upazila, profile);
  await fillInput("permanent_post", profile.permanent_post, profile);
  await fillInput("permanent_postcode", profile.permanent_postcode, profile);
}

async function fillSelectWithOther(selectId, value, otherInputId, otherValue, otherText, profile) {
  await fillSelect(selectId, value, profile);
  await sleep(150);
  if (String(value) === String(otherValue) && otherText) {
    const otherEl = getEl(otherInputId);
    if (otherEl) {
      otherEl.style.display = "";
      await fillInput(otherInputId, otherText, profile);
    }
  }
}

async function fillResultWithGpa(typeId, valueId, resultType, resultValue, profile) {
  await fillSelect(typeId, resultType, profile);
  await sleep(150);
  if (GPA_RESULT_TYPES.includes(String(resultType))) {
    const gpaEl = getEl(valueId);
    if (gpaEl) {
      gpaEl.style.display = "";
      gpaEl.style.visibility = "visible";
      const typeEl = getEl(typeId);
      if (typeof window.onChangeResult === "function" && typeEl) {
        try { window.onChangeResult(typeEl); } catch (e) {}
      }
      if (typeof window.Show_GpaTextBox === "function" && typeEl) {
        try { window.Show_GpaTextBox(typeEl.id, gpaEl.id); } catch (e) {}
      }
      await fillInput(valueId, resultValue, profile);
    }
  }
}

const GPA_RESULT_TYPES = ["4", "5"];

async function fillEducation(profile) {
  await fillSelect("ssc_exam", profile.ssc_exam, profile);
  await sleep(200);
  await waitForSelectOption("ssc_group", profile.ssc_group);
  await fillInput("ssc_roll", profile.ssc_roll, profile);
  const sscReg = getEl("ssc_reg");
  if (sscReg && profile.ssc_reg) {
    await fillInput(sscReg, profile.ssc_reg, profile);
  }
  await fillSelectWithOther(
    "ssc_group",
    profile.ssc_group,
    "ssc_group_other",
    "99",
    profile.ssc_group_other,
    profile
  );
  await fillSelectWithOther(
    "ssc_board",
    profile.ssc_board,
    "ssc_board_other",
    "99",
    profile.ssc_board_other,
    profile
  );
  await fillResultWithGpa(
    "ssc_result_type",
    "ssc_result",
    profile.ssc_result_type,
    profile.ssc_result,
    profile
  );
  await fillSelect("ssc_year", profile.ssc_year, profile);

  await fillSelect("hsc_exam", profile.hsc_exam, profile);
  await sleep(200);
  await waitForSelectOption("hsc_group", profile.hsc_group);
  await fillInput("hsc_roll", profile.hsc_roll, profile);
  const hscReg = getEl("hsc_reg");
  if (hscReg && profile.hsc_reg) {
    await fillInput(hscReg, profile.hsc_reg, profile);
  }
  await fillSelectWithOther(
    "hsc_group",
    profile.hsc_group,
    "hsc_group_other",
    "99",
    profile.hsc_group_other,
    profile
  );
  await fillSelectWithOther(
    "hsc_board",
    profile.hsc_board,
    "hsc_board_other",
    "99",
    profile.hsc_board_other,
    profile
  );
  await fillResultWithGpa(
    "hsc_result_type",
    "hsc_result",
    profile.hsc_result_type,
    profile.hsc_result,
    profile
  );
  await fillSelect("hsc_year", profile.hsc_year, profile);

  // Graduation Level:
  const graCb = getEl("if_applicable_gra");
  const wantGra = profile.if_applicable_gra !== undefined
    ? !!profile.if_applicable_gra
    : (!!profile.gra_exam || true);

  if (graCb) {
    ensureSiteCheckbox(graCb, wantGra);
    await sleep(200);
    const graSection = getEl("graSection") || graCb.closest("fieldset") || graCb.closest(".section");
    if (graSection) {
      graSection.querySelectorAll("input, select, textarea").forEach((el) => {
        el.disabled = !wantGra;
      });
      const legend = graSection.querySelector("legend");
      if (legend) legend.style.opacity = wantGra ? "1" : "0.5";
    }
  }

  // If this form has an If Applicable checkbox for graduation and it's not wanted, skip filling
  if (graCb && !wantGra) {
    return;
  }

  // Ensure graduation fields are enabled before filling
  [
    "gra_exam",
    "gra_institute",
    "gra_year",
    "gra_subject",
    "gra_result_type",
    "gra_result",
    "gra_duration"
  ].forEach((id) => {
    const el = getEl(id);
    if (el) el.disabled = false;
  });

  await fillSelect("gra_exam", profile.gra_exam, profile);
  await sleep(200);
  await waitForSelectOption("gra_subject", profile.gra_subject);
  await fillSelectWithOther(
    "gra_institute",
    profile.gra_institute,
    "gra_institute_other",
    "999",
    profile.gra_institute_other,
    profile
  );
  await fillSelect("gra_year", profile.gra_year, profile);
  await fillSelectWithOther(
    "gra_subject",
    profile.gra_subject,
    "gra_subject_other",
    "999",
    profile.gra_subject_other,
    profile
  );
  await fillResultWithGpa(
    "gra_result_type",
    "gra_result",
    profile.gra_result_type,
    profile.gra_result,
    profile
  );
  await fillSelect("gra_duration", profile.gra_duration, profile);
}

function ensureSiteCheckbox(el, wantChecked) {
  if (!el) return;
  const target = !!wantChecked;
  if (el.checked !== target) {
    // Calling .click() toggles checkbox, triggers inline onclick handler in page context, and dispatches events
    el.click();
  }
  if (el.checked !== target) {
    el.checked = target;
    dispatch(el, "input");
    dispatch(el, "change");
  }
}

async function fillMasters(profile) {
  const cb = getEl("if_applicable_mas");
  const wantMas = profile.if_applicable_mas !== undefined
    ? !!profile.if_applicable_mas
    : !!profile.mas_exam;

  if (cb) {
    ensureSiteCheckbox(cb, wantMas);
    await sleep(200);
    const masSection = getEl("masSection") || cb.closest("fieldset") || cb.closest(".section");
    if (masSection) {
      masSection.querySelectorAll("input, select, textarea").forEach((el) => {
        el.disabled = !wantMas;
      });
      const legend = masSection.querySelector("legend");
      if (legend) legend.style.opacity = wantMas ? "1" : "0.5";
    }
  }

  if (!wantMas) return;

  [
    "mas_exam",
    "mas_institute",
    "mas_year",
    "mas_subject",
    "mas_result_type",
    "mas_result",
    "mas_duration"
  ].forEach((id) => {
    const el = getEl(id);
    if (el) el.disabled = false;
  });

  await fillSelect("mas_exam", profile.mas_exam, profile);
  await sleep(200);
  await waitForSelectOption("mas_subject", profile.mas_subject);
  await fillSelectWithOther(
    "mas_institute",
    profile.mas_institute,
    "mas_institute_other",
    "999",
    profile.mas_institute_other,
    profile
  );
  await fillSelect("mas_year", profile.mas_year, profile);
  await fillSelectWithOther(
    "mas_subject",
    profile.mas_subject,
    "mas_subject_other",
    "999",
    profile.mas_subject_other,
    profile
  );
  await fillResultWithGpa(
    "mas_result_type",
    "mas_result",
    profile.mas_result_type,
    profile.mas_result,
    profile
  );
  await fillSelect("mas_duration", profile.mas_duration, profile);
}

function getJobField(index, field) {
  const idMap = {
    employment_type: "employment_type",
    designation: "designation",
    organization: "organization",
    office_address: "office_address",
    job_start_date: "job_start_date",
    job_end_date: "job_end_date",
    currently_working: "currently_working",
    job_description: "job_description"
  };
  if (index === 0 && idMap[field]) {
    const byId = getEl(idMap[field]);
    if (byId) return byId;
  }
  return document.querySelector(`[name="job[${index}][${field}]"]`);
}

async function ensureJobSlots(count) {
  let templates = document.querySelectorAll(".jobExpTemplate");
  while (templates.length < count) {
    if (typeof window.addNewExp === "function") {
      window.addNewExp();
    } else {
      const btn = getEl("addNewJob");
      if (btn) btn.click();
      else break;
    }
    await sleep(350);
    templates = document.querySelectorAll(".jobExpTemplate");
  }
}

async function fillSingleJob(index, job, profile) {
  const emp = getJobField(index, "employment_type");
  if (emp) {
    await fillField(emp, job.employment_type, {
      typing: false,
      delay: profile.typingDelayMs
    });
  }

  const designation = getJobField(index, "designation");
  if (designation) await fillField(designation, job.designation, { typing: false, delay: profile.typingDelayMs });

  const org = getJobField(index, "organization");
  if (org) await fillField(org, job.organization, { typing: false, delay: profile.typingDelayMs });

  const addr = getJobField(index, "office_address");
  if (addr) await fillField(addr, job.office_address, { typing: false, delay: profile.typingDelayMs });

  const start = getJobField(index, "job_start_date");
  if (start) await fillField(start, job.job_start_date, { typing: false, delay: profile.typingDelayMs });

  const cw = getJobField(index, "currently_working");
  const end = getJobField(index, "job_end_date");
  if (job.currently_working && cw) {
    if (cw.value === "" || cw.value == null) cw.value = "1";
    ensureSiteCheckbox(cw, true);
    await sleep(100);
    if (end && !end.disabled && !end.value && job.job_end_date) {
      await fillField(end, job.job_end_date, { typing: false, delay: profile.typingDelayMs });
    }
  } else {
    if (cw) ensureSiteCheckbox(cw, false);
    if (end && job.job_end_date) {
      end.disabled = false;
      await fillField(end, job.job_end_date, { typing: false, delay: profile.typingDelayMs });
    }
  }

  const desc = getJobField(index, "job_description");
  if (desc) {
    await fillField(desc, job.job_description, {
      typing: profile.useTypingSimulation,
      delay: profile.typingDelayMs
    });
  }
}

async function fillJobExperience(profile) {
  const jobs = profile.jobs || (profile.job ? [profile.job] : []);
  const cb = getEl("if_applicable_exp");
  const wantExp = !!profile.if_applicable_exp && jobs.length > 0;

  if (cb) {
    ensureSiteCheckbox(cb, wantExp);
    await sleep(250);
    const expSection = getEl("expSection") || cb.closest("fieldset") || cb.closest(".section");
    if (expSection) {
      expSection.querySelectorAll("input, select, textarea").forEach((el) => {
        el.disabled = !wantExp;
      });
      const legend = expSection.querySelector("legend");
      if (legend) legend.style.opacity = wantExp ? "1" : "0.5";
    }
  }

  if (!wantExp) return;

  await ensureJobSlots(jobs.length);

  for (let i = 0; i < jobs.length; i++) {
    await fillSingleJob(i, jobs[i], profile);
    await sleep(150);
  }
}

async function fillOtherExperience(profile) {
  if (profile.auto_fill_other_exp === false) return;

  const expSection = getEl("otherExpSection");
  const selects = new Set([
    ...(expSection ? expSection.querySelectorAll("select") : []),
    ...document.querySelectorAll('select.exp_value, select[name^="other_exp"]')
  ]);

  if (selects.size === 0) return;

  for (const sel of selects) {
    if (!sel) continue;
    sel.disabled = false;

    const formGroup = sel.closest(".form-group") || sel.closest(".other_exp") || sel.parentElement;
    const label = formGroup ? formGroup.querySelector("label") : null;
    const labelText = (label ? label.textContent : "").toLowerCase();

    let targetAnswer = profile.other_exp_default || "Yes";
    if (
      labelText.includes("currently employed") ||
      labelText.includes("govt organization") ||
      labelText.includes("permission letter")
    ) {
      const isGovt = ["1", "2", "3", "4"].includes(String(profile.dep_status || ""));
      targetAnswer = isGovt ? "Yes" : "No";
    } else if (
      labelText.includes("computer") ||
      labelText.includes("typing") ||
      labelText.includes("bangla") ||
      labelText.includes("english")
    ) {
      if (labelText.includes("typing") || labelText.includes("speed")) {
        targetAnswer = profile.other_exp_typing || profile.other_exp_default || "Yes";
      } else {
        targetAnswer = profile.other_exp_computer || profile.other_exp_default || "Yes";
      }
    }

    const options = Array.from(sel.options);
    let matchedOption = options.find((opt) => {
      const v = opt.value.trim().toLowerCase();
      const t = opt.textContent.trim().toLowerCase();
      const target = targetAnswer.trim().toLowerCase();
      return v === target || t === target || (target === "yes" && (v === "1" || t.startsWith("yes")));
    });

    if (!matchedOption && targetAnswer.toLowerCase() === "yes") {
      matchedOption = options.find((opt) => opt.value && !opt.disabled);
    }

    if (matchedOption) {
      await fillField(sel, matchedOption.value, {
        typing: false,
        delay: profile.typingDelayMs
      });
      if (typeof sel.onchange === "function") {
        try {
          sel.onchange();
        } catch (e) {}
      }
      await sleep(100);
    }
  }
}

async function fillApplicationForm(profile) {
  const form = findApplicationForm();
  if (!form) {
    throw new Error("Application form not found. Open the Teletalk / BPSC application page first.");
  }

  showToast("Filling form…", "info");

  // On BPSC and government forms, English names must be in UPPERCASE
  const upperName = profile.name ? String(profile.name).toUpperCase() : "";
  const upperFather = profile.father ? String(profile.father).toUpperCase() : "";
  const upperMother = profile.mother ? String(profile.mother).toUpperCase() : "";

  await fillInput("name", upperName, profile);
  await fillInput("name_bn", profile.name_bn, profile);
  await fillInput("father", upperFather, profile);
  await fillInput("father_bn", profile.father_bn, profile);
  await fillInput("mother", upperMother, profile);
  await fillInput("mother_bn", profile.mother_bn, profile);
  await fillDateOfBirth(profile);
  await fillSelect("nationality", profile.nationality, profile);
  await fillSelect("religion", profile.religion, profile);
  await fillSelect("gender", profile.gender, profile);

  await fillYesNoSelect("nid", profile.nid, "nid_no", profile.nid_no, profile);
  await fillYesNoSelect("breg", profile.breg, "breg_no", profile.breg_no, profile);
  await fillYesNoSelect(
    "passport",
    profile.passport,
    "passport_no",
    profile.passport_no,
    profile
  );

  const maritalEl = findField("marital_status");
  if (maritalEl) {
    if (maritalEl.tagName === "SELECT") {
      await fillSelect(maritalEl, profile.marital_status, profile);
    } else {
      fillRadio("mstatus", profile.marital_status === "Married" ? "1" : "2");
    }
  }
  if (profile.marital_status === "Married" && profile.spouse_name) {
    await fillInput("spouse_name", profile.spouse_name, profile);
  }

  await fillInput("mobile", profile.mobile, profile, true);
  await fillInput("confirm_mobile", profile.confirm_mobile, profile, true);
  await fillInput("email", profile.email, profile);

  await fillSelect("quota", profile.quota, profile);
  if (profile.quota_details) {
    await sleep(150);
    await fillInput("quota_details", profile.quota_details, profile);
  }
  await fillSelect("dep_status", profile.dep_status, profile);

  await fillPresentAddress(profile);
  await fillPermanentAddress(profile);
  await fillEducation(profile);
  await fillMasters(profile);
  await fillJobExperience(profile);
  await fillOtherExperience(profile);

  if (isBpscForm()) {
    // Satisfy required Tribal & Physically Challenged radios on BPSC (default to No = 2)
    fillRadio("trq", "2");
    fillRadio("phc", "2");

    // Bangla address if present
    const bnAddr = getEl("bn_address");
    if (bnAddr) {
      await fillInput(bnAddr, profile.present_village || profile.permanent_village || "", profile);
    }

    // Exam centre (default to DHAKA = 1)
    const examCentre = getEl("exam_centre");
    if (examCentre) {
      await fillSelect(examCentre, profile.exam_centre || "1", profile);
    }

    // Auto-fill validation code from hidden code element if present
    const codeEl = getEl("code") || document.querySelector('input[name="code"]');
    const validationEl = getEl("validation") || document.querySelector('input[name="validation"]');
    if (codeEl && validationEl && codeEl.value) {
      await fillInput(validationEl, codeEl.value, profile);
    }

    // Auto-check declaration info_yes on BPSC
    const infoYes = getEl("info_yes") || document.querySelector('input[name="info_yes"]');
    if (infoYes && !infoYes.checked) {
      infoYes.click();
      infoYes.checked = true;
      dispatch(infoYes, "change");
      if (typeof window.agreesubmit === "function") {
        try { window.agreesubmit(infoYes); } catch (e) {}
      }
    }
  } else {
    checkDeclaration();
  }

  showToast("Form filled! Review captcha & submit manually.", "success");
}

function showToast(message, type = "info") {
  let el = document.getElementById("bd-job-autofill-toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "bd-job-autofill-toast";
    el.style.cssText = `
      position: fixed; top: 16px; right: 16px; z-index: 99999;
      padding: 12px 18px; border-radius: 8px; font-family: system-ui, sans-serif;
      font-size: 14px; font-weight: 600; box-shadow: 0 4px 20px rgba(0,0,0,.25);
      max-width: 320px; transition: opacity .3s;
    `;
    document.body.appendChild(el);
  }
  const colors = {
    info: { bg: "#2196f3", fg: "#fff" },
    success: { bg: "#43a047", fg: "#fff" },
    error: { bg: "#d32f2f", fg: "#fff" }
  };
  const c = colors[type] || colors.info;
  el.style.background = c.bg;
  el.style.color = c.fg;
  el.textContent = message;
  el.style.opacity = "1";
  clearTimeout(el._hideTimer);
  el._hideTimer = setTimeout(() => {
    el.style.opacity = "0";
  }, 5000);
}

function isPreviewPage() {
  if (/\/preview\.php(\?|$)/i.test(location.pathname)) return true;
  if (hasApplicantFields()) return false;
  return !!document.querySelector(
    'input[type="file"][name*="photo" i], input[type="file"][id*="photo" i], input[type="file"][name*="sign" i], input[type="file"][id*="sign" i], input[type="file"]'
  );
}

function nearbyText(el) {
  const parts = [];
  const label = el.closest("label") || el.parentElement;
  if (label) parts.push(label.textContent || "");
  const prev = el.previousElementSibling;
  if (prev) parts.push(prev.textContent || "");
  return parts.join(" ").toLowerCase();
}

function findFileInput(kind) {
  const files = [...document.querySelectorAll('input[type="file"]')];
  if (!files.length) return null;

  const photoKeys = ["photo", "user_photo", "applicant_photo", "image", "pic"];
  const signKeys = ["signature", "sign", "user_sign", "applicant_signature", "signatur"];

  const keys = kind === "photo" ? photoKeys : signKeys;
  for (const key of keys) {
    const byId = document.getElementById(key);
    if (byId?.type === "file") return byId;
    const byName = document.querySelector(`input[type="file"][name="${key}"]`);
    if (byName) return byName;
  }

  const re = kind === "photo" ? /photo|picture|image/i : /sign/;
  const matched = files.find((f) => re.test(`${f.name} ${f.id}`) || re.test(nearbyText(f)));
  if (matched) return matched;

  if (kind === "photo") return files[0] || null;
  if (files.length >= 2) return files[1];
  return null;
}

function dataUrlToFile(dataUrl, filename) {
  const [header, body] = String(dataUrl).split(",");
  const mime = /data:(.*?);/.exec(header)?.[1] || "image/jpeg";
  const binary = atob(body || "");
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return new File([bytes], filename, { type: mime });
}

function setFileInput(input, file) {
  if (!input || !file) return false;
  const dt = new DataTransfer();
  dt.items.add(file);
  input.files = dt.files;
  dispatch(input, "change");
  dispatch(input, "input");
  if (typeof input.onchange === "function") input.onchange();
  return true;
}

function updatePreviewImage(kind, dataUrl) {
  const selectors =
    kind === "photo"
      ? ['#photo_view', '#photoPreview', 'img[alt*="Photo" i]', 'img[id*="photo" i]']
      : ['#signature_view', '#sign_view', '#signPreview', 'img[alt*="Sign" i]', 'img[id*="sign" i]'];
  for (const sel of selectors) {
    const img = document.querySelector(sel);
    if (img) {
      img.src = dataUrl;
      img.style.display = "";
      const wrap = img.closest("[id*='wrapper' i], .photo_view_wrapper");
      if (wrap) wrap.style.display = "";
      break;
    }
  }
}

function checkDeclaration() {
  const candidates = [
    getEl("agree"),
    document.querySelector('input[type="checkbox"][name="agree"]'),
    document.querySelector('input[type="checkbox"][name="declaration"]'),
    ...document.querySelectorAll('input[type="checkbox"]')
  ].filter(Boolean);

  for (const cb of candidates) {
    const text = nearbyText(cb);
    if (
      cb.id === "agree" ||
      cb.name === "agree" ||
      /declare|declaration|correct|true and complete/i.test(text)
    ) {
      ensureSiteCheckbox(cb, true);
      return true;
    }
  }
  return false;
}

async function fillPreviewUploads(media = {}) {
  if (!isPreviewPage() && !document.querySelector('input[type="file"]')) {
    throw new Error("Open the Teletalk preview.php (Photo/Signature) page first.");
  }

  const photoInput = findFileInput("photo");
  const signInput = findFileInput("signature");
  if (!photoInput && !signInput) {
    throw new Error("Photo/Signature file inputs not found on this page.");
  }

  showToast("Uploading photo & signature…", "info");
  let filled = 0;

  if (media.photo?.dataUrl && photoInput) {
    const file = dataUrlToFile(media.photo.dataUrl, media.photo.name || "photo.jpg");
    if (setFileInput(photoInput, file)) {
      updatePreviewImage("photo", media.photo.dataUrl);
      filled += 1;
    }
    await sleep(200);
  }

  if (media.signature?.dataUrl && signInput) {
    const file = dataUrlToFile(
      media.signature.dataUrl,
      media.signature.name || "signature.jpg"
    );
    if (setFileInput(signInput, file)) {
      updatePreviewImage("signature", media.signature.dataUrl);
      filled += 1;
    }
    await sleep(200);
  }

  checkDeclaration();

  if (!filled) {
    throw new Error("No photo/signature saved. Add them in extension Options first.");
  }

  showToast("Photo & signature filled. Review and submit manually.", "success");
}

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  // Ignore messages in sub-frames that do not contain a form or preview
  if (window !== window.top && !hasApplicationForm() && !isPreviewPage()) {
    return false;
  }
  if (msg.action === "fillForm") {
    fillApplicationForm(msg.profile)
      .then(() => sendResponse({ ok: true }))
      .catch((err) => {
        showToast(err.message || "Fill failed", "error");
        sendResponse({ ok: false, error: err.message });
      });
    return true;
  }
  if (msg.action === "fillPreview") {
    fillPreviewUploads(msg.media || {})
      .then(() => sendResponse({ ok: true }))
      .catch((err) => {
        showToast(err.message || "Upload fill failed", "error");
        sendResponse({ ok: false, error: err.message });
      });
    return true;
  }
  if (msg.action === "ping") {
    const hasPreview = isPreviewPage();
    const hasForm = !hasPreview && hasApplicationForm();
    const bodyText = (document.body?.innerText || "").trim();
    const isAccessDenied = !hasForm && !hasPreview && (
      bodyText.includes("Access Denied") ||
      document.title?.includes("Access Denied")
    );
    const isPostSelection = !hasForm && !hasPreview && !isAccessDenied && (
      !!document.querySelector('form[action*="posts"], form[action*="premium"], form[action*="application"], form[action*="applynow"], input[name="circular_id"], input[name="post_code"], input[name="postid"], input[name="ix"]') ||
      /available circular|available posts|select a post|premium member of alljobs/i.test(bodyText)
    );

    let pageType = "other";
    if (hasForm) pageType = "application";
    else if (hasPreview) pageType = "preview";
    else if (isPostSelection) pageType = "post_selection";
    else if (isAccessDenied) pageType = "access_denied";

    sendResponse({
      ok: true,
      hasForm,
      hasPreview,
      isPostSelection,
      isAccessDenied,
      pageType
    });
    return false;
  }
});
