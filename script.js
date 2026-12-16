// Tab switching
const panels = document.querySelectorAll(".panel");
const tabLinks = document.querySelectorAll(".tabs a");
const nav = document.querySelector(".tabs");
const toggle = document.querySelector(".menu-toggle");

function showTab(id) {
  if (!document.getElementById(id) || !document.getElementById(id).classList.contains("panel")) {
    id = "home";
  }
  panels.forEach((p) => (p.hidden = p.id !== id));
  tabLinks.forEach((a) => a.classList.toggle("active", a.dataset.tab === id));
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
  window.scrollTo({ top: 0 });
}

window.addEventListener("hashchange", () => showTab(location.hash.slice(1)));
showTab(location.hash.slice(1));

toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});

// Forms: send through FormSubmit without leaving the page
document.querySelectorAll(".fs-form").forEach((form) => {
  const status = form.querySelector(".form-status");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const button = form.querySelector("button");
    button.disabled = true;
    status.textContent = "Sending...";

    try {
      const res = await fetch(form.action.replace("formsubmit.co/", "formsubmit.co/ajax/"), {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === "false" || data.success === false) {
        throw new Error(data.message || "Request failed");
      }
      form.reset();
      status.textContent = form.classList.contains("join-form")
        ? "Thanks for signing up! We'll email you with the details of an upcoming call."
        : "Thank you! Your information has been sent.";
    } catch (err) {
      status.textContent = /activat/i.test(err.message)
        ? "Almost there! This form is waiting to be activated by the site owner. Please try again soon."
        : "Sorry, something went wrong. Please try again later.";
      console.warn("Form submission failed:", err.message);
    } finally {
      button.disabled = false;
    }
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
