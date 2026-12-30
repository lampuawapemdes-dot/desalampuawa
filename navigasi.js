(function () {
  const target = document.getElementById("navigasi");
  const daftarMenu =
    typeof DATA_NAVIGASI !== "undefined" ? DATA_NAVIGASI : null;

  if (!target || !Array.isArray(daftarMenu)) {
    console.warn("Navigasi gagal dimuat: cek #navigasi atau DATA_NAVIGASI.");
    return;
  }

  const rawFile = (
    window.location.pathname.split("/").pop() || "index.html"
  ).toLowerCase();
  const currentFile = rawFile === "" ? "index.html" : rawFile;

  function isSamePage(href) {
    if (!href) return false;
    const base = href.split("#")[0].toLowerCase();
    if (!base) return false;
    return (base === "index.html" ? "index.html" : base) === currentFile;
  }

  const nav = document.createElement("nav");
  nav.className = "desa-nav";
  nav.setAttribute("aria-label", "Navigasi Utama");

  const ul = document.createElement("ul");
  ul.className = "desa-nav-list";

  function closeAllDropdowns(exceptItem = null) {
    ul.querySelectorAll(".desa-nav-item.is-open").forEach((other) => {
      if (other !== exceptItem) {
        other.classList.remove("is-open");
        const otherBtn = other.querySelector(".desa-nav-trigger");
        if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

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
        closeAllDropdowns(open ? li : null);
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
  const headerEl = document.querySelector("header");
  const headerInner = document.querySelector("header .header-inner");
  let setDrawer = () => {};

  if (headerInner) {
    let backdrop = document.getElementById("desaNavBackdrop");
    if (!backdrop) {
      backdrop = document.createElement("div");
      backdrop.id = "desaNavBackdrop";
      backdrop.className = "desa-nav-backdrop";
      backdrop.setAttribute("aria-hidden", "true");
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
      toggleBtn.setAttribute("aria-controls", "navigasi");
      toggleBtn.innerHTML = "&#9776;";
      headerInner.appendChild(toggleBtn);
    }

    target.querySelectorAll(".desa-nav-close-btn").forEach((el) => el.remove());
    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "desa-nav-close-btn";
    closeBtn.setAttribute("aria-label", "Tutup menu navigasi");
    closeBtn.innerHTML = "&times;";
    target.prepend(closeBtn);

    const syncDrawerA11y = (isOpen) => {
      if (window.innerWidth <= 768) {
        target.setAttribute("aria-hidden", String(!isOpen));
      } else {
        target.removeAttribute("aria-hidden");
      }
    };

    setDrawer = (open) => {
      const isOpen = Boolean(open);
      target.classList.toggle("is-open", isOpen);
      backdrop.classList.toggle("is-open", isOpen);
      document.body.classList.toggle("nav-drawer-open", isOpen);
      if (headerEl) headerEl.classList.toggle("nav-drawer-open", isOpen);
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
      toggleBtn.setAttribute(
        "aria-label",
        isOpen ? "Tutup menu navigasi" : "Buka menu navigasi",
      );
      toggleBtn.innerHTML = isOpen ? "&times;" : "&#9776;";
      document.body.style.overflow = isOpen ? "hidden" : "";
      syncDrawerA11y(isOpen);
      if (!isOpen) closeAllDropdowns();
    };

    setDrawer(false);

    toggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !target.classList.contains("is-open");
      setDrawer(willOpen);
      if (willOpen) closeBtn.focus();
    });

    closeBtn.addEventListener("click", () => {
      setDrawer(false);
      toggleBtn.focus();
    });

    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) {
        setDrawer(false);
        toggleBtn.focus();
      }
    });

    nav.addEventListener("click", (e) => {
      const link = e.target.closest("a");
      if (
        link &&
        link.getAttribute("href") &&
        link.getAttribute("href") !== "#"
      ) {
        setDrawer(false);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 768) {
        if (target.classList.contains("is-open")) {
          setDrawer(false);
        } else {
          target.removeAttribute("aria-hidden");
          document.body.classList.remove("nav-drawer-open");
        }
      } else {
        syncDrawerA11y(target.classList.contains("is-open"));
      }
    });
  }

  document.addEventListener("click", (e) => {
    if (!nav.contains(e.target) && !target.contains(e.target)) {
      closeAllDropdowns();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      setDrawer(false);
      closeAllDropdowns();
    }
  });
})();
