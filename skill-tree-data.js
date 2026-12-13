/*
 * AI assistance: organized skill and project information into the node hierarchy and connected paths used by the interactive tree.
 * Source: OpenAI, ChatGPT/Codex assistance, https://chatgpt.com/ (2026-11-12).
 * Developed iteratively from the portfolio owner's requests and feedback.
 */
window.portfolioSkillTree = [
  {
    "id": "core",
    "title": "Palash Mathur",
    "description": "Gameplay & Systems Programmer. Explore the skills behind my games, tools, and collaborations.",
    "kind": "core",
    "branch": -1
  },
  {
    "id": "skill-1",
    "title": "Gameplay & Combat",
    "parent": "core",
    "branch": 0,
    "kind": "branch",
    "depth": 1,
    "description": "Responsive movement, momentum-driven traversal, parry mechanics, and modular combat abilities."
  },
  {
    "id": "skill-2",
    "title": "Responsive Player Controllers",
    "parent": "skill-1",
    "branch": 0,
    "kind": "skill",
    "depth": 2,
    "description": "Experience implementing responsive Player Controllers."
  },
  {
    "id": "skill-3",
    "title": "Coyote Time & Jump Buffering",
    "parent": "skill-2",
    "branch": 0,
    "kind": "skill",
    "depth": 3,
    "description": "Experience implementing coyote Time & Jump Buffering."
  },
  {
    "id": "skill-4",
    "title": "Variable Jump Height & Air Control",
    "parent": "skill-2",
    "branch": 0,
    "kind": "skill",
    "depth": 3,
    "description": "Experience implementing variable Jump Height & Air Control."
  },
  {
    "id": "skill-5",
    "title": "Slides & Bunny Hops",
    "parent": "skill-2",
    "branch": 0,
    "kind": "skill",
    "depth": 3,
    "description": "Experience implementing slides & Bunny Hops."
  },
  {
    "id": "skill-6",
    "title": "Momentum Systems",
    "parent": "skill-1",
    "branch": 0,
    "kind": "skill",
    "depth": 2,
    "description": "Movement chaining, speed preservation, ability variety bonuses, diminishing returns, and decay."
  },
  {
    "id": "skill-7",
    "title": "Movement Chains & Speed Carry",
    "parent": "skill-6",
    "branch": 0,
    "kind": "skill",
    "depth": 3,
    "description": "Experience implementing movement Chains & Speed Carry."
  },
  {
    "id": "skill-8",
    "title": "Ability Combos & Diminishing Returns",
    "parent": "skill-6",
    "branch": 0,
    "kind": "skill",
    "depth": 3,
    "description": "Experience implementing ability Combos & Diminishing Returns."
  },
  {
    "id": "skill-9",
    "title": "Parry Mechanics",
    "parent": "skill-1",
    "branch": 0,
    "kind": "skill",
    "depth": 2,
    "description": "Experience implementing parry Mechanics."
  },
  {
    "id": "skill-10",
    "title": "Timed Windows & Directional Boosts",
    "parent": "skill-9",
    "branch": 0,
    "kind": "skill",
    "depth": 3,
    "description": "Experience implementing timed Windows & Directional Boosts."
  },
  {
    "id": "skill-11",
    "title": "Combat Abilities",
    "parent": "skill-1",
    "branch": 0,
    "kind": "skill",
    "depth": 2,
    "description": "Experience implementing combat Abilities."
  },
  {
    "id": "skill-12",
    "title": "Aimed Dashes & Target Selection",
    "parent": "skill-11",
    "branch": 0,
    "kind": "skill",
    "depth": 3,
    "description": "Experience implementing aimed Dashes & Target Selection."
  },
  {
    "id": "skill-13",
    "title": "Slow-Motion Focus",
    "parent": "skill-11",
    "branch": 0,
    "kind": "skill",
    "depth": 3,
    "description": "Experience implementing slow-Motion Focus."
  },
  {
    "id": "skill-14",
    "title": "Modular Weapons",
    "parent": "skill-11",
    "branch": 0,
    "kind": "skill",
    "depth": 3,
    "description": "Built a dynamic weapon system and implemented 7+ custom weapons with distinct functionality and combat behavior for Ashes of Tower."
  },
  {
    "id": "skill-15",
    "title": "Systems Architecture",
    "parent": "core",
    "branch": 1,
    "kind": "branch",
    "depth": 1,
    "description": "Reusable Unity and C# architecture: event buses, gameplay state machines, data assets, persistence, and world simulation."
  },
  {
    "id": "skill-16",
    "title": "Unity & C#",
    "parent": "skill-15",
    "branch": 1,
    "kind": "skill",
    "depth": 2,
    "description": "Experience implementing unity & C#."
  },
  {
    "id": "skill-17",
    "title": "Reusable Components & Interfaces",
    "parent": "skill-16",
    "branch": 1,
    "kind": "skill",
    "depth": 3,
    "description": "Experience implementing reusable Components & Interfaces."
  },
  {
    "id": "skill-18",
    "title": "Event-Driven Systems",
    "parent": "skill-15",
    "branch": 1,
    "kind": "skill",
    "depth": 2,
    "description": "Used an event bus for immediate broadcasts and a queue for spawn requests that could wait."
  },
  {
    "id": "skill-19",
    "title": "Publishers, Subscribers & Gameplay Events",
    "parent": "skill-18",
    "branch": 1,
    "kind": "skill",
    "depth": 3,
    "description": "Publishers broadcast gameplay events immediately to subscribers through an event bus."
  },
  {
    "id": "skill-20",
    "title": "State Machines",
    "parent": "skill-15",
    "branch": 1,
    "kind": "skill",
    "depth": 2,
    "description": "Implemented gameplay state machines to organize behavior and transitions, distinct from Animator state machines."
  },
  {
    "id": "skill-21",
    "title": "ScriptableObjects",
    "parent": "skill-15",
    "branch": 1,
    "kind": "skill",
    "depth": 2,
    "description": "Experience implementing scriptableObjects."
  },
  {
    "id": "skill-22",
    "title": "Save & Load Systems",
    "parent": "skill-15",
    "branch": 1,
    "kind": "skill",
    "depth": 2,
    "description": "Experience implementing save & Load Systems."
  },
  {
    "id": "skill-23",
    "title": "World Simulation",
    "parent": "skill-15",
    "branch": 1,
    "kind": "skill",
    "depth": 2,
    "description": "Time cycles, farming with 12+ crops, crop spawning, and planetary navigation in Tales of Asteria."
  },
  {
    "id": "skill-24",
    "title": "Time Cycles & Crop Growth",
    "parent": "skill-23",
    "branch": 1,
    "kind": "skill",
    "depth": 3,
    "description": "Experience implementing time Cycles & Crop Growth."
  },
  {
    "id": "skill-25",
    "title": "Planetary Navigation",
    "parent": "skill-23",
    "branch": 1,
    "kind": "skill",
    "depth": 3,
    "description": "Experience implementing planetary Navigation."
  },
  {
    "id": "skill-26",
    "title": "Audio & Game Feel",
    "parent": "core",
    "branch": 2,
    "kind": "branch",
    "depth": 1,
    "description": "Music analysis, reactive lighting, impact feedback, camera tuning, and animation connected to gameplay."
  },
  {
    "id": "skill-27",
    "title": "Audio Analysis",
    "parent": "skill-26",
    "branch": 2,
    "kind": "skill",
    "depth": 2,
    "description": "Separates music into bass, mid, and treble bands and detects beat and frequency events."
  },
  {
    "id": "skill-28",
    "title": "Bass, Mid & Treble Separation",
    "parent": "skill-27",
    "branch": 2,
    "kind": "skill",
    "depth": 3,
    "description": "Separated a song into lows, mids, and highs to control three lighting sections in Parry Hero."
  },
  {
    "id": "skill-29",
    "title": "Beat & Frequency Event Detection",
    "parent": "skill-27",
    "branch": 2,
    "kind": "skill",
    "depth": 3,
    "description": "Experience implementing beat & Frequency Event Detection."
  },
  {
    "id": "skill-30",
    "title": "Reactive Lighting",
    "parent": "skill-26",
    "branch": 2,
    "kind": "skill",
    "depth": 2,
    "description": "Three vertically arranged lighting layers mirror the player’s three routes. Higher momentum enables additional music-reactive layers."
  },
  {
    "id": "skill-31",
    "title": "URP 2D Lighting",
    "parent": "skill-30",
    "branch": 2,
    "kind": "skill",
    "depth": 3,
    "description": "Set up 2D lights in Unity’s Universal Render Pipeline for Parry Hero."
  },
  {
    "id": "skill-32",
    "title": "Momentum-Gated Music Feedback",
    "parent": "skill-30",
    "branch": 2,
    "kind": "skill",
    "depth": 3,
    "description": "Higher momentum enables additional reactive lighting layers driven by music frequency bands."
  },
  {
    "id": "skill-33",
    "title": "Impact Feedback",
    "parent": "skill-26",
    "branch": 2,
    "kind": "skill",
    "depth": 2,
    "description": "Experience implementing impact Feedback."
  },
  {
    "id": "skill-34",
    "title": "Hit Stop, Screen Shake & Particles",
    "parent": "skill-33",
    "branch": 2,
    "kind": "skill",
    "depth": 3,
    "description": "Experience implementing hit Stop, Screen Shake & Particles."
  },
  {
    "id": "skill-35",
    "title": "Camera Systems",
    "parent": "skill-26",
    "branch": 2,
    "kind": "skill",
    "depth": 2,
    "description": "Experience implementing camera Systems."
  },
  {
    "id": "skill-36",
    "title": "Cinemachine & Follow Tuning",
    "parent": "skill-35",
    "branch": 2,
    "kind": "skill",
    "depth": 3,
    "description": "Experience implementing cinemachine & Follow Tuning."
  },
  {
    "id": "skill-37",
    "title": "Animation Programming",
    "parent": "skill-26",
    "branch": 2,
    "kind": "skill",
    "depth": 2,
    "description": "Implemented supplied sprites in Unity, built Animator state machines, and connected animation parameters and triggers to gameplay code."
  },
  {
    "id": "skill-38",
    "title": "Animator States & Gameplay Integration",
    "parent": "skill-37",
    "branch": 2,
    "kind": "skill",
    "depth": 3,
    "description": "Connected supplied sprite animations, Animator parameters, and triggers to gameplay code. Animator state machines are distinct from gameplay state machines."
  },
  {
    "id": "skill-39",
    "title": "Tools & Optimization",
    "parent": "core",
    "branch": 3,
    "kind": "branch",
    "depth": 1,
    "description": "Tools and pipelines that support development, profiling, statistical analysis, and strong Git version-control skills."
  },
  {
    "id": "skill-40",
    "title": "Object Pooling",
    "parent": "skill-39",
    "branch": 3,
    "kind": "skill",
    "depth": 2,
    "description": "Reused objects as Parry Hero spawned new sections of a level."
  },
  {
    "id": "skill-41",
    "title": "Pool Expansion & Offscreen Recycling",
    "parent": "skill-40",
    "branch": 3,
    "kind": "skill",
    "depth": 3,
    "description": "Experience implementing pool Expansion & Offscreen Recycling."
  },
  {
    "id": "skill-42",
    "title": "Level Pipelines",
    "parent": "skill-39",
    "branch": 3,
    "kind": "skill",
    "depth": 2,
    "description": "Audio-driven lane spawning and a color-encoded PNG level export/reconstruction pipeline. Newer offline music-driven level planning remains experimental."
  },
  {
    "id": "skill-43",
    "title": "Audio-Driven Lane Spawning",
    "parent": "skill-42",
    "branch": 3,
    "kind": "skill",
    "depth": 3,
    "description": "Used the frequency bands in a song to decide what to spawn in each lane."
  },
  {
    "id": "skill-44",
    "title": "PNG Level Export & Reconstruction",
    "parent": "skill-42",
    "branch": 3,
    "kind": "skill",
    "depth": 3,
    "description": "Encodes scene-object placement using colors in an image, then reconstructs level objects from those colors."
  },
  {
    "id": "skill-45",
    "title": "Custom Unity Editors",
    "parent": "skill-39",
    "branch": 3,
    "kind": "skill",
    "depth": 2,
    "description": "Experience implementing custom Unity Editors."
  },
  {
    "id": "skill-46",
    "title": "Performance Analysis",
    "parent": "skill-39",
    "branch": 3,
    "kind": "skill",
    "depth": 2,
    "description": "Conducted statistical analysis and profiling to identify issues and iterate on the game."
  },
  {
    "id": "skill-47",
    "title": "Profiling & Stress Testing",
    "parent": "skill-46",
    "branch": 3,
    "kind": "skill",
    "depth": 3,
    "description": "Experience implementing profiling & Stress Testing."
  },
  {
    "id": "skill-48",
    "title": "Statistical Analysis & Iteration",
    "parent": "skill-46",
    "branch": 3,
    "kind": "skill",
    "depth": 3,
    "description": "Used statistical analysis to identify issues and inform iteration, alongside profiling and stress testing."
  },
  {
    "id": "skill-49",
    "title": "Git & Version Control",
    "parent": "skill-39",
    "branch": 3,
    "kind": "skill",
    "depth": 2,
    "description": "Strong Git and version-control skills supporting development and collaboration."
  },
  {
    "id": "skill-50",
    "title": "AI & Decision-Making",
    "parent": "core",
    "branch": 4,
    "kind": "branch",
    "depth": 1,
    "description": "Custom behavior-tree and utility-based decision logic, with navigation integrated using an existing A* tool."
  },
  {
    "id": "skill-51",
    "title": "Behavior Trees",
    "parent": "skill-50",
    "branch": 4,
    "kind": "skill",
    "depth": 2,
    "description": "Experience implementing behavior Trees."
  },
  {
    "id": "skill-52",
    "title": "Utility AI",
    "parent": "skill-50",
    "branch": 4,
    "kind": "skill",
    "depth": 2,
    "description": "Experience implementing utility AI."
  },
  {
    "id": "skill-53",
    "title": "Competitive Bot Action Selection",
    "parent": "skill-52",
    "branch": 4,
    "kind": "skill",
    "depth": 3,
    "description": "Experience implementing competitive Bot Action Selection."
  },
  {
    "id": "skill-54",
    "title": "Navigation",
    "parent": "skill-50",
    "branch": 4,
    "kind": "skill",
    "depth": 2,
    "description": "Experience implementing navigation."
  },
  {
    "id": "skill-55",
    "title": "A* Integration",
    "parent": "skill-54",
    "branch": 4,
    "kind": "skill",
    "depth": 3,
    "description": "Integrated an existing A* navigation tool alongside custom decision logic."
  },
  {
    "id": "skill-56",
    "title": "Collaboration & Supporting Skills",
    "parent": "core",
    "branch": 5,
    "kind": "branch",
    "depth": 1,
    "description": "Technical mentorship, production planning, cross-discipline collaboration, and clear technical communication."
  },
  {
    "id": "skill-57",
    "title": "Technical Mentorship",
    "parent": "skill-56",
    "branch": 5,
    "kind": "skill",
    "depth": 2,
    "description": "Mentored five student teams of 5–8 members, supporting technical development, debugging, production scope, and collaboration."
  },
  {
    "id": "skill-58",
    "title": "Debugging & Code Guidance",
    "parent": "skill-57",
    "branch": 5,
    "kind": "skill",
    "depth": 3,
    "description": "Supported five student teams of 5–8 members with technical development, debugging, and code guidance."
  },
  {
    "id": "skill-59",
    "title": "Production Planning",
    "parent": "skill-56",
    "branch": 5,
    "kind": "skill",
    "depth": 2,
    "description": "Experience implementing production Planning."
  },
  {
    "id": "skill-60",
    "title": "Scope, Responsibilities & Iteration",
    "parent": "skill-59",
    "branch": 5,
    "kind": "skill",
    "depth": 3,
    "description": "Experience implementing scope, Responsibilities & Iteration."
  },
  {
    "id": "skill-61",
    "title": "Cross-Discipline Collaboration",
    "parent": "skill-56",
    "branch": 5,
    "kind": "skill",
    "depth": 2,
    "description": "Experience implementing cross-Discipline Collaboration."
  },
  {
    "id": "skill-62",
    "title": "Technical Communication",
    "parent": "skill-56",
    "branch": 5,
    "kind": "skill",
    "depth": 2,
    "description": "Experience implementing technical Communication."
  },
  {
    "id": "skill-63",
    "title": "Supporting Languages",
    "parent": "skill-56",
    "branch": 5,
    "kind": "skill",
    "depth": 2,
    "description": "Python, HTML/CSS, and some Lua experience."
  },
  {
    "id": "skill-64",
    "title": "Python",
    "parent": "skill-63",
    "branch": 5,
    "kind": "skill",
    "depth": 3,
    "description": "Experience implementing python."
  },
  {
    "id": "skill-65",
    "title": "HTML/CSS & Lua",
    "parent": "skill-63",
    "branch": 5,
    "kind": "skill",
    "depth": 3,
    "description": "Experience with HTML/CSS and some Lua."
  },
  {
    "id": "skill-66",
    "title": "Level Design",
    "parent": "skill-1",
    "branch": 0,
    "kind": "skill",
    "depth": 2,
    "description": "Designed levels for a space shooter and a puzzle platformer."
  },
  {
    "id": "skill-67",
    "title": "Paper Prototyping",
    "parent": "skill-66",
    "branch": 0,
    "kind": "skill",
    "depth": 3,
    "description": "Sketched platforming routes and puzzles on paper before building them in Unity."
  },
  {
    "id": "skill-68",
    "title": "Unity 2D Physics",
    "parent": "skill-16",
    "branch": 1,
    "kind": "skill",
    "depth": 3,
    "description": "Worked with basic 2D physics in Unity while customizing a space shooter."
  },
  {
    "id": "skill-69",
    "title": "Input & Key Bindings",
    "parent": "skill-16",
    "branch": 1,
    "kind": "skill",
    "depth": 3,
    "description": "Set up keyboard controls in Unity."
  },
  {
    "id": "skill-70",
    "title": "Research & Academic Writing",
    "parent": "skill-62",
    "branch": 5,
    "kind": "skill",
    "depth": 3,
    "description": "Compared reporting across sources and used the findings to write an academic essay."
  },
  {
    "id": "skill-71",
    "title": "Media Literacy",
    "parent": "skill-62",
    "branch": 5,
    "kind": "skill",
    "depth": 3,
    "description": "Examined how feed personalization and tone can shape an understanding of the news."
  },
  {
    "id": "skill-72",
    "title": "2D Sprite Art & Animation",
    "parent": "skill-37",
    "branch": 2,
    "kind": "skill",
    "depth": 3,
    "description": "Drew and animated sprites for Late Night Shenanigans."
  },
  {
    "id": "skill-73",
    "title": "Debugging",
    "parent": "skill-39",
    "branch": 3,
    "kind": "skill",
    "depth": 2,
    "description": "Tracked down bugs in Late Night Shenanigans and tested how Parry Hero handled spawn requests."
  },
  {
    "id": "skill-74",
    "title": "Unity UI",
    "parent": "skill-15",
    "branch": 1,
    "kind": "skill",
    "depth": 2,
    "description": "Built interfaces in code for Prospector, player controls for Tactical Break, and a music player for Parry Hero."
  },
  {
    "id": "skill-75",
    "title": "UI Animation",
    "parent": "skill-37",
    "branch": 2,
    "kind": "skill",
    "depth": 3,
    "description": "Animated interface elements for a solitaire game in Unity."
  },
  {
    "id": "skill-76",
    "title": "JSON Configuration",
    "parent": "skill-39",
    "branch": 3,
    "kind": "skill",
    "depth": 2,
    "description": "Configured game objects from JSON files in Prospector."
  },
  {
    "id": "skill-77",
    "title": "Unity Gizmos",
    "parent": "skill-39",
    "branch": 3,
    "kind": "skill",
    "depth": 2,
    "description": "Drew the Tactical Break board using OnDrawGizmos."
  },
  {
    "id": "skill-78",
    "title": "Custom Physics",
    "parent": "skill-23",
    "branch": 1,
    "kind": "skill",
    "depth": 3,
    "description": "Wrote collision and bounce logic for Tactical Break without Unity’s built-in physics."
  },
  {
    "id": "skill-79",
    "title": "Audio Editing & Mixing",
    "parent": "skill-26",
    "branch": 2,
    "kind": "skill",
    "depth": 2,
    "description": "Edited dialogue on separate tracks in Adobe Audition and balanced the levels across voices."
  },
  {
    "id": "skill-80",
    "title": "Voice Acting",
    "parent": "skill-26",
    "branch": 2,
    "kind": "skill",
    "depth": 2,
    "description": "Performed a short script with a friend and recorded the dialogue for an audio play."
  },
  {
    "id": "skill-81",
    "title": "Video Production",
    "parent": "skill-56",
    "branch": 5,
    "kind": "skill",
    "depth": 2,
    "description": "Worked on short films, music videos, and video essays, from the first script to the final cut."
  },
  {
    "id": "skill-82",
    "title": "Cinematography",
    "parent": "skill-81",
    "branch": 5,
    "kind": "skill",
    "depth": 3,
    "description": "Framed and filmed shots for a short film."
  },
  {
    "id": "skill-83",
    "title": "Video Editing",
    "parent": "skill-81",
    "branch": 5,
    "kind": "skill",
    "depth": 3,
    "description": "Edited footage in Premiere Pro and adapted the same techniques to browser-based editors."
  },
  {
    "id": "skill-84",
    "title": "Editing to Music",
    "parent": "skill-81",
    "branch": 5,
    "kind": "skill",
    "depth": 3,
    "description": "Timed cuts and varied shot lengths to match the rhythm of a music track."
  },
  {
    "id": "skill-85",
    "title": "Graphic Design",
    "parent": "skill-56",
    "branch": 5,
    "kind": "skill",
    "depth": 2,
    "description": "Used type and imagery to tell a story in a single poster."
  },
  {
    "id": "skill-86",
    "title": "Photoshop",
    "parent": "skill-85",
    "branch": 5,
    "kind": "skill",
    "depth": 3,
    "description": "Combined imagery and text in Photoshop to create the Simple Wonders movie poster."
  },
  {
    "id": "skill-87",
    "title": "Typography & Composition",
    "parent": "skill-85",
    "branch": 5,
    "kind": "skill",
    "depth": 3,
    "description": "Used type size, spacing, and placement to establish the reading order of a poster."
  },
  {
    "id": "skill-88",
    "title": "Feelings First Design",
    "parent": "skill-1",
    "branch": 0,
    "kind": "skill",
    "depth": 2,
    "description": "Started with the feeling I wanted players to have and built the mechanics and feedback around it."
  },
  {
    "id": "skill-89",
    "title": "Rapid Prototyping",
    "parent": "skill-88",
    "branch": 0,
    "kind": "skill",
    "depth": 3,
    "description": "Tested ideas for Parry Hero before committing to a full build."
  },
  {
    "id": "skill-90",
    "title": "Player Behavior & Game Economies",
    "parent": "skill-62",
    "branch": 5,
    "kind": "skill",
    "depth": 3,
    "description": "Analyzed how players form expectations in Destiny 2 and how those expectations carry over into everyday life."
  },
  {
    "id": "skill-91",
    "title": "Light Blending & Scripting",
    "parent": "skill-30",
    "branch": 2,
    "kind": "skill",
    "depth": 3,
    "description": "Blended overlapping 2D lights and controlled them from C# scripts in Parry Hero."
  },
  {
    "id": "skill-92",
    "title": "Distance Culling",
    "parent": "skill-39",
    "branch": 3,
    "kind": "skill",
    "depth": 2,
    "description": "Used distance to determine which objects to keep active in generated levels."
  },
  {
    "id": "skill-93",
    "title": "Event Queues",
    "parent": "skill-18",
    "branch": 1,
    "kind": "skill",
    "depth": 3,
    "description": "Queued spawn requests in Parry Hero so the game could process them in order."
  },
  {
    "id": "project-0",
    "title": "Parry Hero",
    "description": "Independently programmed a Unity 2D platformer featuring parry boosts, slides, bunny hops, momentum chains, aimed kill dashes, slow-motion targeting, audio-reactive lighting, pooled lane spawning, and PNG level export/import.",
    "kind": "project",
    "branch": -1,
    "parents": [
      "skill-1",
      "skill-26",
      "skill-15",
      "skill-39"
    ],
    "x": 1300,
    "y": 980
  },
  {
    "id": "project-1",
    "title": "Ashes of Tower",
    "description": "Built a dynamic weapon system and implemented 7+ custom weapons with distinct functionality and combat behavior as a Senior Programmer at Spartasoft Studio.",
    "kind": "project",
    "branch": -1,
    "parents": [
      "skill-14",
      "skill-17",
      "skill-61"
    ],
    "x": 1530,
    "y": 1200
  },
  {
    "id": "project-2",
    "title": "Tales of Asteria",
    "description": "Implemented time cycles, farming with 12+ crops, crop spawning, planetary navigation, and switching between 2D and isometric perspectives.",
    "kind": "project",
    "branch": -1,
    "parents": [
      "skill-23",
      "skill-38",
      "skill-61"
    ],
    "x": 1300,
    "y": 1430
  },
  {
    "id": "project-3",
    "title": "Competitive AI Bot",
    "description": "Built decision systems for a class competition in a supplied game framework, choosing movement and combat actions. Used existing navigation tools alongside custom decision logic.",
    "kind": "project",
    "branch": -1,
    "parents": [
      "skill-51",
      "skill-52",
      "skill-55"
    ],
    "x": 1060,
    "y": 1200
  }
];
