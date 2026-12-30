// Desktop hover, keyboard activation, and taps share one preview state.
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

document.querySelectorAll(".paper").forEach((paper) => {
  const button = paper.querySelector(".preview");
  if (!button) return;
  const [cover, alternate] = button.children;
  const video = button.querySelector("video");

  function showAlternate(on) {
    button.setAttribute("aria-pressed", String(on));
    cover.setAttribute("aria-hidden", String(on));
    alternate.setAttribute("aria-hidden", String(!on));
    if (!video) return;
    if (on) {
      video.play().catch(() => {
        if (video.paused) showAlternate(false);
      });
    } else {
      video.pause();
    }
  }

  paper.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse" && !reduceMotion.matches) showAlternate(true);
  });
  paper.addEventListener("pointerleave", (event) => {
    if (event.pointerType === "mouse") showAlternate(false);
  });
  button.addEventListener("click", () => showAlternate(button.getAttribute("aria-pressed") !== "true"));
  button.addEventListener("blur", () => showAlternate(false));
  button.addEventListener("keydown", (event) => {
    if (event.key === "Escape") showAlternate(false);
  });
  if (video) {
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) showAlternate(false);
    });
  }
});

document.querySelectorAll(".citation").forEach((citation) => {
  const button = citation.querySelector(".copy");
  const code = citation.querySelector("code");
  button.hidden = false;
  let timer;
  button.addEventListener("click", async () => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(code.textContent);
      button.textContent = "Copied";
    } catch {
      // Some browsers disable clipboard access for local files.
      const selection = window.getSelection();
      selection.selectAllChildren(code);
      button.textContent = "Citation selected. Use your device’s Copy command.";
    }
    timer = setTimeout(() => {
      button.textContent = "Copy BibTeX";
    }, 3000);
  });
});

// Each topic searches the full catalog. The selected view is the landing page.
const list = document.querySelector("#papers");
const papers = Array.from(list.children);
const controls = document.querySelector(".controls");
const topics = controls.querySelectorAll("[data-topic]");
const input = controls.querySelector("input");
const order = controls.querySelector("select");
const results = document.querySelector(".results");
const clear = results.querySelector("button");
const contribution = document.querySelector(".notes span");
const archivePage = !!document.querySelector(".publication-page");
const defaultTopic = archivePage ? "all" : "selected";
const heading = document.querySelector("#research");
const normalize = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
const searchable = papers.map((paper) =>
  normalize(
    [
      ...["h3", ".authors", ".venue", ".description"].map((sel) => paper.querySelector(sel).textContent),
      paper.dataset.topics,
      paper.id,
      paper.dataset.keywords || "",
    ].join(" ")
  )
);
let topic = defaultTopic;

function filterPapers() {
  const query = normalize(input.value);
  const words = query.split(/\s+/);
  const searching = query.length > 0;
  let count = 0;
  let starred = false;
  papers.forEach((paper, i) => {
    const inScope =
      topic === "selected" ? searching || paper.hasAttribute("data-featured") : topic === "all" || paper.dataset.topics.split(" ").includes(topic);
    paper.hidden = !inScope || !words.every((word) => searchable[i].includes(word));
    if (paper.hidden) {
      paper.querySelector("video")?.pause();
    } else {
      ++count;
      if (paper.querySelector("sup")) starred = true;
    }
  });
  if (!archivePage) {
    heading.textContent = topic === "selected" && !searching ? "Selected Research Papers" : "Research Papers";
  }
  topics.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.topic === topic && !(topic === "selected" && searching))));
  results.hidden = topic === defaultTopic && !searching;
  results.querySelector("span").textContent = count ? count + (count === 1 ? " paper" : " papers") : "No papers match your search.";
  contribution.hidden = !starred;
}

function changeTopic(next, clearSearch = false) {
  topic = next;
  if (clearSearch) input.value = "";
  filterPapers();
}
// Stable fragment links let a reader bookmark a research area.
const topicLinks = new Map([
  [defaultTopic, "#research"],
  ["generation", "#generation"],
  ["3d", "#3d-vision"],
  ["restoration", "#restoration"],
  ["perception", "#perception"],
]);
function rememberTopic() {
  const hash = topicLinks.get(topic);
  if (location.hash !== hash) {
    try {
      history.replaceState(history.state, "", hash);
    } catch {
      /* Some local file viewers restrict history updates. */
    }
  }
}
topics.forEach((button) =>
  button.addEventListener("click", () => {
    changeTopic(button.dataset.topic, true);
    rememberTopic();
  })
);
input.addEventListener("input", () => {
  filterPapers();
  rememberTopic();
});
clear.addEventListener("click", () => {
  changeTopic(defaultTopic, true);
  rememberTopic();
  input.focus({ preventScroll: true });
});
function sortPapers() {
  const direction = order.value === "oldest" ? 1 : -1;
  papers
    .slice()
    .sort((a, b) => (a.dataset.year - b.dataset.year) * direction)
    .forEach((paper) => list.append(paper));
}
order.addEventListener("change", sortPapers);
controls.hidden = false;
if (order.value !== "newest") sortPapers();

const moreProjects = document.querySelector("#more-projects");
const projectToggle = document.querySelector(".project-toggle");
const projectsTitle = document.querySelector("#projects");
function showProjects(expand) {
  moreProjects.hidden = !expand;
  projectsTitle.textContent = expand ? "All Research Projects" : "Selected Projects";
  projectToggle.textContent = expand ? "Show selected projects" : "All research projects";
  projectToggle.setAttribute("aria-expanded", String(expand));
  projectToggle.setAttribute("href", expand ? "#projects" : "#all-projects");
}
function applySection(hash) {
  for (const [key, fragment] of topicLinks) {
    if (hash === fragment) changeTopic(key, true);
  }
  if (moreProjects) {
    if (hash === "#all-projects") showProjects(true);
    if (hash === "#projects") showProjects(false);
  }
  const target = document.getElementById(hash.slice(1))?.closest("#papers article");
  if (target?.hidden) {
    const scope = archivePage || target.hasAttribute("data-featured") ? defaultTopic : target.dataset.topics.split(" ")[0];
    changeTopic(scope, true);
  }
}
if (moreProjects) showProjects(false);
filterPapers();
applySection(location.hash);
window.addEventListener("hashchange", () => applySection(location.hash));
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    // The project toggle changes its own link as the list opens and closes.
    const hash = link.hash;
    if (link === projectToggle || link.classList.contains("close-projects")) {
      event.preventDefault();
      applySection(hash);
      if (location.hash !== hash) location.hash = hash;
      projectsTitle.focus({ preventScroll: true });
      projectsTitle.scrollIntoView({ block: "start" });
    } else {
      applySection(hash);
    }
  });
});
