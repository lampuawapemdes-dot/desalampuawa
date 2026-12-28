(function () {
  const target = document.getElementById("navigasi");
  const daftarMenu =
    typeof DATA_NAVIGASI !== "undefined" ? DATA_NAVIGASI : null;

  if (!target || !Array.isArray(daftarMenu)) {
    console.warn("Navigasi gagal dimuat: cek #navigasi atau DATA_NAVIGASI.");
    return;
  }

  const currentFile = (
    window.location.pathname.split("/").pop() || "index.html"
  ).toLowerCase();

  function isSamePage(href) {
    if (!href) return false;
    return href.split("#")[0].toLowerCase() === currentFile;
  }

  const nav = document.createElement("nav");
  nav.className = "desa-nav";
  nav.setAttribute("aria-label", "Navigasi Utama");

  const ul = document.createElement("ul");
  ul.className = "desa-nav-list";

  daftarMenu.forEach((menu) => {
    const li = document.createElement("li");
    li.className = "desa-nav-item";

    const hasSub = Array.isArray(menu.items) && menu.items.length > 0;

    if (!hasSub) {
      const a = document.createElement("a");
      a.href = menu.href || "#";
      a.textContent = menu.label;
      a.className =
        "desa-nav-link" + (isSamePage(menu.href) ? " is-active" : "");
      li.appendChild(a);
    } else {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "desa-nav-trigger";
      btn.setAttribute("aria-expanded", "false");
      btn.innerHTML = `${menu.label} <span aria-hidden="true">▾</span>`;

      const panel = document.createElement("div");
      panel.className = "desa-nav-dropdown";

      menu.items.forEach((sub) => {
        const a = document.createElement("a");
        a.href = sub.href;
        a.textContent = sub.label;
        a.className =
          "desa-nav-sublink" + (isSamePage(sub.href) ? " is-active" : "");
        panel.appendChild(a);
      });

      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const open = li.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", String(open));

        ul.querySelectorAll(".desa-nav-item.is-open").forEach((other) => {
          if (other !== li) {
            other.classList.remove("is-open");
            const otherBtn = other.querySelector(".desa-nav-trigger");
            if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
          }
        });
      });

      li.appendChild(btn);
      li.appendChild(panel);
    }

    ul.appendChild(li);
  });

  nav.appendChild(ul);
  target.innerHTML = "";
  target.appendChild(nav);

  // --- Slide-over Drawer untuk Mobile ---
  const headerInner = document.querySelector("header .header-inner");
  let setDrawer = () => {};

  if (headerInner) {
    let backdrop = document.getElementById("desaNavBackdrop");
    if (!backdrop) {
      backdrop = document.createElement("div");
      backdrop.id = "desaNavBackdrop";
      backdrop.className = "desa-nav-backdrop";
      document.body.appendChild(backdrop);
    }

    let toggleBtn = document.getElementById("desaNavToggle");
    if (!toggleBtn) {
      toggleBtn = document.createElement("button");
      toggleBtn.type = "button";
      toggleBtn.id = "desaNavToggle";
      toggleBtn.className = "desa-nav-toggle";
      toggleBtn.setAttribute("aria-label", "Buka menu navigasi");
      toggleBtn.setAttribute("aria-expanded", "false");
      toggleBtn.innerHTML = "&#9776;";
      headerInner.appendChild(toggleBtn);
    }

    let closeBtn = target.querySelector(".desa-nav-close-btn");
    if (!closeBtn) {
      closeBtn = document.createElement("button");
      closeBtn.type = "button";
      closeBtn.className = "desa-nav-close-btn";
      closeBtn.setAttribute("aria-label", "Tutup menu navigasi");
      closeBtn.innerHTML = "&times;";
      target.prepend(closeBtn);
    }

    setDrawer = (open) => {
      target.classList.toggle("is-open", open);
      backdrop.classList.toggle("is-open", open);
      toggleBtn.setAttribute("aria-expanded", String(open));
      toggleBtn.innerHTML = open ? "&times;" : "&#9776;";
      document.body.style.overflow = open ? "hidden" : "";
    };

    toggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      setDrawer(!target.classList.contains("is-open"));
    });

    closeBtn.addEventListener("click", () => setDrawer(false));
    backdrop.addEventListener("click", () => setDrawer(false));

    nav.addEventListener("click", (e) => {
      const link = e.target.closest("a");
      if (link && link.getAttribute("href")) {
        setDrawer(false);
      }
    });
  }

  document.addEventListener("click", (e) => {
    if (!nav.contains(e.target)) {
      ul.querySelectorAll(".desa-nav-item.is-open").forEach((item) => {
        item.classList.remove("is-open");
        const btn = item.querySelector(".desa-nav-trigger");
        if (btn) btn.setAttribute("aria-expanded", "false");
      });
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      setDrawer(false);
      ul.querySelectorAll(".desa-nav-item.is-open").forEach((item) => {
        item.classList.remove("is-open");
        const btn = item.querySelector(".desa-nav-trigger");
        if (btn) btn.setAttribute("aria-expanded", "false");
      });
    }
  });
})();
