(() => {
  "use strict";

  const root = document.documentElement;
  const select = (selector) => document.querySelector(selector);
  const all = (selector) => Array.from(document.querySelectorAll(selector));
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const systemDark = matchMedia("(prefers-color-scheme: dark)");
  const pointer = matchMedia("(hover: hover) and (pointer: fine)");
  const toggle = select("#theme-toggle");
  const copyButton = select("#copy");
  const copyLabel = copyButton.querySelector("span");
  const status = select("#status");
  let shareUrl = select("[data-short]").href;
  let feedbackTimer = 0;
  let changingTheme = false;

  function darkTheme() {
    return root.dataset.theme ? root.dataset.theme === "dark" : systemDark.matches;
  }

  function syncThemeButton() {
    toggle.setAttribute("aria-pressed", String(darkTheme()));
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;
    try { localStorage.setItem("examdock-theme", theme); } catch {}
    syncThemeButton();
  }

  function listenMedia(query, listener) {
    if (query.addEventListener) query.addEventListener("change", listener);
    else if (query.addListener) query.addListener(listener);
  }

  toggle.hidden = false;
  syncThemeButton();
  listenMedia(systemDark, syncThemeButton);

  async function switchTheme() {
    if (changingTheme) return;
    const next = darkTheme() ? "light" : "dark";
    const canReveal = !motion.matches && typeof document.startViewTransition === "function" &&
      typeof root.animate === "function" && typeof CSS !== "undefined" &&
      CSS.supports("clip-path", "circle(10px at 10px 10px)") &&
      CSS.supports("selector(::view-transition-new(root))");

    if (!canReveal) {
      applyTheme(next);
      if (!motion.matches) {
        const main = select("main");
        main.classList.remove("theme-fade");
        requestAnimationFrame(() => {
          main.classList.add("theme-fade");
          main.addEventListener("animationend", () => main.classList.remove("theme-fade"), { once: true });
        });
      }
      return;
    }

    const bounds = toggle.getBoundingClientRect();
    const x = bounds.left + bounds.width / 2;
    const y = bounds.top + bounds.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    changingTheme = true;
    try {
      const transition = document.startViewTransition(() => applyTheme(next));
      await transition.ready;
      const animation = root.animate(
        { clipPath: ["circle(0px at " + x + "px " + y + "px)", "circle(" + radius + "px at " + x + "px " + y + "px)"] },
        { duration: 370, easing: "ease-out", pseudoElement: "::view-transition-new(root)" }
      );
      await animation.finished;
      await transition.finished;
    } catch {
      applyTheme(next);
    } finally {
      changingTheme = false;
    }
  }

  toggle.addEventListener("click", switchTheme);

  function announce(message) {
    status.textContent = message;
  }

  async function copyLink() {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        const field = document.createElement("textarea");
        field.value = shareUrl;
        field.readOnly = true;
        field.className = "sr-only";
        const previous = document.activeElement;
        document.body.appendChild(field);
        try {
          field.select();
          if (!document.execCommand("copy")) throw new Error("Copy unavailable");
        } finally {
          field.remove();
          if (previous && typeof previous.focus === "function") previous.focus();
        }
      }
      clearTimeout(feedbackTimer);
      copyLabel.textContent = "Copied";
      announce("ExamDock link copied.");
      feedbackTimer = setTimeout(() => { copyLabel.textContent = "Copy link"; }, 2200);
    } catch {
      clearTimeout(feedbackTimer);
      copyLabel.textContent = "Copy link";
      announce("Could not copy the link. Open or copy the short link in the download section.");
      select(".copy-field a").focus();
    }
  }

  async function share() {
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: "ExamDock for Android", url: shareUrl });
        return;
      } catch (error) {
        if (error && error.name === "AbortError") return;
      }
    }
    await copyLink();
  }

  for (const control of all("#share, [data-share]")) {
    control.hidden = false;
    control.addEventListener("click", share);
  }
  copyButton.hidden = false;
  copyButton.addEventListener("click", copyLink);

  const screenPicker = select(".preview-switch");
  const screenButtons = all("[data-screen]");
  screenPicker.hidden = false;
  for (const button of screenButtons) {
    button.addEventListener("click", () => {
      for (const option of screenButtons) {
        const active = button === option;
        option.setAttribute("aria-pressed", String(active));
        document.getElementById(option.getAttribute("aria-controls")).hidden = !active;
      }
    });
  }

  function observePage() {
    if (!("IntersectionObserver" in window)) return;
    const top = select("#top");
    new IntersectionObserver(([entry]) => {
      root.classList.toggle("is-scrolled", !entry.isIntersecting);
    }).observe(top);

    const ticker = select(".ticker");
    new IntersectionObserver(([entry]) => {
      ticker.classList.toggle("is-in-view", entry.isIntersecting);
    }).observe(ticker);

    if (motion.matches) return;
    const reveal = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-revealed");
        reveal.unobserve(entry.target);
      }
    }, { threshold: 0.12 });
    all("[data-reveal]").forEach((section) => reveal.observe(section));
  }

  function track(element, target, properties) {
    let frame = 0;
    let point;
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      for (const property of Object.keys(properties)) target.style.removeProperty(property);
    };

    element.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse" || motion.matches || !pointer.matches) return;
      point = { x: event.clientX, y: event.clientY };
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const bounds = element.getBoundingClientRect();
        for (const [property, calculate] of Object.entries(properties)) {
          target.style.setProperty(property, calculate(point, bounds));
        }
      });
    }, { passive: true });

    element.addEventListener("pointerleave", reset);
    listenMedia(motion, reset);
    listenMedia(pointer, reset);
  }

  if ("PointerEvent" in window && pointer.matches) {
    const visual = select(".hero-visual");
    track(visual, visual.querySelector(".device-angle"), {
      "--rx": (point, bounds) => (0.5 - (point.y - bounds.top) / bounds.height) * 10 + "deg",
      "--ry": (point, bounds) => ((point.x - bounds.left) / bounds.width - 0.5) * 12 + "deg"
    });

    const magnetic = select(".magnetic");
    track(magnetic, magnetic, {
      "--mx": (point, bounds) => Math.max(-4, Math.min(4, (point.x - bounds.left - bounds.width / 2) * 0.05)) + "px",
      "--my": (point, bounds) => Math.max(-3, Math.min(3, (point.y - bounds.top - bounds.height / 2) * 0.09)) + "px"
    });

    for (const card of all("[data-spotlight]")) {
      track(card, card, {
        "--sx": (point, bounds) => point.x - bounds.left + "px",
        "--sy": (point, bounds) => point.y - bounds.top + "px"
      });
    }
  }

  for (const item of all(".faq-list details")) {
    item.addEventListener("toggle", () => {
      if (!item.open) return;
      for (const other of all(".faq-list details[open]")) {
        if (other !== item) other.open = false;
      }
    });
  }

  function checkedUrl(value, hostname, pathname) {
    if (typeof value !== "string") throw new Error("Invalid release URL");
    const url = new URL(value);
    if (url.protocol !== "https:" || url.hostname !== hostname || url.port ||
      url.username || url.password || url.pathname !== pathname) {
      throw new Error("Invalid release URL");
    }
    return url;
  }

  function validateRelease(data) {
    if (!data || typeof data.version !== "string" || !/^\d+\.\d+\.\d+$/.test(data.version) ||
      typeof data.minAndroid !== "string" || !/^\d+(\.\d+)?\+?$/.test(data.minAndroid) ||
      typeof data.releaseDate !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(data.releaseDate) ||
      !Array.isArray(data.whatsNew) || !data.whatsNew.length || data.whatsNew.length > 12 ||
      !data.whatsNew.every(item => item && ["group", "title", "text"].every(key =>
        typeof item[key] === "string" && item[key].trim() && item[key].length <= 400
      ))) {
      throw new Error("Invalid release data");
    }

    const play = checkedUrl(data.playUrl, "play.google.com", "/store/apps/details");
    if (play.searchParams.get("id") !== "com.examdock.app") throw new Error("Unexpected app");
    checkedUrl(data.shortUrl, "app.examdock.in", "/play");
    return data;
  }

  function releasePanels(items) {
    const groups = new Map();
    for (const item of items) {
      if (!groups.has(item.group)) groups.set(item.group, []);
      groups.get(item.group).push(item);
    }

    const fragment = document.createDocumentFragment();
    for (const [group, entries] of groups) {
      const panel = document.createElement("article");
      panel.className = "release-panel";
      const heading = document.createElement("h3");
      heading.textContent = group;
      panel.appendChild(heading);

      for (const entry of entries) {
        const item = document.createElement("div");
        item.className = "release-entry";
        const title = document.createElement("h4");
        title.textContent = entry.title;
        const text = document.createElement("p");
        text.textContent = entry.text;
        item.appendChild(title);
        item.appendChild(text);
        panel.appendChild(item);
      }
      fragment.appendChild(panel);
    }
    return fragment;
  }

  function releaseText(item) {
    return [item.group, item.title, item.text].map(value => value.trim()).join("\n");
  }

  function applyRelease(release) {
    const currentItems = all("#release-items .release-entry").map(entry => ({
      group: entry.parentElement.querySelector("h3").textContent,
      title: entry.querySelector("h4").textContent,
      text: entry.querySelector("p").textContent
    }));
    if (currentItems.map(releaseText).join("\n") !== release.whatsNew.map(releaseText).join("\n")) {
      const host = select("#release-items");
      host.textContent = "";
      host.appendChild(releasePanels(release.whatsNew));
    }

    for (const node of all("[data-version]")) node.textContent = "v" + release.version;
    for (const node of all("[data-android]")) node.textContent = release.minAndroid;
    for (const link of all("[data-play]")) link.href = release.playUrl;
    shareUrl = release.shortUrl;
    for (const link of all("[data-short]")) {
      link.href = shareUrl;
      link.textContent = shareUrl.replace(/^https:\/\//, "");
    }

    const schema = select("#app-schema");
    const software = JSON.parse(schema.textContent);
    software.softwareVersion = release.version;
    software.operatingSystem = "Android " + release.minAndroid;
    software.downloadUrl = release.playUrl;
    software.dateModified = release.releaseDate;
    schema.textContent = JSON.stringify(software);
  }

  async function loadRelease() {
    try {
      const response = await fetch("./release.json", { cache: "no-cache" });
      if (!response.ok) return;
      applyRelease(validateRelease(await response.json()));
    } catch {
      // The HTML already contains the release information and working links.
    }
  }

  observePage();
  if (typeof fetch === "function") void loadRelease();
})();
