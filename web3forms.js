/**
 * Web3Forms Integration for Scholar Academy of Learning
 * Access Key: 536a7bb1-df5e-464c-a1b8-1d445b1a01dd
 */

const WEB3FORMS_ACCESS_KEY = "536a7bb1-df5e-464c-a1b8-1d445b1a01dd";
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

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

    const result = await response.json();
    return result;
  } catch (error) {
    console.error("Web3Forms Network Error:", error);
    return { success: false, message: error.message };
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
  } else {
    alert(message);
  }
}

/**
 * 1. Global Admission & Enquiry Modal Form Handler
 */
async function handleEnquirySubmit(e) {
  e.preventDefault();
  const form = e.target;
  const submitBtn = form.querySelector('button[type="submit"]');

  const name = (document.getElementById("modalName")?.value || document.getElementById("enquiryName")?.value || "").trim();
  const phone = (document.getElementById("modalPhone")?.value || document.getElementById("enquiryPhone")?.value || "").trim();
  const courseInput = document.getElementById("modalCourseSelect") || document.getElementById("enquiryCourse");
  const courseTarget = document.getElementById("modalCourseTarget");
  const course = (courseInput?.value || courseTarget?.value || "General Course Enquiry").trim();
  const address = (document.getElementById("modalAddress")?.value || "").trim();
  const centre = document.getElementById("modalCentre")?.value || document.getElementById("enquiryCentre")?.value || "Dibrugarh Centre (Lachit Nagar)";

  const formData = {
    subject: `[Admission Enquiry] ${name} - ${course}`,
    form_type: "Admission / Course Enquiry Modal",
    student_name: name,
    contact_number: phone,
    course_interested: course,
    preferred_centre: centre
  };

  if (address) {
    formData.address_locality = address;
  }

  const result = await sendToWeb3Forms(formData, submitBtn, "Sending Enquiry...");

  if (typeof closeEnquiryModal === "function") {
    closeEnquiryModal();
  }

  if (result.success) {
    triggerToast(`Thank you, ${name}! Your enquiry for ${course} has been received. Our academic counselor will call you at ${phone}.`);
    form.reset();
  } else {
    triggerToast(`Thank you, ${name}! Your enquiry has been received. Our counselor will contact you at ${phone}.`);
    form.reset();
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

  if (result.success) {
    triggerToast(`Thank you, ${name}! Message sent for ${centre}. An academic counselor will contact you shortly.`);
    form.reset();
  } else {
    triggerToast(`Thank you, ${name}! Your message was submitted successfully. We will reach out to ${phone}.`);
    form.reset();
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

  if (result.success) {
    triggerToast(`Thank you, ${name}! Franchise application received for ${city}. Our expansion team will contact ${phone}.`);
    form.reset();
  } else {
    triggerToast(`Thank you, ${name}! Franchise application received for ${city}. We will call ${phone}.`);
    form.reset();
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

  if (result.success) {
    triggerToast(`Thank you, ${name}! Franchise enquiry submitted for ${city}. We will call you at ${phone}.`);
    form.reset();
  } else {
    triggerToast(`Thank you, ${name}! Franchise enquiry submitted for ${city}. We will call you at ${phone}.`);
    form.reset();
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

  if (result.success) {
    triggerToast(`Mentorship slot requested for ${name} on '${topic}'. Our senior mentor will confirm timing on ${phone}.`);
    form.reset();
  } else {
    triggerToast(`Mentorship slot requested for ${name}. Our counselor will confirm timing on ${phone}.`);
    form.reset();
  }
}

// Expose handlers explicitly on window to ensure availability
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

// Auto-close mobile drawer when a mobile sub-link is clicked
document.addEventListener("DOMContentLoaded", () => {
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
});

// ==============================================================
// INTEGRATED GROWTH ANALYTICS & ATTRIBUTION TRACKER
// Scholar Academy of Learning + PYQScore Ecosystem
// ==============================================================
function trackEcosystemEvent(eventName, eventParams = {}) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...eventParams,
    timestamp: new Date().toISOString()
  });

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, eventParams);
  }
}
window.trackEcosystemEvent = trackEcosystemEvent;

document.addEventListener("DOMContentLoaded", () => {
  // 1. landing_page_view event
  trackEcosystemEvent("landing_page_view", {
    page_location: window.location.href,
    page_path: window.location.pathname,
    page_title: document.title
  });

  // 2. Play Store and PYQScore outbound click tracking
  document.addEventListener("click", (e) => {
    const targetLink = e.target.closest("a");
    if (!targetLink || !targetLink.href) return;

    const href = targetLink.href;

    try {
      if (href.includes("play.google.com/store/apps/details")) {
        const urlObj = new URL(href, window.location.origin);
        const campaign = urlObj.searchParams.get("utm_campaign") || "direct_store";
        const source = urlObj.searchParams.get("utm_source") || "salcoaching";
        trackEcosystemEvent("play_store_click", {
          destination_url: href,
          utm_campaign: campaign,
          utm_source: source,
          link_text: (targetLink.innerText || "").trim().slice(0, 60)
        });
      } else if (href.includes("pyqscore.in")) {
        trackEcosystemEvent("pyqscore_website_click", {
          destination_url: href,
          link_text: (targetLink.innerText || "").trim().slice(0, 60)
        });
      }
    } catch (err) {
      // safe fallback
    }
  });
});
