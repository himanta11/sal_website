/**
 * Web3Forms & Shared Simple Enquiry UI for Scholar Academy of Learning
 * Features:
 *  1. Global Contextual Floating WhatsApp Button (+91 86387 57905)
 *  2. Global Admission Enquiry Popup (Name, 10-digit Indian Mobile, Active Courses Dropdown, Dibrugarh/Tezpur Campus, Consent, Honeypot, Duplicate Guard)
 *  3. Real Web3Forms API submission (no fake success on failure)
 */

const WEB3FORMS_ACCESS_KEY = "536a7bb1-df5e-464c-a1b8-1d445b1a01dd";
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const SAL_WHATSAPP_NUMBER = "918638757905";
const SAL_DUPLICATE_WINDOW_MS = 5 * 60 * 1000;

const SAL_ACTIVE_COURSES = [
  { value: "Banking", label: "Banking (IBPS / SBI / RRB)" },
  { value: "APSC", label: "APSC CCE (Prelims & Mains)" },
  { value: "ADRE", label: "ADRE 3.0 (Grade III & IV)" },
  { value: "Assam Police", label: "Assam Police (SI & Constable)" },
  { value: "SSC", label: "SSC (CGL / CHSL / MTS / GD)" },
  { value: "RRB", label: "RRB Railways (NTPC / Group D / ALP)" },
  { value: "Assam TET", label: "Assam TET / CTET" },
  { value: "UGC NET", label: "UGC NET / SLET Paper 1" },
  { value: "NEET", label: "NEET Medical Foundation" },
  { value: "CUET", label: "CUET UG / PG" },
  { value: "NDA", label: "NDA Defence" },
  { value: "Computer Courses", label: "Computer Courses (PGDCA / DCA / Tally / Typing)" }
];

let salEnquirySubmitting = false;

/**
 * Determine contextual course, campus, and WhatsApp message from current page URL
 */
function getSalPageContext() {
  const path = (window.location.pathname || "/").toLowerCase();

  if (path.includes("banking-coaching-in-dibrugarh")) {
    return {
      course: "Banking",
      campus: "Dibrugarh",
      whatsappMessage: "Hello Scholar Academy of Learning, I am interested in Banking Coaching in Dibrugarh. Please share course details, fees and batch information."
    };
  }
  if (path.includes("banking-coaching-in-tezpur")) {
    return {
      course: "Banking",
      campus: "Tezpur",
      whatsappMessage: "Hello Scholar Academy of Learning, I am interested in Banking Coaching in Tezpur. Please share course details, fees and batch information."
    };
  }
  if (path.includes("banking-coaching")) {
    return {
      course: "Banking",
      campus: "Dibrugarh",
      whatsappMessage: "Hello Scholar Academy of Learning, I am interested in Banking Coaching (IBPS, SBI & RRB). Please share course details, fees and batch information."
    };
  }
  if (path.includes("apsc-coaching-in-dibrugarh")) {
    return {
      course: "APSC",
      campus: "Dibrugarh",
      whatsappMessage: "Hello Scholar Academy of Learning, I am interested in APSC Coaching in Dibrugarh. Please share course details, fees and batch information."
    };
  }
  if (path.includes("apsc-coaching-in-tezpur")) {
    return {
      course: "APSC",
      campus: "Tezpur",
      whatsappMessage: "Hello Scholar Academy of Learning, I am interested in APSC Coaching in Tezpur. Please share course details, fees and batch information."
    };
  }
  if (path.includes("apsc")) {
    return {
      course: "APSC",
      campus: "Dibrugarh",
      whatsappMessage: "Hello Scholar Academy of Learning, I am interested in APSC CCE Coaching. Please share course details, fees and batch information."
    };
  }
  if (path.includes("adre")) {
    return {
      course: "ADRE",
      campus: "Dibrugarh",
      whatsappMessage: "Hello Scholar Academy of Learning, I am interested in ADRE 3.0 Coaching (Grade III & IV). Please share course details, fees and batch information."
    };
  }
  if (path.includes("assam-police")) {
    return {
      course: "Assam Police",
      campus: "Dibrugarh",
      whatsappMessage: "Hello Scholar Academy of Learning, I am interested in Assam Police Coaching (SI & Constable). Please share course details, fees and batch information."
    };
  }
  if (path.includes("ssc")) {
    return {
      course: "SSC",
      campus: "Dibrugarh",
      whatsappMessage: "Hello Scholar Academy of Learning, I am interested in SSC Coaching (CGL, CHSL, MTS & GD). Please share course details, fees and batch information."
    };
  }
  if (path.includes("rrb") || path.includes("railways")) {
    return {
      course: "RRB",
      campus: "Dibrugarh",
      whatsappMessage: "Hello Scholar Academy of Learning, I am interested in RRB Railways Coaching (NTPC, Group D & ALP). Please share course details, fees and batch information."
    };
  }
  if (path.includes("computer-institute-dibrugarh")) {
    return {
      course: "Computer Courses",
      campus: "Dibrugarh",
      whatsappMessage: "Hello Scholar Academy of Learning, I am interested in Computer Courses (PGDCA, DCA, Tally Prime & Typing) in Dibrugarh. Please share course details, fees and batch information."
    };
  }
  if (path.includes("computer-courses")) {
    return {
      course: "Computer Courses",
      campus: "Dibrugarh",
      whatsappMessage: "Hello Scholar Academy of Learning, I am interested in Computer Courses (PGDCA, DCA & Tally Prime). Please share course details, fees and batch information."
    };
  }
  if (path.includes("tet")) {
    return {
      course: "Assam TET",
      campus: "Dibrugarh",
      whatsappMessage: "Hello Scholar Academy of Learning, I am interested in Assam TET Coaching. Please share course details, fees and batch information."
    };
  }
  if (path.includes("ugc-net")) {
    return {
      course: "UGC NET",
      campus: "Dibrugarh",
      whatsappMessage: "Hello Scholar Academy of Learning, I am interested in UGC NET / SLET Paper 1 Coaching. Please share course details, fees and batch information."
    };
  }
  if (path.includes("dibrugarh-campus") || path.includes("coaching-in-dibrugarh")) {
    return {
      course: "",
      campus: "Dibrugarh",
      whatsappMessage: "Hello Scholar Academy of Learning, I am interested in coaching classes at your Dibrugarh Campus (Lachit Nagar). Please share course details, fees and batch information."
    };
  }
  if (path.includes("tezpur-campus") || path.includes("coaching-in-tezpur")) {
    return {
      course: "",
      campus: "Tezpur",
      whatsappMessage: "Hello Scholar Academy of Learning, I am interested in coaching classes at your Tezpur Campus (Murha Teteli). Please share course details, fees and batch information."
    };
  }
  if (path.includes("franchise")) {
    return {
      course: "",
      campus: "Dibrugarh",
      whatsappMessage: "Hello Scholar Academy of Learning, I am interested in starting a Coaching & Computer Institute Franchise. Please share the brochure and details."
    };
  }

  return {
    course: "",
    campus: "Dibrugarh",
    whatsappMessage: "Hello Scholar Academy of Learning, I am interested in Admission & Coaching Courses in Dibrugarh/Tezpur. Please share course details, fees and batch information."
  };
}

function buildWhatsAppUrl(message) {
  return `https://wa.me/${SAL_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function resolveCourseFromText(text) {
  if (!text) return "";
  const t = String(text).toLowerCase();
  if (t.includes("bank") || t.includes("ibps") || t.includes("sbi") || t.includes("rbi")) return "Banking";
  if (t.includes("apsc")) return "APSC";
  if (t.includes("adre") || t.includes("slrc")) return "ADRE";
  if (t.includes("police") || t.includes("slprb")) return "Assam Police";
  if (t.includes("ssc") || t.includes("cgl") || t.includes("chsl") || t.includes("mts")) return "SSC";
  if (t.includes("rrb") || t.includes("railway") || t.includes("ntpc")) return "RRB";
  if (t.includes("tet") || t.includes("ctet")) return "Assam TET";
  if (t.includes("ugc") || t.includes("net") || t.includes("slet")) return "UGC NET";
  if (t.includes("neet")) return "NEET";
  if (t.includes("cuet")) return "CUET";
  if (t.includes("nda")) return "NDA";
  if (t.includes("computer") || t.includes("pgdca") || t.includes("dca") || t.includes("tally") || t.includes("typing")) return "Computer Courses";
  return "";
}

function resolveCampusFromText(text) {
  if (!text) return "";
  const t = String(text).toLowerCase();
  if (t.includes("tezpur") || t.includes("murha")) return "Tezpur";
  if (t.includes("dibrugarh") || t.includes("lachit")) return "Dibrugarh";
  return "";
}

/**
 * Initialize or update Global Floating WhatsApp Button (.whatsapp-fab)
 */
function isWhatsAppSuppressedPage() {
  if (document.body && document.body.hasAttribute("data-no-whatsapp")) return true;
  const p = (window.location.pathname || "/").toLowerCase();
  if (p.includes("/notifications") || p.includes("/blog")) return true;
  const blogSlugs = [
    "adre-preparation-strategy-2027",
    "best-competitive-exam-coaching-in-dibrugarh-and-tezpur",
    "how-to-open-a-coaching-centre-in-assam-low-investment-guide",
    "best-education-business-ideas-for-graduates-in-india",
    "how-to-prepare-for-ibps-sbi-banking-exams-in-dibrugarh",
    "top-100-assam-gk-questions-for-adre-apsc-police-exams",
    "best-mock-test-pyq-app-adre-3-assam-competitive-exams-pyqscore",
    "adre-grade-3-question-paper-pdf-download-free-answer-key",
    "how-to-prepare-for-banking-ssc-adre-apsc-in-dibrugarh",
    "why-scholar-academy-of-learning-is-the-top-choice-in-dibrugarh-and-tezpur",
    "90-day-master-study-plan-crack-adre-grade-3",
    "how-to-prepare-for-adre-exam-2027",
    "adre-vs-banking-exam-syllabus-comparison-preparation-strategy",
    "best-apsc-coaching-in-dibrugarh-and-tezpur-cce-strategy",
    "best-assam-police-exam-coaching-in-dibrugarh-and-tezpur",
    "best-coaching-institute-dibrugarh-tezpur",
    "best-tet-and-ctet-coaching-in-dibrugarh"
  ];
  return blogSlugs.some(s => p.includes(s));
}

function initGlobalWhatsAppButton() {
  if (isWhatsAppSuppressedPage()) {
    document.querySelectorAll(".whatsapp-fab").forEach(el => el.remove());
    return;
  }
  const ctx = getSalPageContext();
  const waUrl = buildWhatsAppUrl(ctx.whatsappMessage);
  let fab = document.querySelector(".whatsapp-fab");

  if (!fab) {
    fab = document.createElement("a");
    fab.className = "whatsapp-fab";
    fab.innerHTML = '<i class="fa-brands fa-whatsapp" aria-hidden="true"></i>';
    document.body.appendChild(fab);
  }

  fab.href = waUrl;
  fab.target = "_blank";
  fab.rel = "noopener noreferrer";
  fab.setAttribute("aria-label", "Chat on WhatsApp with Scholar Academy of Learning");
  fab.setAttribute("title", "Chat on WhatsApp (+91 86387 57905)");
}

/**
 * Initialize or upgrade Global Admission Enquiry Popup (#enquiryModal)
 */
function initGlobalEnquiryModal() {
  const path = (window.location.pathname || "").toLowerCase();
  // Keep franchise.html's dedicated franchise quick-enquiry modal intact
  if (path.includes("franchise")) return;

  let modal = document.getElementById("enquiryModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.className = "modal-overlay";
    modal.id = "enquiryModal";
    document.body.appendChild(modal);
  }

  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-labelledby", "modalTitle");

  const courseOptionsHtml = [
    '<option value="">Select Course Interested In *</option>',
    ...SAL_ACTIVE_COURSES.map(c => `<option value="${c.value}">${c.label}</option>`)
  ].join("");

  modal.innerHTML = `
    <div class="modal-box">
      <button type="button" class="modal-close" onclick="closeEnquiryModal()" aria-label="Close Admission Enquiry Modal">&times;</button>

      <div class="modal-badge">
        <i class="fa-solid fa-graduation-cap" aria-hidden="true"></i> Admissions Open 2026–27
      </div>
      <h3 class="modal-title" id="modalTitle">Admission Enquiry</h3>
      <p class="modal-subtitle" id="modalSubtitle">
        Share your details to receive course syllabus, batch timings &amp; fee information.
      </p>

      <form id="salAdmissionEnquiryForm" onsubmit="handleEnquirySubmit(event)" novalidate>
        <input type="hidden" id="modalCourseTarget" value="">
        <input type="checkbox" name="botcheck" id="modalBotcheck" class="enquiry-honeypot" tabindex="-1" autocomplete="off" aria-hidden="true">

        <div class="form-group">
          <label class="form-label" for="modalName">
            <i class="fa-regular fa-user" aria-hidden="true"></i> Student Name *
          </label>
          <input type="text" class="form-input" id="modalName" name="student_name" placeholder="Enter student full name" required autocomplete="name">
        </div>

        <div class="form-group">
          <label class="form-label" for="modalPhone">
            <i class="fa-solid fa-phone" aria-hidden="true"></i> Mobile Number (10 Digits) *
          </label>
          <input type="tel" class="form-input" id="modalPhone" name="contact_number" placeholder="e.g. 9864012345" inputmode="numeric" maxlength="10" required autocomplete="tel">
          <div class="enquiry-field-error" id="modalPhoneError" role="alert">Please enter a valid 10-digit Indian mobile number (starting with 6–9).</div>
        </div>

        <div class="form-group">
          <label class="form-label" for="modalCourseSelect">
            <i class="fa-solid fa-book-open-reader" aria-hidden="true"></i> Course Interested In *
          </label>
          <select class="form-input" id="modalCourseSelect" name="course_interested" required>
            ${courseOptionsHtml}
          </select>
        </div>

        <div class="form-group">
          <label class="form-label" for="modalCentre">
            <i class="fa-solid fa-building-columns" aria-hidden="true"></i> Preferred Campus *
          </label>
          <select class="form-input" id="modalCentre" name="preferred_campus" required>
            <option value="Dibrugarh">Dibrugarh (Lachit Nagar)</option>
            <option value="Tezpur">Tezpur (Murha Teteli)</option>
          </select>
        </div>

        <div class="enquiry-consent-group">
          <label class="enquiry-consent-label" for="modalConsent">
            <input type="checkbox" id="modalConsent" required>
            <span>I agree to receive admission-related calls or WhatsApp updates from Scholar Academy of Learning.</span>
          </label>
        </div>

        <button type="submit" class="modal-submit-btn" id="modalSubmitBtn">
          <i class="fa-solid fa-paper-plane" aria-hidden="true"></i> Submit Enquiry
        </button>

        <div class="enquiry-feedback" id="modalFeedback" role="status" aria-live="polite"></div>

        <p style="font-size: 0.74rem; color: #64748b; text-align: center; margin: 0.65rem 0 0.35rem; line-height: 1.45;">
          Independent private coaching institute — not affiliated with any government agency.
        </p>

        <div class="modal-trust-footer">
          <span><i class="fa-solid fa-shield-halved" style="color: #10b981;" aria-hidden="true"></i> 100% Confidential</span>
          <span>&bull;</span>
          <span><i class="fa-solid fa-phone" style="color: #0d6efd;" aria-hidden="true"></i> <a href="tel:+918638757905">+91 86387 57905</a></span>
        </div>
      </form>
    </div>
  `;

  // Live numeric cleanup on mobile input
  const phoneInput = document.getElementById("modalPhone");
  if (phoneInput) {
    phoneInput.addEventListener("input", () => {
      phoneInput.value = phoneInput.value.replace(/\D/g, "").slice(0, 10);
      const errEl = document.getElementById("modalPhoneError");
      if (errEl) errEl.classList.remove("visible");
    });
  }

  // Close on outside click
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeEnquiryModal();
    }
  });
}

function setModalFeedback(type, htmlMessage) {
  const el = document.getElementById("modalFeedback");
  if (!el) return;
  el.className = "enquiry-feedback" + (type ? " " + type : "");
  el.innerHTML = htmlMessage || "";
}

/**
 * Global openEnquiryModal override (supports 1, 2, or 3 arguments cleanly)
 */
function openEnquiryModal(triggerContext = "", explicitCourse = "", explicitCampus = "") {
  const modal = document.getElementById("enquiryModal");
  if (!modal) return;

  const pageCtx = getSalPageContext();
  const targetInput = document.getElementById("modalCourseTarget");
  const subtitle = document.getElementById("modalSubtitle");
  const courseSelect = document.getElementById("modalCourseSelect");
  const campusSelect = document.getElementById("modalCentre");

  const resolvedCourse =
    resolveCourseFromText(explicitCourse) ||
    resolveCourseFromText(triggerContext) ||
    pageCtx.course;

  const resolvedCampus =
    resolveCampusFromText(explicitCampus) ||
    resolveCampusFromText(triggerContext) ||
    pageCtx.campus ||
    "Dibrugarh";

  if (targetInput) targetInput.value = triggerContext || resolvedCourse || "Admission Enquiry";
  if (courseSelect) courseSelect.value = resolvedCourse || "";
  if (campusSelect) campusSelect.value = resolvedCampus;

  if (subtitle) {
    if (resolvedCourse) {
      subtitle.textContent = `Get batch timings, syllabus & fee details for ${resolvedCourse} (${resolvedCampus} / Tezpur).`;
    } else {
      subtitle.textContent = "Share your details to receive course syllabus, batch timings & fee information.";
    }
  }

  setModalFeedback("", "");
  const errEl = document.getElementById("modalPhoneError");
  if (errEl) errEl.classList.remove("visible");

  modal.classList.add("active");
  document.body.classList.add("modal-open");

  const nameInput = document.getElementById("modalName");
  if (nameInput) {
    setTimeout(() => nameInput.focus(), 80);
  }
}

function closeEnquiryModal() {
  const modal = document.getElementById("enquiryModal");
  if (modal) {
    modal.classList.remove("active");
  }
  document.body.classList.remove("modal-open");
}

// Escape key close listener (single global handler)
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const modal = document.getElementById("enquiryModal");
    if (modal && modal.classList.contains("active")) {
      closeEnquiryModal();
    }
  }
});

/**
 * Universal submit helper for Web3Forms
 */
async function sendToWeb3Forms(data, submitButton, loadingText = "Submitting...") {
  const originalHtml = submitButton ? submitButton.innerHTML : "";
  if (submitButton) {
    submitButton.disabled = true;
    submitButton.innerHTML = `<i class="fa-solid fa-spinner fa-spin" style="margin-right: 6px;"></i> ${loadingText}`;
  }

  const payload = {
    access_key: WEB3FORMS_ACCESS_KEY,
    from_name: "Scholar Academy of Learning Website",
    submitted_at: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
    page_url: window.location.href,
    ...data
  };

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      return { success: false, message: `Server returned status ${response.status}` };
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error("Web3Forms Network Error:", error);
    return { success: false, message: error.message || "Network error" };
  } finally {
    if (submitButton) {
      submitButton.disabled = false;
      submitButton.innerHTML = originalHtml;
    }
  }
}

/**
 * Global Toast Helper
 */
function triggerToast(message) {
  if (typeof showToast === "function") {
    showToast(message);
    return;
  }
  const toast = document.getElementById("toastPopup");
  const toastMsg = document.getElementById("toastMsg");
  if (toast && toastMsg) {
    toastMsg.innerText = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 4500);
  }
}

/**
 * 1. Global Admission Enquiry Popup Form Handler
 */
async function handleEnquirySubmit(e) {
  e.preventDefault();
  if (salEnquirySubmitting) return;

  const form = e.target;
  const submitBtn = form.querySelector('button[type="submit"]');
  const botcheck = document.getElementById("modalBotcheck");
  if (botcheck && botcheck.checked) {
    // Silently drop bot spam
    return;
  }

  const name = (document.getElementById("modalName")?.value || "").trim();
  const rawPhone = (document.getElementById("modalPhone")?.value || "").replace(/\D/g, "");
  const phone = rawPhone.length === 12 && rawPhone.startsWith("91") ? rawPhone.slice(2) : rawPhone;
  const course = (document.getElementById("modalCourseSelect")?.value || "").trim();
  const campus = (document.getElementById("modalCentre")?.value || "Dibrugarh").trim();
  const consent = document.getElementById("modalConsent");
  const phoneErr = document.getElementById("modalPhoneError");

  setModalFeedback("", "");
  if (phoneErr) phoneErr.classList.remove("visible");

  if (!name || name.length < 2) {
    setModalFeedback("error", "Please enter the student's full name.");
    document.getElementById("modalName")?.focus();
    return;
  }

  if (!/^[6-9]\d{9}$/.test(phone)) {
    if (phoneErr) phoneErr.classList.add("visible");
    setModalFeedback("error", "Please enter a valid 10-digit Indian mobile number (starting with 6–9).");
    document.getElementById("modalPhone")?.focus();
    return;
  }

  if (!course) {
    setModalFeedback("error", "Please select the course you are interested in.");
    document.getElementById("modalCourseSelect")?.focus();
    return;
  }

  if (consent && !consent.checked) {
    setModalFeedback("error", "Please tick the consent checkbox so our counselor can contact you.");
    consent.focus();
    return;
  }

  // Duplicate submission prevention (same phone + course within 5 minutes)
  const dupKey = `sal_enq_${phone}_${course}`;
  try {
    const lastTs = parseInt(sessionStorage.getItem(dupKey) || "0", 10);
    if (lastTs && Date.now() - lastTs < SAL_DUPLICATE_WINDOW_MS) {
      setModalFeedback(
        "success",
        `We already received your enquiry for <strong>${course}</strong> from <strong>${phone}</strong>. Our counselor will reach out shortly, or you can <a href="${buildWhatsAppUrl(getSalPageContext().whatsappMessage)}" target="_blank" rel="noopener noreferrer">chat on WhatsApp</a>.`
      );
      return;
    }
  } catch (err) {
    // ignore storage restrictions
  }

  salEnquirySubmitting = true;

  const formData = {
    subject: `[Admission Enquiry] ${name} - ${course} (${campus})`,
    form_type: "Admission Enquiry Popup",
    student_name: name,
    contact_number: phone,
    course_interested: course,
    preferred_campus: campus,
    contact_consent: "Yes",
    botcheck: ""
  };

  const result = await sendToWeb3Forms(formData, submitBtn, "Submitting Enquiry...");
  salEnquirySubmitting = false;

  if (result && result.success === true) {
    try {
      sessionStorage.setItem(dupKey, String(Date.now()));
    } catch (err) {
      // ignore storage restrictions
    }
    form.reset();
    const ctx = getSalPageContext();
    const courseSel = document.getElementById("modalCourseSelect");
    const campusSel = document.getElementById("modalCentre");
    if (courseSel && ctx.course) courseSel.value = ctx.course;
    if (campusSel && ctx.campus) campusSel.value = ctx.campus;

    setModalFeedback(
      "success",
      `<i class="fa-solid fa-circle-check"></i> Thank you, <strong>${name}</strong>! Your admission enquiry for <strong>${course} (${campus})</strong> has been submitted. Our counselor will contact you on <strong>${phone}</strong>.
      <div class="pyq-thankyou-cta">
        <span>While our counsellor contacts you, start practicing free mock tests on the <strong>PYQscore App</strong>:</span>
        <a href="https://play.google.com/store/apps/details?id=com.pyqscore.app" target="_blank" rel="noopener" class="pyq-thankyou-btn">
          <i class="fa-brands fa-google-play"></i> Download PYQscore App (Free on Google Play)
        </a>
      </div>`
    );
    triggerToast(`Enquiry submitted for ${course} (${campus}). Our counselor will call ${phone}.`);
  } else {
    const fallbackWa = buildWhatsAppUrl(
      `Hello Scholar Academy of Learning, I am ${name}. I am interested in ${course} at your ${campus} campus. Please share course details and fees.`
    );
    setModalFeedback(
      "error",
      `<i class="fa-solid fa-triangle-exclamation"></i> Sorry, we could not submit your enquiry right now. Please try again, call <a href="tel:+918638757905">+91 86387 57905</a>, or <a href="${fallbackWa}" target="_blank" rel="noopener noreferrer">send your enquiry on WhatsApp</a>.`
    );
  }
}

/**
 * 2. Contact Page Main Form Handler (contact.html)
 */
async function handleContactPageSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const submitBtn = form.querySelector('button[type="submit"]');

  const name = (document.getElementById("cName")?.value || "").trim();
  const phone = (document.getElementById("cPhone")?.value || "").trim();
  const email = (document.getElementById("cEmail")?.value || "").trim();
  const centre = document.getElementById("cCentre")?.value || "Dibrugarh Centre";
  const course = document.getElementById("cCourse")?.value || "General Inquiry";
  const message = (document.getElementById("cMsg")?.value || "").trim();

  const formData = {
    subject: `[Contact Us] ${name} - ${course} (${centre})`,
    form_type: "Contact Page Direct Message",
    full_name: name,
    phone_number: phone,
    email_address: email || "Not Provided",
    preferred_campus: centre,
    inquiry_course: course,
    message_or_query: message || "No message entered"
  };

  const result = await sendToWeb3Forms(formData, submitBtn, "Sending Message...");

  if (result && result.success === true) {
    triggerToast(`Thank you, ${name}! Message sent for ${centre}. An academic counselor will contact you shortly.`);
    form.reset();
  } else {
    triggerToast(`Could not send message right now. Please call or WhatsApp +91 86387 57905.`);
  }
}

/**
 * 3. Franchise Main Application Form Handler (franchise.html)
 */
async function handleFranchiseSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const submitBtn = form.querySelector('button[type="submit"]');

  const name = (document.getElementById("fName")?.value || "").trim();
  const phone = (document.getElementById("fPhone")?.value || "").trim();
  const email = (document.getElementById("fEmail")?.value || "").trim();
  const city = (document.getElementById("fCity")?.value || "").trim();
  const background = document.getElementById("fBackground")?.value || "Not specified";
  const space = document.getElementById("fSpace")?.value || "Not specified";
  const investment = document.getElementById("fInvestment")?.value || "Not specified";

  const formData = {
    subject: `[Franchise Application] ${name} - ${city}`,
    form_type: "Franchise Detailed Application",
    applicant_name: name,
    contact_number: phone,
    proposed_city_state: city,
    current_background: background,
    space_available: space,
    investment_readiness: investment,
    ...(email ? { email_address: email } : {})
  };

  const result = await sendToWeb3Forms(formData, submitBtn, "Submitting Application...");

  if (result && result.success === true) {
    triggerToast(`Thank you, ${name}! Franchise application received for ${city}. Our expansion team will contact ${phone}.`);
    form.reset();
  } else {
    triggerToast(`Could not submit franchise application right now. Please WhatsApp +91 86387 57905.`);
  }
}

/**
 * 4. Franchise Quick Modal Form Handler (franchise.html)
 */
async function handleFranchiseModalSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const submitBtn = form.querySelector('button[type="submit"]');

  const name = (document.getElementById("fModalName")?.value || "").trim();
  const phone = (document.getElementById("fModalPhone")?.value || "").trim();
  const city = (document.getElementById("fModalCity")?.value || "").trim();

  const formData = {
    subject: `[Franchise Quick Enquiry] ${name} - ${city}`,
    form_type: "Franchise Quick Modal Enquiry",
    applicant_name: name,
    mobile_number: phone,
    target_city: city
  };

  const result = await sendToWeb3Forms(formData, submitBtn, "Submitting...");

  if (typeof closeEnquiryModal === "function") {
    closeEnquiryModal();
  }

  if (result && result.success === true) {
    triggerToast(`Thank you, ${name}! Franchise enquiry submitted for ${city}. We will call you at ${phone}.`);
    form.reset();
  } else {
    triggerToast(`Could not submit enquiry right now. Please call or WhatsApp +91 86387 57905.`);
  }
}

/**
 * 5. Mentorship Slot Booking Handler (students-zone.html)
 */
async function handleMentorshipSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const submitBtn = form.querySelector('button[type="submit"]');

  const name = (document.getElementById("mentName")?.value || "").trim();
  const phone = (document.getElementById("mentPhone")?.value || "").trim();
  const exam = document.getElementById("mentExam")?.value || "Competitive Exam";
  const topic = document.getElementById("mentTopic")?.value || "Mentorship Session";

  const formData = {
    subject: `[Mentorship Request] ${name} - ${exam}`,
    form_type: "Student Mentorship Booking",
    student_name: name,
    phone_number: phone,
    exam_preparing: exam,
    mentorship_topic: topic
  };

  const result = await sendToWeb3Forms(formData, submitBtn, "Booking Slot...");

  if (result && result.success === true) {
    triggerToast(`Mentorship slot requested for ${name} on '${topic}'. Our senior mentor will confirm timing on ${phone}.`);
    form.reset();
  } else {
    triggerToast(`Could not book mentorship slot right now. Please call +91 86387 57905.`);
  }
}

// Expose handlers explicitly on window so they override any legacy inline handlers
window.openEnquiryModal = openEnquiryModal;
window.closeEnquiryModal = closeEnquiryModal;
window.handleEnquirySubmit = handleEnquirySubmit;
window.handleContactPageSubmit = handleContactPageSubmit;
window.handleFranchiseSubmit = handleFranchiseSubmit;
window.handleFranchiseModalSubmit = handleFranchiseModalSubmit;
window.handleMentorshipSubmit = handleMentorshipSubmit;

/**
 * 6. Mobile Navigation Courses Accordion Toggle
 */
function toggleCoursesAccordion(e) {
  if (e) {
    e.preventDefault();
    e.stopPropagation();
  }
  const accordion = document.getElementById("mobileCoursesAccordion");
  const btn = (e && e.currentTarget) ? e.currentTarget : document.querySelector(".drawer-caret-btn");
  if (accordion) {
    const isOpen = accordion.classList.toggle("open");
    if (btn) btn.classList.toggle("open", isOpen);
  }
}
window.toggleCoursesAccordion = toggleCoursesAccordion;

/**
 * 7. Sitewide PYQscore Cross-Promotion System
 *    - Slim dismissible top announcement bar
 *    - "Free Mock Tests" nav highlight
 *    - Mobile sticky bottom PYQscore App bar (persists dismiss)
 *    - Reusable contextual <PyqScoreBanner /> on exam & blog pages
 */
const PYQSCORE_APP_URL = "https://play.google.com/store/apps/details?id=com.pyqscore.app";
const PYQSCORE_WEB_URL = "https://pyqscore.in";

function getContextualExamLabel() {
  const path = (window.location.pathname || "/").toLowerCase();
  if (path.includes("adre")) return "ADRE 3.0";
  if (path.includes("apsc")) return "APSC CCE";
  if (path.includes("assam-police")) return "Assam Police";
  if (path.includes("banking")) return "Banking (IBPS, SBI & RRB)";
  if (path.includes("ssc")) return "SSC Exams";
  if (path.includes("rrb") || path.includes("railways")) return "RRB Railways";
  if (path.includes("tet")) return "Assam TET";
  if (path.includes("ugc-net")) return "UGC NET / SLET";
  if (path.includes("blog") || path.includes("top-100-assam-gk")) return "Assam & Central Govt Exams";
  return "";
}

function initPyqScoreCrossPromo() {
  const path = (window.location.pathname || "/").toLowerCase();

  // A. Top Announcement Bar (Site-wide)
  const annBar = document.getElementById("announcementBar");
  if (annBar) {
    try {
      if (sessionStorage.getItem("sal_ann_dismissed") === "1") {
        annBar.classList.add("dismissed");
      }
    } catch (e) {}

    const annContent = annBar.querySelector(".announcement-content");
    if (annContent && !annContent.querySelector(".pyq-ann-cta")) {
      annContent.innerHTML = `
        <span class="announcement-badge">
          <i class="fa-solid fa-bolt" aria-hidden="true"></i> PYQscore
        </span>
        <span class="announcement-text">
          Free ADRE 3.0, APSC &amp; Assam Police Mock Tests + Previous Year Papers &rarr;
          <a href="${PYQSCORE_APP_URL}" target="_blank" rel="noopener" class="pyq-ann-cta">
            <i class="fa-brands fa-google-play" aria-hidden="true"></i> Try PYQscore App
          </a>
          <a href="${PYQSCORE_WEB_URL}" target="_blank" rel="noopener" class="pyq-ann-web">
            Practice on Web
          </a>
        </span>
      `;
    }

    const closeBtn = annBar.querySelector(".announcement-close-btn");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        annBar.classList.add("dismissed");
        try { sessionStorage.setItem("sal_ann_dismissed", "1"); } catch (e) {}
      });
    }
  }

  // B. Main Navigation Menu: Upgrade Mocktest link to "Free Mock Tests"
  document.querySelectorAll('a.nav-link[href*="pyqscore.in"]').forEach((link) => {
    link.href = PYQSCORE_WEB_URL;
    link.target = "_blank";
    link.rel = "noopener";
    link.classList.add("nav-link-pyq-pill");
    const txt = link.querySelector(".nav-item-text");
    if (txt) txt.textContent = "Free Mock Tests";
  });

  // C. Mobile Sticky Bottom App Bar (<768px only)
  let barDismissed = false;
  try {
    barDismissed = localStorage.getItem("sal_pyq_bar_dismissed") === "1" || sessionStorage.getItem("sal_pyq_bar_dismissed") === "1";
  } catch (e) {}

  if (!barDismissed && !document.getElementById("pyqMobileAppBar")) {
    const mobileBar = document.createElement("div");
    mobileBar.id = "pyqMobileAppBar";
    mobileBar.className = "pyq-mobile-app-bar";
    mobileBar.setAttribute("role", "region");
    mobileBar.setAttribute("aria-label", "PYQscore Android App Download");
    mobileBar.innerHTML = `
      <div class="pyq-mobile-bar-info">
        <i class="fa-brands fa-google-play" aria-hidden="true"></i>
        <span>PYQscore App &mdash; Free Mock Tests &amp; PYQs</span>
      </div>
      <div class="pyq-mobile-bar-actions">
        <a href="${PYQSCORE_APP_URL}" target="_blank" rel="noopener" class="pyq-mobile-install-btn">Install Free</a>
        <button type="button" class="pyq-mobile-close-btn" id="pyqMobileCloseBtn" aria-label="Close PYQscore app banner">&times;</button>
      </div>
    `;
    document.body.appendChild(mobileBar);
    document.body.classList.add("has-pyq-mobile-bar");

    const closeMobileBtn = document.getElementById("pyqMobileCloseBtn");
    if (closeMobileBtn) {
      closeMobileBtn.addEventListener("click", () => {
        mobileBar.classList.add("hidden");
        document.body.classList.remove("has-pyq-mobile-bar");
        try {
          localStorage.setItem("sal_pyq_bar_dismissed", "1");
          sessionStorage.setItem("sal_pyq_bar_dismissed", "1");
        } catch (e) {}
      });
    }
  }

  // D. Reusable Contextual <PyqScoreBanner /> on Exam Course Pages & Blog Posts
  const isHome = path === "/" || path === "/index.html";
  const isFranchise = path.includes("franchise") || path.includes("how-to-open-a-coaching") || path.includes("best-education-business");
  const examLabel = getContextualExamLabel();

  if (!isHome && !isFranchise && examLabel && !document.querySelector(".pyq-contextual-banner")) {
    const footer = document.querySelector("footer.site-footer");
    if (footer && footer.parentNode) {
      const banner = document.createElement("section");
      banner.className = "pyq-contextual-banner";
      banner.setAttribute("aria-label", "PYQscore Free Mock Tests");
      banner.innerHTML = `
        <div class="pyq-contextual-card">
          <div class="pyq-contextual-text">
            <h3><i class="fa-solid fa-bolt" style="color: #003882;" aria-hidden="true"></i> Preparing for ${examLabel}?</h3>
            <p>Solve free Previous Year Papers and timed mock tests on <strong>PYQscore Web or App</strong> — including <a href="${PYQSCORE_WEB_URL}" target="_blank" rel="noopener" style="color: #003882; font-weight: 700; text-decoration: underline;">ADRE Mock Test</a>, <a href="${PYQSCORE_WEB_URL}" target="_blank" rel="noopener" style="color: #003882; font-weight: 700; text-decoration: underline;">Assam Police PYQs</a>, and more.</p>
          </div>
          <div class="pyq-contextual-actions">
            <a href="${PYQSCORE_WEB_URL}" target="_blank" rel="noopener" class="btn btn-blue btn-sm" style="text-decoration: none;">
              <i class="fa-solid fa-laptop-code" aria-hidden="true"></i> Take Free Mock Test
            </a>
            <a href="${PYQSCORE_APP_URL}" target="_blank" rel="noopener" class="btn btn-outline-video btn-sm" style="color: #0b2545; border-color: #0b2545; background: #facc15; font-weight: 800; text-decoration: none;">
              <i class="fa-brands fa-google-play" aria-hidden="true"></i> Get Android App
            </a>
          </div>
        </div>
      `;
      footer.parentNode.insertBefore(banner, footer);
    }
  }
}

// Initialize shared UI once DOM is ready
function bootSalSharedUi() {
  initGlobalWhatsAppButton();
  initGlobalEnquiryModal();
  initPyqScoreCrossPromo();

  // Auto-close mobile drawer when a mobile sub-link is clicked
  document.querySelectorAll(".mobile-sub-link").forEach(link => {
    link.addEventListener("click", () => {
      const nav = document.getElementById("mainNav");
      const backdrop = document.getElementById("mobileNavBackdrop");
      const btn = document.getElementById("mobileMenuBtn");
      if (nav && nav.classList.contains("active")) {
        nav.classList.remove("active");
        if (backdrop) backdrop.classList.remove("active");
        if (btn) btn.classList.remove("active");
        document.body.classList.remove("mobile-nav-open");
      }
    });
  });

  // Delegated trigger for any CTA button with data-open-enquiry attribute
  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open-enquiry]");
    if (trigger) {
      e.preventDefault();
      openEnquiryModal(
        trigger.getAttribute("data-open-enquiry") || trigger.textContent.trim(),
        trigger.getAttribute("data-course") || "",
        trigger.getAttribute("data-campus") || ""
      );
    }
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootSalSharedUi);
} else {
  bootSalSharedUi();
}
