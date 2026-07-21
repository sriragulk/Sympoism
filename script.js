const API_BASE = window.location.origin;

function showToast(message, type = "info") {
  const existing = document.querySelector(".symposium-toast");
  if (existing) existing.remove();
  const toast = document.createElement("div");
  toast.className = "symposium-toast";
  const icon =
    type === "success"
      ? "check-circle"
      : type === "error"
        ? "x-circle"
        : "info-circle";
  toast.innerHTML = `<i class="bi bi-${icon}"></i><span>${message}</span>`;
  toast.style.cssText = `position:fixed;top:20px;right:20px;padding:16px 24px;border-radius:12px;color:white;font-weight:500;z-index:9999;display:flex;align-items:center;gap:10px;animation:slideIn 0.3s ease;box-shadow:0 10px 40px rgba(0,0,0,0.3);background:${type === "success" ? "#10b981" : type === "error" ? "#ef4444" : "#3b82f6"};`;
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = "slideOut 0.3s ease forwards";
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

document.getElementById("contactForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  const original = btn.innerHTML;
  btn.innerHTML = '<i class="bi bi-hourglass-split"></i> Sending...';
  btn.disabled = true;
  const data = {
    name: document.getElementById("c-name").value.trim(),
    email: document.getElementById("c-email").value.trim(),
    message: document.getElementById("c-message").value.trim(),
  };
  try {
    const res = await fetch(`${API_BASE}/api/contacts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const result = await res.json();
    if (result.success) {
      showToast("✅ Message sent! We will get back to you soon.", "success");
      e.target.reset();
    } else {
      showToast(result.error || "Failed to send message", "error");
    }
  } catch (err) {
    showToast("❌ Network error. Is the server running?", "error");
  } finally {
    btn.innerHTML = original;
    btn.disabled = false;
  }
});

document
  .getElementById("registrationForm")
  .addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    const original = btn.innerHTML;
    btn.innerHTML = '<i class="bi bi-hourglass-split"></i> Registering...';
    btn.disabled = true;
    const data = {
      full_name: document.getElementById("reg-name").value.trim(),
      email: document.getElementById("reg-email").value.trim(),
      phone: document.getElementById("reg-phone").value.trim(),
      college: document.getElementById("reg-college").value.trim(),
      department: document.getElementById("reg-dept").value.trim() || null,
      year_of_study: document.getElementById("reg-year").value || null,
      event_type: document.getElementById("reg-event").value,
      team_name: document.getElementById("reg-team").value.trim() || null,
      team_members: document.getElementById("reg-members").value.trim() || null,
      transaction_id:
        document.getElementById("reg-transaction").value.trim() || null,
    };
    try {
      const res = await fetch(`${API_BASE}/api/registrations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (result.success) {
        showToast(
          `✅ Registered! Your ID: #${result.registration_id}`,
          "success",
        );
        e.target.reset();
        setTimeout(() => {
          document.getElementById("pay-reg-id").value = result.registration_id;
          document
            .getElementById("payment")
            .scrollIntoView({ behavior: "smooth" });
        }, 1500);
      } else {
        showToast(result.error || "Registration failed", "error");
      }
    } catch (err) {
      showToast("❌ Server error. Please try again.", "error");
    } finally {
      btn.innerHTML = original;
      btn.disabled = false;
    }
  });

document.getElementById("paymentForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  const original = btn.innerHTML;
  btn.innerHTML = '<i class="bi bi-hourglass-split"></i> Processing...';
  btn.disabled = true;
  const data = {
    registration_id: document.getElementById("pay-reg-id").value || null,
    amount: parseFloat(document.getElementById("pay-amount").value),
    transaction_id: document.getElementById("pay-transaction").value.trim(),
    payment_method: document.getElementById("pay-method").value,
  };
  try {
    const res = await fetch(`${API_BASE}/api/payments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const result = await res.json();
    if (result.success) {
      showToast("✅ Payment recorded successfully!", "success");
      e.target.reset();
    } else {
      showToast(result.error || "Payment failed", "error");
    }
  } catch (err) {
    showToast("❌ Server error. Please try again.", "error");
  } finally {
    btn.innerHTML = original;
    btn.disabled = false;
  }
});

function selectEvent(eventType) {
  document.getElementById("reg-event").value = eventType;
  document.getElementById("register").scrollIntoView({ behavior: "smooth" });
  showToast(
    `Selected: ${eventType.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}`,
    "info",
  );
}

function copyUPI() {
  navigator.clipboard.writeText("symposium2026@upi").then(() => {
    showToast("📋 UPI ID copied to clipboard!", "success");
  });
}

const scrollBtn = document.getElementById("scrollTop");
window.addEventListener("scroll", () => {
  scrollBtn.classList.toggle("visible", window.scrollY > 400);
});

const revealElements = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  },
  { threshold: 0.1 },
);
revealElements.forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(30px)";
  el.style.transition = "all 0.6s ease";
  revealObserver.observe(el);
});

const navbar = document.querySelector(".navbar");
window.addEventListener("scroll", () => {
  navbar.style.boxShadow =
    window.scrollY > 50 ? "0 4px 30px rgba(0,0,0,0.3)" : "none";
});
