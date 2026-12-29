(() => {
  document.documentElement.classList.add("js");

  const header = document.querySelector("#site-header");
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#main-nav");

  const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 28);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const open = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!open));
      navigation.classList.toggle("is-open", !open);
    });
    navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
      menuButton.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
    }));
  }

  const revealItems = [...document.querySelectorAll(".reveal")];
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  const lightbox = document.querySelector("#lightbox");
  const lightboxImage = lightbox?.querySelector("img");
  const lightboxCaption = lightbox?.querySelector("p");
  const closeLightbox = () => lightbox?.open && lightbox.close();
  document.querySelectorAll("[data-lightbox]").forEach((trigger) => trigger.addEventListener("click", () => {
    if (!lightbox || !lightboxImage || !lightboxCaption) return;
    lightboxImage.src = trigger.dataset.lightbox;
    lightboxImage.alt = trigger.dataset.caption || "Mega Safe Security Services Sdn Bhd media";
    lightboxCaption.textContent = trigger.dataset.caption || "";
    lightbox.showModal();
  }));
  lightbox?.querySelector(".lightbox-close")?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (event) => { if (event.target === lightbox) closeLightbox(); });

  const quotationForm = document.querySelector("#quotation-form");
  const formMessage = quotationForm?.querySelector(".form-message");
  const collectFields = () => {
    const data = new FormData(quotationForm);
    const selected = (name) => data.getAll(name).filter(Boolean).join(", ") || "-";
    const value = (name) => String(data.get(name) || "").trim() || "-";
    return [
      ["Nama penuh / PIC", value("name")], ["Syarikat / organisasi", value("company")],
      ["Telefon", value("phone")], ["E-mel", value("email")], ["Jenis premis", value("premises")],
      ["Alamat penuh lokasi", value("location")], ["Risiko / keperluan kawalan", value("risks")],
      ["Jenis khidmat", selected("service")], ["Bilangan pengawal setiap syif", value("guards")],
      ["Waktu operasi", value("schedule")], ["Hari bertugas", value("days")],
      ["Tarikh mula bertugas", value("startDate")], ["Tempoh kontrak", value("contract")],
      ["Kriteria jantina pengawal", value("guardGender")], ["Bahasa", value("languages")],
      ["Kemahiran khusus", value("skills")], ["Kemudahan sedia ada", selected("facilities")],
      ["Kemudahan lain", value("otherFacilities")], ["Nama PIC", value("picName")],
      ["Jawatan PIC", value("picPosition")], ["Lawatan tapak diperlukan", value("surveyNeeded")],
      ["Tarikh cadangan lawatan tapak", value("surveyDate")], ["Masa cadangan lawatan tapak", value("surveyTime")]
    ];
  };
  const buildMessage = () => {
    const fields = collectFields();
    const groups = [
      ["01 · MAKLUMAT PELANGGAN & PREMIS", fields.slice(0, 7)],
      ["02 · KEPERLUAN PERKHIDMATAN & JADUAL", fields.slice(7, 13)],
      ["03 · KEMUDAHAN & KRITERIA TAMBAHAN", fields.slice(13, 18)],
      ["04 · LAWATAN TAPAK (SITE SURVEY) & RUJUKAN", fields.slice(18)]
    ];
    return ["PERMOHONAN PROPOSAL & SEBUT HARGA — MEGA SAFE SECURITY SERVICES SDN BHD", "",
      ...groups.flatMap(([heading, items]) => [heading, ...items.map(([label, value]) => `${label}: ${value}`), ""])
    ].join("\n");
  };
  const hasService = () => Boolean(quotationForm?.querySelector('input[name="service"]:checked'));
  quotationForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!quotationForm.reportValidity()) return;
    if (!hasService()) { formMessage.textContent = "Sila pilih sekurang-kurangnya satu jenis khidmat."; return; }
    const url = `https://wa.me/60109142789?text=${encodeURIComponent(buildMessage())}`;
    if (formMessage) formMessage.textContent = "WhatsApp dibuka dengan butiran permohonan anda. Sila semak mesej sebelum menghantarnya.";
    window.open(url, "_blank", "noopener");
  });
  document.querySelector("#send-email")?.addEventListener("click", () => {
    if (!quotationForm?.reportValidity()) return;
    if (!hasService()) { formMessage.textContent = "Sila pilih sekurang-kurangnya satu jenis khidmat."; return; }
    const subject = "Permohonan Proposal & Sebut Harga — Mega Safe Security Services";
    const body = buildMessage() + "\n\nTerima kasih kerana menghubungi Mega Safe Security Services Sdn Bhd.";
    const mailto = `mailto:mymegasafe.security@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    if (formMessage) formMessage.textContent = "Aplikasi e-mel dibuka dengan butiran permohonan anda.";
    window.location.href = mailto;
  });
})();
// Compact corporate navigation: detailed pages stay out of the homepage layout.
(() => {
  const toggle = document.querySelector('.explore-toggle');
  const panel = document.querySelector('#explore-panel');
  if (!toggle || !panel) return;
  const set = open => {
    toggle.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
    document.body.classList.toggle('drawer-open', open);
  };
  const close = () => { if (!panel.hidden) { set(false); toggle.focus(); } };
  toggle.addEventListener('click', () => { set(panel.hidden); if (!panel.hidden) panel.querySelector('button, a').focus(); });
  panel.querySelector('.drawer-close')?.addEventListener('click', close);
  panel.querySelectorAll('a').forEach(link => link.addEventListener('click', () => set(false)));
  document.addEventListener('click', e => { if (!panel.hidden && !panel.contains(e.target) && !toggle.contains(e.target)) set(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
})();

// Interactive 3D Mega Safe Security Services Sdn Bhd emblem: rotates only while the visitor drags it.
(() => {
  const emblem = document.querySelector('.hero-emblem');
  const logo = emblem?.querySelector('img');
  if (!emblem || !logo) return;
  let activePointer = null;
  let lastX = 0;
  let lastY = 0;
  let rotateY = 0;
  let rotateX = 0;
  const render = () => {
    logo.style.transform = `translateZ(24px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };
  emblem.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    activePointer = event.pointerId;
    lastX = event.clientX;
    lastY = event.clientY;
    emblem.classList.add('is-dragging');
    emblem.setPointerCapture(event.pointerId);
  });
  emblem.addEventListener('pointermove', (event) => {
    if (activePointer !== event.pointerId) return;
    rotateY += (event.clientX - lastX) * 0.72;
    rotateX -= (event.clientY - lastY) * 0.48;
    rotateX = Math.max(-24, Math.min(24, rotateX));
    lastX = event.clientX;
    lastY = event.clientY;
    render();
  });
  const stop = (event) => {
    if (activePointer !== event.pointerId) return;
    activePointer = null;
    emblem.classList.remove('is-dragging');
  };
  emblem.addEventListener('pointerup', stop);
  emblem.addEventListener('pointercancel', stop);
  emblem.addEventListener('lostpointercapture', () => {
    activePointer = null;
    emblem.classList.remove('is-dragging');
  });
})();


// Lightweight pointer-following 3D tilt for the sector cards (disabled on touch/reduced motion).
(() => {
  const cards = document.querySelectorAll("[data-tilt]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (reduceMotion || !finePointer || !cards.length) return;
  cards.forEach((card) => {
    let frame = 0;
    const move = (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      const rotateY = (x - .5) * 14;
      const rotateX = (.5 - y) * 14;
      card.style.setProperty("--rx", rotateX.toFixed(2) + "deg");
      card.style.setProperty("--ry", rotateY.toFixed(2) + "deg");
      card.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
      card.style.setProperty("--my", (y * 100).toFixed(1) + "%");
    };
    const reset = () => {
      cancelAnimationFrame(frame);
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
      card.style.setProperty("--mx", "50%");
      card.style.setProperty("--my", "50%");
    };
    card.addEventListener("pointermove", (event) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => move(event));
    }, { passive: true });
    card.addEventListener("pointerleave", reset);
    card.addEventListener("blur", reset, true);
  });
})();

// Hero spotlight.
(() => {
  const hero = document.querySelector('.hero');
  hero?.addEventListener('pointermove', e => {
    const box = hero.getBoundingClientRect();
    hero.style.setProperty('--mx', `${e.clientX - box.left}px`);
    hero.style.setProperty('--my', `${e.clientY - box.top}px`);
  }, { passive: true });
})();

// Ripple from the point of press.
document.addEventListener('pointerdown', event => {
  const target = event.target.closest('.button, .header-cta, .contact-actions a, #ferris-root button:not([data-gondola])');
  if (!target) return;
  const box = target.getBoundingClientRect();
  const dot = document.createElement('span');
  dot.className = 'ripple';
  dot.setAttribute('aria-hidden', 'true');
  dot.style.left = `${event.clientX - box.left}px`;
  dot.style.top = `${event.clientY - box.top}px`;
  target.append(dot);
  setTimeout(() => dot.remove(), 500);
});
