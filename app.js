(function () {
  const nav = document.getElementById("nav");
  const toggle = document.getElementById("nav-toggle");

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", isOpen);
  });

  document.querySelectorAll('.nav a').forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.textContent = "Mengirim…";
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (res.ok) {
        status.textContent = "Terima kasih — pesan sudah terkirim.";
        form.reset();
      } else {
        throw new Error("tidak berhasil");
      }
    } catch (err) {
      status.textContent = "Gagal mengirim (token/ender belum disetel).";
    }
  });
})();
