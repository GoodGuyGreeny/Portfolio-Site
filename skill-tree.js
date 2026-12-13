/*
 * AI assistance: generated and refined progressive node discovery, project connections, map layout, free panning, zoom, reset, and keyboard interaction; removed individual detail panels.
 * Source: OpenAI, ChatGPT/Codex assistance, https://chatgpt.com/ (2026-11-12).
 * Developed iteratively from the portfolio owner's requests and feedback.
 */
(() => {
  'use strict';
  const nodes = window.portfolioSkillTree;
  const byId = new Map(nodes.map(node => [node.id, node]));
  const active = new Set();
  const visible = new Set(['core']);
  const section = document.querySelector('#skills');
  const viewport = section.querySelector('.atlas-viewport');
  const world = section.querySelector('.atlas-world');
  const layer = section.querySelector('.atlas-nodes');
  const edges = section.querySelector('.atlas-edges');
  const colors = ['#ed8e83', '#86c9ee', '#9fe2b2', '#c4aedf', '#abbbe0', '#cfb99f'];
  const branches = nodes.filter(node => node.kind === 'branch');
  let focusedBranch = null;
  const legend = section.querySelector('.atlas-legend');
  const legendOptions = legend.querySelector('.atlas-legend-options');
  const legendButtons = new Map();
  legend.open = window.matchMedia('(min-width: 801px)').matches;
  function matchesBranch(node) {
    return focusedBranch === null || node.branch === focusedBranch ||
      (node.kind === 'project' && node.parents.some(id => byId.get(id).branch === focusedBranch));
  }
  function updateBranchFocus() {
    layer.querySelectorAll('.atlas-node').forEach(button => {
      button.classList.toggle('is-muted', !matchesBranch(byId.get(button.dataset.id)));
    });
    edges.querySelectorAll('.atlas-edge').forEach(path => {
      const child = byId.get(path.dataset.child);
      const parent = byId.get(path.dataset.parent);
      const highlighted = matchesBranch(child) && (parent.kind === 'core' || matchesBranch(parent));
      path.classList.toggle('is-muted', !highlighted);
    });
    legendButtons.forEach((button, branch) => button.setAttribute('aria-pressed', String(branch === focusedBranch)));
    legend.querySelector('.atlas-legend-clear').disabled = focusedBranch === null;
  }
  branches.forEach(branch => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'atlas-legend-option';
    button.style.setProperty('--branch-color', colors[branch.branch]);
    button.setAttribute('aria-pressed', 'false');
    const signal = document.createElement('span');
    signal.className = 'atlas-legend-signal';
    signal.setAttribute('aria-hidden', 'true');
    const label = document.createElement('span');
    label.textContent = branch.title;
    button.append(signal, label);
    button.addEventListener('click', () => {
      focusedBranch = focusedBranch === branch.branch ? null : branch.branch;
      updateBranchFocus();
    });
    legendButtons.set(branch.branch, button);
    legendOptions.append(button);
  });
  legend.querySelector('.atlas-legend-clear').addEventListener('click', () => {
    focusedBranch = null;
    updateBranchFocus();
  });
  let scale = .85;
  let pan = {x: 0, y: 0};
  function positionWorld() {
    world.style.transform = `translate(${pan.x}px, ${pan.y}px) scale(${scale})`;
  }
  const children = id => nodes.filter(n => n.parent === id);
  const polar = (radius, angle) => ({x: 1300 + radius * Math.cos(angle), y: 1200 + radius * Math.sin(angle)});
  Object.assign(byId.get('core'), {x: 1300, y: 1200});
  nodes.filter(n => n.kind === 'branch').forEach(branch => {
    const angle = (-150 + branch.branch * 60) * Math.PI / 180;
    Object.assign(branch, polar(480, angle));
    const skills = children(branch.id);
    // Leave room for the neighboring branches as new skills are added.
    const skillSpacing = Math.min(.18, (2 * Math.PI / branches.length) / Math.max(1, skills.length));
    skills.forEach((skill, index) => {
      const a = angle + (index - (skills.length - 1) / 2) * skillSpacing;
      Object.assign(skill, polar(index % 2 ? 900 : 740, a));
      const leaves = children(skill.id);
      // Keep each group of related skills inside its parent's slice of the map.
      const leafSpacing = skillSpacing / Math.max(1, leaves.length);
      leaves.forEach((leaf, i) => Object.assign(leaf, polar(1120, a + (i - (leaves.length - 1) / 2) * leafSpacing)));
    });
  });
  function discover(node) {
    active.add(node.id);
    children(node.id).forEach(n => visible.add(n.id));
    nodes.filter(n => n.parents?.includes(node.id)).forEach(n => visible.add(n.id));
  }
  function selectNode(node) {
    section.dispatchEvent(new CustomEvent('skill-selected', { detail: node.id }));
  }
  function activate(node) {
    const fresh = !active.has(node.id);
    discover(node);
    render();
    selectNode(node);
    if (fresh) fit(node);
  }

  // Opening a Sidequest's skill follows the same path as exploring from the core.
  section.addEventListener('focus-skill', event => {
    const node = byId.get(event.detail);
    if (!node || node.kind === 'project') return;
    focusedBranch = null;
    for (let step = node; step; step = byId.get(step.parent)) discover(step);
    render();
    selectNode(node);
    zoom(.95, node);
    layer.querySelector('[data-id="' + node.id + '"]').focus({ preventScroll: true });
  });
  // Provide the same controls by name even when the map is zoomed far out.
  const choice = legend.querySelector('#atlas-choice');
  const go = legend.querySelector('#atlas-go');
  choice.addEventListener('change', () => { go.disabled = !choice.value; });
  go.addEventListener('click', () => {
    const node = byId.get(choice.value);
    if (!node || !visible.has(node.id)) return;
    focusedBranch = null;
    legend.open = false;
    activate(node);
    zoom(.85, node);
    layer.querySelector('[data-id="' + node.id + '"]').focus({ preventScroll: true });
  });
  function render() {
    if (choice.options.length !== visible.size + 1) {
      const options = nodes.filter(node => visible.has(node.id))
        .sort((a, b) => a.title.localeCompare(b.title))
        .map(node => new Option(node.kind === 'core' ? 'PM · ' + node.title : node.title, node.id));
      choice.replaceChildren(choice.options[0], ...options);
      go.disabled = true;
    }
    const revealed = [];
    const existingEdges = new Set([...edges.querySelectorAll('.atlas-edge')].map(path => path.dataset.parent + ':' + path.dataset.child));
    const newPaths = [];
    nodes.forEach(node => {
      let button = layer.querySelector('[data-id="' + node.id + '"]');
      if (!visible.has(node.id)) { if (button) button.remove(); return; }
      if (!button) {
        button = document.createElement('button');
        button.type = 'button';
        button.dataset.id = node.id;
        button.className = 'atlas-node atlas-node--' + node.kind + (node.branch >= 0 && node.branch < 3 ? ' atlas-node--primary' : '');
        button.style.left = node.x + 'px'; button.style.top = node.y + 'px';
        button.style.setProperty('--node-color', colors[node.branch] || '#e5c27a');
        const emblem = document.createElement('span'); emblem.className = 'atlas-emblem'; emblem.setAttribute('aria-hidden', 'true');
        emblem.textContent = node.kind === 'core' ? 'PM' : node.kind === 'project' ? '◇' : node.kind === 'branch' ? ['⚔', '⌘', '♫', '⚒', '⌬', '✧'][node.branch] : '◆';
        const label = document.createElement('span'); label.className = 'atlas-label'; label.textContent = node.title;
        button.append(emblem, label);
        button.addEventListener('click', event => {
          if (suppressClick) { event.preventDefault(); return; }
          activate(node);
        });
        button.addEventListener('focus', () => { if (button.matches(':focus-visible')) center(node); });
        layer.append(button);
        revealed.push(button);
      }
      button.classList.toggle('is-active', active.has(node.id));
      button.setAttribute('aria-pressed', String(active.has(node.id)));
      button.setAttribute('aria-label', (node.kind === 'core' ? 'PM · ' : '') + node.title + (active.has(node.id) ? '. Explored.' : '. Discover skill and connected paths.'));
    });
    edges.replaceChildren();
    nodes.filter(n => visible.has(n.id)).forEach(node => {
      (node.parents || (node.parent ? [node.parent] : [])).forEach(id => {
        // A project never reveals its hidden skill paths in reverse.
        if (!active.has(id) || !visible.has(id)) return;
        const parent = byId.get(id);
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        const mx = (parent.x + node.x) / 2;
        path.setAttribute('d', `M ${parent.x} ${parent.y} Q ${mx} ${parent.y} ${node.x} ${node.y}`);
        path.setAttribute('class', node.kind === 'project' ? 'atlas-edge atlas-edge--project' : 'atlas-edge');
        path.dataset.parent = id;
        path.dataset.child = node.id;
        if (!existingEdges.has(id + ':' + node.id)) newPaths.push(path);
        path.style.stroke = node.kind === 'project' ? '#e5c27a' : colors[node.branch];
        edges.append(path);
      });
    });
    updateBranchFocus();
    if (document.documentElement.dataset.motion !== 'off') animateDiscovery(revealed, newPaths);
    section.querySelector('#atlas-unlock').disabled = visible.size === nodes.length && active.size === nodes.length;
    section.querySelector('#atlas-count').textContent = `${active.size} explored · ${visible.size} discovered / ${nodes.length}`;
  }
  function animateDiscovery(revealed, newPaths) {
    // Animate emblems rather than positioned buttons, preserving map transforms and focus.
    revealed.forEach((button, index) => {
      const emblem = button.querySelector('.atlas-emblem');
      if (typeof emblem.animate !== 'function') return;
      emblem.animate([
        { opacity: 0, transform: 'scale(0.45)' },
        { opacity: 1, transform: 'scale(1.12)', offset: 0.75 },
        { opacity: 1, transform: 'scale(1)' }
      ], { duration: 460, delay: Math.min(index * 35, 350), easing: 'ease-out', fill: 'backwards' });
    });
    newPaths.forEach((path, index) => {
      if (typeof path.animate !== 'function') return;
      path.animate([{ opacity: 0 }, { opacity: getComputedStyle(path).opacity }],
        { duration: 380, delay: Math.min(index * 25, 250), easing: 'ease-out', fill: 'backwards' });
    });
  }
  document.addEventListener('portfolio-motion-change', () => {
    if (document.documentElement.dataset.motion === 'off') {
      world.getAnimations({ subtree: true }).forEach(animation => animation.cancel());
    }
  });
  function center(node, offset = {x: 0, y: 0}) {
    pan = {x: offset.x - node.x * scale, y: offset.y - node.y * scale};
    positionWorld();
  }
  function zoom(next, point, offset) {
    const target = point || {x: -pan.x / scale, y: -pan.y / scale};
    scale = Math.max(.12, Math.min(1.5, next));
    world.style.setProperty("--node-boost", Math.min(2.1, 1 / scale));
    center(target, offset);
  }
  function fit(node) {
    // On narrow screens frame the new branch below the legend. Fit discovered
    // still offers an overview, and all visible nodes remain available by name.
    if (node && node.kind !== 'core' && viewport.clientWidth < 660) {
      const group = [node, ...children(node.id)];
      const xs = group.map(n => n.x), ys = group.map(n => n.y);
      const left = Math.min(...xs), right = Math.max(...xs);
      const top = Math.min(...ys), bottom = Math.max(...ys);
      legend.open = false;
      const inset = legend.offsetTop + legend.offsetHeight;
      const ratio = Math.min((viewport.clientWidth - 84) / Math.max(1, right - left),
        (viewport.clientHeight - inset - 84) / Math.max(1, bottom - top));
      const size = Math.min(.85, Math.max(.375, ratio));
      zoom(size, {x: (left + right) / 2, y: (top + bottom) / 2 - inset / (2 * size)});
      return;
    }
    const shown = nodes.filter(n => visible.has(n.id));
    const minX = Math.min(...shown.map(n => n.x)) - 160, maxX = Math.max(...shown.map(n => n.x)) + 160;
    const minY = Math.min(...shown.map(n => n.y)) - 130, maxY = Math.max(...shown.map(n => n.y)) + 130;
    const inset = legend.open && viewport.clientWidth >= 660 ? legend.offsetLeft + legend.offsetWidth : 0;
    const size = Math.min(.9, (viewport.clientWidth - inset) / (maxX - minX),
      viewport.clientHeight / (maxY - minY));
    zoom(size, {x: (minX + maxX) / 2 - inset / (2 * size), y: (minY + maxY) / 2});
  }
  section.querySelector('#atlas-in').addEventListener('click', () => zoom(scale * 1.25));
  section.querySelector('#atlas-out').addEventListener('click', () => zoom(scale / 1.25));
  section.querySelector('#atlas-fit').addEventListener('click', () => fit());
  section.querySelector('#atlas-unlock').addEventListener('click', () => {
    nodes.forEach(node => { active.add(node.id); visible.add(node.id); });
    render();
    fit();
  });
  section.querySelector('#atlas-reset').addEventListener('click', () => {
    focusedBranch = null;
    active.clear(); visible.clear(); visible.add('core');
    selectNode(byId.get('core'));
    render(); zoom(.85, byId.get('core'));
  });
  section.querySelector('.atlas-skip').addEventListener('click', () => {
    const next = section.querySelector('#atlas-quests:not([hidden]) button:not([hidden]), .atlas-footer a');
    next.focus();
  });
  viewport.addEventListener('keydown', event => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key === '+' || event.key === '=') { event.preventDefault(); zoom(scale * 1.25); }
    if (event.key === '-') { event.preventDefault(); zoom(scale / 1.25); }
    if (event.target === viewport && ['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key)) {
      event.preventDefault();
      pan.x += event.key === 'ArrowLeft' ? 100 : event.key === 'ArrowRight' ? -100 : 0;
      pan.y += event.key === 'ArrowUp' ? 100 : event.key === 'ArrowDown' ? -100 : 0;
      positionWorld();
    }
  });
  const pointers = new Map();
  let gesture;
  let suppressClick = false;

  function startPan(pointer) {
    gesture = {x: pointer.clientX, y: pointer.clientY, pan: {...pan}};
  }
  function captureGesture() {
    suppressClick = true;
    for (const id of pointers.keys()) viewport.setPointerCapture(id);
    viewport.classList.add('is-dragging');
  }
  function measurePinch() {
    const [a, b] = pointers.values();
    return {
      x: (a.clientX + b.clientX) / 2,
      y: (a.clientY + b.clientY) / 2,
      distance: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)
    };
  }

  viewport.addEventListener('pointerdown', event => {
    if (event.button !== 0 || pointers.size >= 2) return;
    const [first] = pointers.values();
    if (!first && !event.isPrimary) return;
    if (first && (first.pointerType !== 'touch' || event.pointerType !== 'touch')) return;
    // Keep pointer focus from scrolling the page to transformed node bounds.
    event.preventDefault();
    pointers.set(event.pointerId, event);
    if (!first) {
      // Keep mouse releases outside the map from leaving a pending drag.
      if (event.pointerType === 'mouse') event.target.setPointerCapture(event.pointerId);
      suppressClick = false;
      startPan(event);
      return;
    }

    // Hold the same map point under the moving midpoint of both fingers.
    const {x, y, distance} = measurePinch();
    const bounds = viewport.getBoundingClientRect();
    const cx = bounds.left + bounds.width / 2;
    const cy = bounds.top + bounds.height / 2;
    gesture = {
      cx, cy, scale, distance: Math.max(1, distance),
      anchor: {x: (x - cx - pan.x) / scale, y: (y - cy - pan.y) / scale}
    };
    captureGesture();
  });
  viewport.addEventListener('pointermove', event => {
    if (!pointers.has(event.pointerId)) return;
    pointers.set(event.pointerId, event);
    if (pointers.size === 2) {
      const {x, y, distance} = measurePinch();
      zoom(gesture.scale * distance / gesture.distance, gesture.anchor,
        {x: x - gesture.cx, y: y - gesture.cy});
      return;
    }

    const dx = event.clientX - gesture.x, dy = event.clientY - gesture.y;
    if (!suppressClick) {
      if (Math.hypot(dx, dy) < 5) return;
      captureGesture();
    }
    pan = {x: gesture.pan.x + dx, y: gesture.pan.y + dy};
    positionWorld();
  });
  function endGesture(event) {
    if (!pointers.delete(event.pointerId)) return;
    if (pointers.size) {
      // Lifting either finger resumes panning at the current zoom without a jump.
      const [remaining] = pointers.values();
      startPan(remaining);
      return;
    }
    gesture = null;
    viewport.classList.remove('is-dragging');
    // The click following a drag must not discover a node underneath it.
    setTimeout(() => { if (!pointers.size) suppressClick = false; }, 0);
  }
  viewport.addEventListener('pointerup', endGesture);
  viewport.addEventListener('pointercancel', endGesture);
  viewport.addEventListener('lostpointercapture', event => {
    // The touched child loses its implicit capture when the viewport takes over.
    if (event.target === viewport) endGesture(event);
  });
  viewport.addEventListener('wheel', event => {
    // Reserve Shift + scroll for map panning; plain scroll belongs to section navigation.
    if (!event.shiftKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewport.clientHeight : 1;
    pan.x -= (event.shiftKey && !event.deltaX ? event.deltaY : event.deltaX) * unit;
    pan.y -= (event.shiftKey && !event.deltaX ? 0 : event.deltaY) * unit;
    positionWorld();
  }, {passive: false});
  render(); zoom(.85, byId.get('core'));
})();

