/* Mission Archive tab controls. OpenAI, ChatGPT/Codex assistance, 2026-12-12. */
(() => {
  "use strict";

  const archive = document.getElementById("portfolio");
  const chapters = [...archive.querySelectorAll(".quest-chapter")];

  const selectPanel = new Map();

  // Build both menus from the headings. Without JS the whole log stays readable.
  function setupTabs(list, panels, labelSelector) {
    const vertical = list.getAttribute("aria-orientation") === "vertical";
    const tabs = panels.map(panel => {
      const label = panel.querySelector(labelSelector);
      const tab = document.createElement("button");
      tab.type = "button";
      tab.id = panel.id + "-tab";
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-controls", panel.id);
      tab.disabled = panel.hasAttribute("data-locked");
      tab.append(...label.cloneNode(true).childNodes);
      label.classList.add("sr-only");
      if (vertical) {
        const status = panel.querySelector(".quest-status")?.textContent;
        if (panel.classList.contains("is-current")) {
          tab.classList.add("is-current");
          const progress = document.createElement("span");
          progress.className = "year-status";
          progress.textContent = " " + status;
          tab.querySelector(".year-number").append(progress);
        } else if (status) {
          const state = document.createElement("span");
          state.className = "sr-only";
          state.textContent = " " + status;
          tab.append(state);
        }
      }
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", tab.id);
      if (!panel.querySelector("button, a")) panel.tabIndex = 0;
      selectPanel.set(panel, () => select(tab));
      tab.addEventListener("click", selectPanel.get(panel));
      list.append(tab);
      return tab;
    });

    function select(active) {
      tabs.forEach((tab, index) => {
        const selected = tab === active;
        tab.setAttribute("aria-selected", String(selected));
        tab.tabIndex = selected ? 0 : -1;
        panels[index].hidden = !selected;
      });
    }

    const enabled = tabs.filter(tab => !tab.disabled);
    select(enabled[0]);
    list.addEventListener("keydown", event => {
      const index = enabled.indexOf(event.target);
      let target;
      if (event.key === "ArrowLeft" || (vertical && event.key === "ArrowUp")) target = enabled.at(index - 1);
      else if (event.key === "ArrowRight" || (vertical && event.key === "ArrowDown")) target = enabled[(index + 1) % enabled.length];
      else if (event.key === "Home") target = enabled[0];
      else if (event.key === "End") target = enabled.at(-1);
      else return;
      event.preventDefault();
      select(target);
      target.focus();
    });
  }

  for (const chapter of chapters) {
    const parts = [...chapter.querySelectorAll(".quest-part")];
    if (parts.length) setupTabs(chapter.querySelector(".quest-tabs"), parts, "h4 > span");
  }
  setupTabs(archive.querySelector(".quest-years"), chapters, "h3");
  archive.querySelector(".quest-index").hidden = false;

  const tree = document.getElementById("skills");
  const skills = new Map(window.portfolioSkillTree.map(node => [node.id, node]));
  const projectsBySkill = new Map();
  const dialog = document.getElementById("project-detail");
  const previous = document.getElementById("prev-project");
  const next = document.getElementById("next-project");
  const skillList = document.getElementById("project-skill-list");
  const counter = document.getElementById("project-counter");
  const linkedPanel = document.getElementById("atlas-quests");
  const path = document.getElementById("atlas-path");
  const related = document.getElementById("atlas-project-list");
  const returnButton = document.getElementById("return-project");
  let current;
  let returnProject;

  function element(tag, className, text) {
    const el = document.createElement(tag);
    el.className = className;
    el.textContent = text;
    return el;
  }

  function skillPath(node) {
    const result = [];
    for (let step = node; step && step.kind !== "core"; step = skills.get(step.parent)) result.unshift(step);
    return result;
  }

  // A project can teach several skills that share the same parent or branch.
  let number = 0;
  for (const objective of archive.querySelectorAll("[data-course]")) {
    const course = objective.dataset.course;
    const items = window.missionProjects?.[course];
    if (!items?.length) continue;
    const list = element("div", "project-list", "");
    const group = [];
    const count = items.length + (items.length === 1 ? " Sidequest" : " Sidequests");
    objective.querySelector("h5").append(element("small", "project-count", count));
    for (const item of items) {
      const linkedSkills = (item.skills || []).map(id => skills.get(id)).filter(Boolean);
      const row = element("button", "project-row", "");
      const sidequest = "Sidequest " + String(++number).padStart(2, "0");
      const entry = { item, course, group, sidequest, linkedSkills, row, index: group.length };
      group.push(entry);
      for (const node of new Set(linkedSkills.flatMap(skillPath))) {
        if (!projectsBySkill.has(node.id)) projectsBySkill.set(node.id, []);
        projectsBySkill.get(node.id).push(entry);
      }
      row.type = "button";
      row.dataset.missionId = item.id;
      row.setAttribute("aria-haspopup", "dialog");
      const skillName = element("span", "project-row-skill", linkedSkills[0]?.title || "");
      skillName.prepend(document.querySelector("#project-skills-label svg").cloneNode(true));
      if (linkedSkills.length > 1) {
        const extra = element("span", "project-extra", "+" + (linkedSkills.length - 1));
        extra.append(element("span", "sr-only", linkedSkills.length === 2 ? " more skill" : " more skills"));
        skillName.append(extra);
      }
      row.append(element("span", "project-number", sidequest), element("strong", "", item.shortTitle || item.title),
        skillName, next.querySelector("svg").cloneNode(true));
      row.addEventListener("click", () => openProject(entry));
      list.append(row);
    }
    objective.querySelectorAll("a.sidequest").forEach(link => link.remove());
    objective.append(list);
  }

  function openProject(entry) {
    current = entry;
    const { item, sidequest, course, group, index, linkedSkills } = entry;
    document.getElementById("project-context").textContent = course + " / " + sidequest;
    previous.hidden = next.hidden = counter.hidden = group.length === 1;
    counter.textContent = (index + 1) + " / " + group.length;
    for (const key of ["title", "what", "why", "lesson"]) {
      document.getElementById("project-" + key).textContent = item[key];
    }
    const image = document.getElementById("project-image");
    image.src = item.image || "images/missions/placeholder.jpg";
    image.alt = item.alt || "";
    const link = document.getElementById("project-link");
    if (item.url) link.href = item.url;
    else link.removeAttribute("href");
    document.getElementById("project-link-label").textContent = item.linkLabel || "View project";
    skillList.replaceChildren();
    document.getElementById("project-skills").hidden = !linkedSkills.length;
    for (const skill of linkedSkills) {
      const button = element("button", "project-skill", skill.title);
      button.type = "button";
      button.dataset.skillId = skill.id;
      button.setAttribute("aria-label", "View " + skill.title + " in Skill Tree");
      button.append(next.querySelector("svg").cloneNode(true));
      button.addEventListener("click", () => visitSkill(entry, skill.id));
      skillList.append(button);
    }
    const focus = document.activeElement;
    previous.disabled = index === 0;
    next.disabled = index === group.length - 1;
    if (!dialog.open) dialog.showModal();
    else if (focus === previous && previous.disabled) next.focus();
    else if (focus === next && next.disabled) previous.focus();
    dialog.scrollTop = 0;
  }

  previous.addEventListener("click", () => openProject(current.group[current.index - 1]));
  next.addEventListener("click", () => openProject(current.group[current.index + 1]));
  for (const id of ["close-project", "all-objectives"]) {
    document.getElementById(id).addEventListener("click", () => dialog.close());
  }
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
  // Keep the current row in view, even after paging through a long class list.
  function focusRow(entry) {
    const box = entry.row.getBoundingClientRect();
    const footer = archive.querySelector(".quest-footer").getBoundingClientRect();
    const limit = box.left < footer.right ? footer.top : archive.clientHeight;
    if (box.top < 56 || box.bottom > limit - 8) {
      archive.scrollTop += box.top - (limit - box.height) / 2;
    }
    entry.row.focus({ preventScroll: true });
  }
  dialog.addEventListener("close", () => {
    if (current && !dialog.open) focusRow(current);
  });
  window.addEventListener("popstate", () => {
    if (dialog.open) {
      current = null;
      dialog.close();
    }
  });

  function focusSkill(id) {
    tree.dispatchEvent(new CustomEvent("focus-skill", { detail: id }));
  }
  function visitSkill(entry, id) {
    current = null;
    dialog.close();
    window.navigatePortfolioSection(tree, () => {
      returnProject = entry;
      focusSkill(id);
    });
  }

  // Jump back through the actual year and semester tabs, including from a different project.
  function visitProject(entry) {
    const part = entry.row.closest(".quest-part");
    const chapter = part.closest(".quest-chapter");
    selectPanel.get(chapter)();
    selectPanel.get(part)();
    window.navigatePortfolioSection(archive, () => {
      focusRow(entry);
      openProject(entry);
    });
  }

  function closePath() {
    returnProject = null;
    tree.querySelector(".atlas-node.is-linked")?.classList.remove("is-linked");
    linkedPanel.hidden = true;
  }
  tree.addEventListener("section-leave", closePath);
  returnButton.addEventListener("click", () => visitProject(returnProject));
  document.getElementById("close-skill-path").addEventListener("click", () => {
    const node = tree.querySelector(".atlas-node.is-linked");
    closePath();
    node?.focus({ preventScroll: true });
  });
  tree.addEventListener("skill-selected", event => {
    const id = event.detail;
    const skill = skills.get(id);
    if (!skill || skill.kind === "core" || skill.kind === "project") return closePath();
    const matches = projectsBySkill.get(id) || [];
    if (!matches.length && !returnProject) return closePath();
    tree.querySelector(".atlas-node.is-linked")?.classList.remove("is-linked");
    tree.querySelector('.atlas-node[data-id="' + id + '"]')?.classList.add("is-linked");
    linkedPanel.hidden = false;
    returnButton.hidden = !returnProject;
    if (tree.querySelector(".atlas-viewport").clientWidth < 660) tree.querySelector(".atlas-legend").open = false;
    path.replaceChildren();
    for (const step of skillPath(skill)) {
      const button = element("button", "atlas-path-node", step.title);
      button.type = "button";
      button.dataset.skillId = step.id;
      button.setAttribute("aria-pressed", String(step === skill));
      const count = projectsBySkill.get(step.id)?.length || 0;
      button.append(element("span", "", count + (count === 1 ? " Sidequest" : " Sidequests")));
      button.addEventListener("click", () => focusSkill(step.id));
      path.append(button);
    }
    document.getElementById("atlas-project-label").textContent = matches.length
      ? "Sidequests on this path" : "No linked Sidequests";
    related.replaceChildren();
    for (const entry of matches) {
      const button = element("button", "atlas-project", "");
      button.type = "button";
      button.dataset.missionId = entry.item.id;
      button.append(element("small", "", entry.course + " / " + entry.sidequest), element("strong", "", entry.item.shortTitle || entry.item.title));
      button.addEventListener("click", () => visitProject(entry));
      related.append(button);
    }
    linkedPanel.scrollTop = 0;
  });
})();
