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
      ul.querySelectorAll(".desa-nav-item.is-open").forEach((item) => {
        item.classList.remove("is-open");
        const btn = item.querySelector(".desa-nav-trigger");
        if (btn) btn.setAttribute("aria-expanded", "false");
      });
    }
  });
})();
