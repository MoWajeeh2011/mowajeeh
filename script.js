/* ================= FORMSPREE CONTACT FORM ================= */

const form = document.getElementById("contact-form");
const statusText = document.getElementById("status");

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    statusText.textContent = "Sending...";
    statusText.style.color = "#9bb8c9";

    try {
      const response = await fetch(form.action, {
        method: form.method,
        body: new FormData(form),
        headers: {
          "Accept": "application/json"
        }
      });

      if (response.ok) {
        statusText.textContent = "Message sent successfully ✔";
        statusText.style.color = "lime";
        form.reset();
      } else {
        throw new Error("Formspree error");
      }
    } catch (error) {
      statusText.textContent = "Error sending message ❌";
      statusText.style.color = "red";
    }
  });
}

/* ================= ESCAPE LOGO ================= */

const logo = document.getElementById("escapeLogo");

let escapeEnabled = false;
let moving = false;

if (logo) {
  // أول ضغطة: تفعيل الهروب
  logo.addEventListener("click", () => {
    escapeEnabled = true;
  });

  // بعد التفعيل: يهرب عند الاقتراب
  logo.addEventListener("mouseenter", () => {
    if (!escapeEnabled || moving) return;

    moving = true;

    const padding = 40;
    const maxX = window.innerWidth - logo.offsetWidth - padding;
    const maxY = window.innerHeight - logo.offsetHeight - padding;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    logo.style.position = "fixed";
    logo.style.left = `${x}px`;
    logo.style.top = `${y}px`;
    logo.style.transition = "all 0.35s ease";

    setTimeout(() => {
      moving = false;
    }, 350);
  });
}
