// Mobile navigation drawer
(function () {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("open", !expanded);
    });
  }

  // Copy-to-clipboard buttons for company registration numbers
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        const prev = btn.textContent;
        btn.textContent = "Copied";
        btn.classList.add("copied");
        setTimeout(() => {
          btn.textContent = prev;
          btn.classList.remove("copied");
        }, 1600);
      } catch {
        // Clipboard API unavailable in non-secure context
      }
    });
  });

  // Subtle scroll-reveal
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && items.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    items.forEach((el) => observer.observe(el));
  } else {
    items.forEach((el) => el.classList.add("is-visible"));
  }
})();

// Apps directory filter & search
(function() {
      const buttons = document.querySelectorAll('.filter-btn');
      const search = document.getElementById('appSearch');
      const items = document.querySelectorAll('.app-item');
      let activeCluster = 'All';
      function apply() {
        const q = (search.value || '').trim().toLowerCase();
        items.forEach(el => {
          const matchCluster = activeCluster === 'All' || el.dataset.cluster === activeCluster;
          const matchText = !q || el.dataset.search.includes(q);
          el.style.display = (matchCluster && matchText) ? '' : 'none';
        });
      }
      buttons.forEach(btn => {
        btn.addEventListener('click', () => {
          activeCluster = btn.dataset.cluster;
          buttons.forEach(b => {
            b.classList.toggle('btn-primary', b === btn);
            b.classList.toggle('btn-secondary', b !== btn);
          });
          apply();
        });
      });
      search.addEventListener('input', apply);
    })();
