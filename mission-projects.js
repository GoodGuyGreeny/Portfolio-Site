/*
 * Each key matches an Objective or an independent project group in the archive.
 * Use a unique project id and skill ids from skill-tree-data.js.
 * The optional shortTitle is used in the archive and Skill Tree lists.
 */
window.missionProjects = {
  'CAS 117': [
    {
      id: '2d-shooter',
      title: '2D Shooter',
      skills: ['skill-21', 'skill-68', 'skill-69', 'skill-66'],
      what: 'We started with a 2D space shooter that came with the prefabs and most of the scripts. I designed new levels and scripted my own power-ups.',
      why: 'We had to put our own spin on the game. Power-ups seemed like a fun way to get my feet wet with Unity scripting.',
      lesson: 'I learned how to use ScriptableObjects, set up key bindings, and work with Unity’s 2D physics.',
      url: 'https://palash-mathur.itch.io/2d-shooter-final-build',
      linkLabel: 'View on itch.io',
      image: 'images/missions/year-1/SideQuest 1.png',
      alt: 'The blue, white, and gold player ship from 2D Shooter.'
    },
    {
      id: '2d-platformer',
      title: '2D Platformer',
      skills: ['skill-66', 'skill-67'],
      what: 'I designed a series of levels for a 2D platformer, each built around a different puzzle mechanic.',
      why: 'Level design was giving me trouble, so I gave myself a challenge. Could I meet the assignment requirements by changing the levels alone, without touching the code?',
      lesson: 'I learned to prototype levels on paper, sketching out the jumps and working through the puzzles before building them in Unity.',
      url: 'https://palash-mathur.itch.io/2d-platformer-final-build',
      linkLabel: 'View on itch.io',
      image: 'images/missions/year-1/SideQuest 2.png',
      alt: 'A pixel-art astronaut stands on a small floating platform.'
    }
  ],
  'MI 101': [
    {
      id: 'news-comparison-essay',
      title: 'News Comparison Essay on “How Has the Immigration Influx Impacted Schools?”',
      shortTitle: 'News Comparison Essay',
      skills: ['skill-70', 'skill-71'],
      what: 'I compared how different news outlets covered the impact of immigration on schools. I looked at which articles surfaced in my feed and how the tone changed from one outlet to the next.',
      why: 'I knew my feed was personalized, but I’d never actually studied how that shaped the news I read.',
      lesson: 'I got better at researching sources and writing an academic argument. What stuck with me was how much a feed can shape my view of an issue before I even click an article.',
      url: 'https://docs.google.com/document/d/1PLOHI90ZhPHAhe3xDYtbj6E5YgHmUDQ9/edit?usp=sharing&ouid=112985522787730521637&rtpof=true&sd=true',
      linkLabel: 'Read essay',
      image: 'images/missions/year-1/SideQuest 4.png',
      alt: 'Title page of my MI 101 news comparison essay, dated October 10, 2024.'
    }
  ],
  'Winter Break': [
    {
      id: 'late-night-shenanigans',
      title: 'Late Night Shenanigans',
      skills: ['skill-37', 'skill-36', 'skill-72', 'skill-16', 'skill-73'],
      what: 'My friend doesn’t touch drugs. In this Jump King–inspired platformer, his character is already high and still has to get higher.',
      why: 'I’d read that MI 231 was brutal, so I spent winter break making a game to get a head start on the syllabus.',
      lesson: 'I practiced class-based programming and coroutines, set up a Cinemachine camera, drew and animated 2D sprites, and scripted Unity’s Animator. I also got better at debugging. Painfully.',
      url: 'https://palash-mathur.itch.io/late-night-shenanigans',
      linkLabel: 'View on itch.io',
      image: 'images/missions/year-1/SideQuest 3.png',
      alt: 'Two pixel-art characters at the foot of a climb through floating platforms in a forest.'
    }
  ],
  'MI 111': [
    {
      id: 'reflection-essays-on-games',
      title: 'Reflection Essays on Games',
      skills: ['skill-71', 'skill-70'],
      what: 'I wrote short journals and longer reviews about games we played and discussed in class, from Forza Horizon 5 to Hades. I looked at how design choices affected players and what each game brought to the industry.',
      why: 'I kept playing the same kinds of games. If I wanted to make games for a living, I needed to understand what people loved about genres I barely touched.',
      lesson: 'I learned to back up my opinions with examples from play. Even when a game wasn’t my thing, I could point to a mechanic and explain why it kept other players coming back.',
      url: 'https://drive.google.com/drive/folders/1sfZs-JjcoP8Rfco4E_4BVThUIHS7CFb5?usp=sharing',
      linkLabel: 'Read essays on Google Drive',
      image: 'images/missions/year-1/SideQuest 5.png',
      alt: 'A list of game reviews and journals covering Celeste, Hollow Knight, Forza Horizon 5, Hades, and more.'
    }
  ],
  'MI 231': [
    {
      id: 'space-shmup',
      title: 'SPACE SHMUP',
      skills: ['skill-16', 'skill-54'],
      what: 'I followed our class tutorial to build a space shooter with 3D ships on a 2D playfield. The game features power-ups and several enemy types, each with its own flight pattern.',
      why: 'Only Part 1 was required. I kept going with Part 2 because I wanted to understand the math behind the way the enemies flew.',
      lesson: 'I learned to use equations to calculate each ship’s position over time. Changing the equation gave enemies different flight patterns that players could learn to anticipate.',
      url: 'https://palash-mathur.itch.io/mi-231-space-shmup-pt2-palash-mathur',
      linkLabel: 'View on itch.io',
      image: 'images/missions/year-1/SideQuest 6.png',
      alt: 'An orange player ship and four blue enemy ships on a vertical starfield.'
    },
    {
      id: 'prospector',
      title: 'Prospector',
      skills: ['skill-75', 'skill-74', 'skill-76'],
      what: 'I recreated Prospector Solitaire in Unity, with a card layout, animated interface, and a running score.',
      why: 'Part 2 was optional again. This time I stuck around to learn how to animate the UI.',
      lesson: 'I learned to build the entire interface in code, configure game objects with JSON files, animate UI elements, and keep track of the player’s score.',
      url: 'https://palash-mathur.itch.io/mi-231-prospector-pt2-palash-mathur',
      linkLabel: 'View on itch.io',
      image: 'images/missions/year-1/SideQuest 7.png',
      alt: 'A prospector beside an ace of diamonds, with the solitaire tableau below and the deck in the upper right.'
    },
    {
      id: 'celeste-classic',
      title: 'Celeste Classic',
      skills: ['skill-3', 'skill-2', 'skill-68', 'skill-66'],
      what: 'I recreated Celeste Classic in Unity and designed a level that aimed to capture the feel of the original.',
      why: 'The assignment was to match the original mechanics as closely as possible, going by feel alone. How late could I jump after walking off a ledge? How early could I press jump before landing?',
      lesson: 'I learned to tune Unity’s 2D physics to capture the movement of an 8-bit platformer. Coyote time and jump buffering gave me control over how forgiving those jumps felt.',
      url: 'https://palash-mathur.itch.io/mi-231-celeste-classic',
      linkLabel: 'View on itch.io',
      image: 'images/missions/year-1/SideQuest 8.png',
      alt: 'A pixel-art mountain room with snowy ledges, spikes, and a pink flower above the starting platform.'
    },
    {
      id: 'tactical-break',
      title: 'Tactical Break',
      skills: ['skill-77', 'skill-78', 'skill-74'],
      what: 'Chess meets brick breaker in a turn-based PvP game. I drew the board with Unity Gizmos and built the rest with Unity UI. No colliders, no built-in physics.',
      why: 'I’d barely touched Gizmos or Unity UI, so I challenged myself to build a whole game with just those two tools.',
      lesson: 'I learned to draw the board with OnDrawGizmos. Writing my own physics forced me to spell out in code exactly when the ball should bounce and which way it should go.',
      url: 'https://palash-mathur.itch.io/mi-231-final-game-project-tactical-break',
      linkLabel: 'View on itch.io',
      image: 'images/missions/year-1/SideQuest 9.png',
      alt: 'A two-player grid of white and pink blocks between blue and red panels, with a message marking Player 1’s turn.'
    }
  ],
  'CAS 112': [
    {
      id: 'audio-play',
      title: 'Audio Play',
      skills: ['skill-79', 'skill-80'],
      what: 'I wrote a short script around an assigned theme, voiced it with a friend, and mixed our recordings in Adobe Audition.',
      why: 'I took CAS 112 to get more comfortable with design and creative software. I’d never had an Adobe subscription before, so I was pretty excited to get my hands on Audition.',
      lesson: 'I learned to give each voice its own track and balance the levels so you could follow the conversation without reaching for the volume knob.',
      url: 'https://drive.google.com/file/d/1qogrvFfdds_G720itF38jCFIPYaKWUoA/view?usp=sharing',
      linkLabel: 'Listen on Google Drive',
      image: 'images/missions/year-2/SideQuest - 10.png',
      alt: 'An Adobe Audition session with two alternating dialogue tracks beneath the background audio.'
    },
    {
      id: 'short-movie',
      title: 'Short Movie',
      skills: ['skill-82', 'skill-83'],
      what: 'We wrote, shot, and edited a short film called Abraca-Later. I spent most of my time behind the camera and in the edit.',
      why: 'I wanted to see how much I could tell a viewer just by framing a shot and choosing when to cut. Plus, I got to use Premiere Pro. Love the software. Adobe and I have our differences.',
      lesson: 'I got comfortable enough with editing that I can open a free browser editor and get the cut I want. I know what I’m looking for now, even when all the buttons move.',
      url: 'https://youtu.be/BsM0td9-oPw',
      linkLabel: 'Watch on YouTube',
      image: 'images/missions/year-2/SideQuest - 11.png',
      alt: 'The Abraca-Later title card in purple lettering surrounded by blue stars.'
    },
    {
      id: 'music-video',
      title: 'Music Video',
      skills: ['skill-84', 'skill-83'],
      what: 'I cut together a music video using the audio samples we were given and stock footage I found online.',
      why: 'I wanted to see if I could make a bunch of unrelated clips feel like they belonged in the same video. This time, the music would guide the edit.',
      lesson: 'I learned when to cut on a beat and when to let a shot breathe. Moving a cut by a few frames could make the whole sequence feel more connected to the track.',
      url: 'https://youtu.be/55VvrU_Q5-A',
      linkLabel: 'Watch on YouTube',
      image: 'images/missions/year-2/SideQuest - 12.png',
      alt: 'A shopper and a vendor at a market stall piled with oranges and apples.'
    },
    {
      id: 'simple-wonders',
      title: 'Movie Poster in Photoshop',
      skills: ['skill-87', 'skill-86'],
      what: 'I made a movie poster in Photoshop. The one constraint was the title, “Simple Wonders.”',
      why: 'You’ve probably guessed it by now. More design practice. This time I had to get the idea across in a single image.',
      lesson: 'I learned how type size, spacing, and placement guide the eye. Putting “Wonders” up in the clouds let the title stand out while keeping the two figures in the field tiny.',
      url: 'https://drive.google.com/file/d/10pZ2ZSH1UFEevz9IHlZyDCe9cVt95Kc6/view?usp=sharing',
      linkLabel: 'View poster on Google Drive',
      image: 'images/missions/year-2/SideQuest 13.png',
      alt: 'The Simple Wonders poster shows two small figures in a field of yellow flowers under a vast, cloudy sky.'
    }
  ],
  'MI 230': [
    {
      id: 'parry-hero',
      title: 'Parry Hero',
      skills: ['skill-88', 'skill-7', 'skill-9', 'skill-5', 'skill-12', 'skill-30', 'skill-89', 'skill-60'],
      what: 'I made a precision platformer where you chain parries, slides, and dashes to go as fast as possible.',
      why: 'MI 230 changed how I design games. I call it “Feelings First.” I start by asking what I want the player to feel, then figure out how to code it. For Parry Hero, it was the rush of stringing together a perfect run without losing speed.',
      lesson: 'I learned to prototype an idea before committing to a full build and cut features that didn’t serve that feeling. Getting the movement right was only part of it. I could also use the music and lighting to make that speed feel real.',
      url: 'https://youtu.be/1Lhd4_qo5sI',
      linkLabel: 'Watch on YouTube',
      image: 'images/missions/year-2/SideQuest 14.png',
      alt: 'The Parry Hero video closes with “Thank You!!” over a blue pixel-art skyline.'
    }
  ],
  'MI 339': [
    {
      id: 'magic-circles-and-destiny-2',
      title: 'Magic Circles and Destiny 2',
      skills: ['skill-90', 'skill-71', 'skill-83'],
      what: 'I made a video essay about Destiny 2 and the “magic circle,” the boundary between a game and everyday life.',
      why: 'We could write an essay or make a video. I already had a bunch of ideas for how to show what I meant, and I wanted another excuse to open Premiere Pro.',
      lesson: 'I learned how players set expectations for each other in a game’s economy. Looking at Destiny 2 made me question where the magic circle ends when those expectations follow people outside the game.',
      url: 'https://youtu.be/7IrFhNgK31I',
      linkLabel: 'Watch video essay on YouTube',
      image: 'images/missions/year-2/SideQuest 15.png',
      alt: 'I’m speaking to the camera with two Destiny 2 screenshots in the upper corners.'
    }
  ],
  'MI 431': [
    {
      id: 'parry-hero-lighting-update',
      title: 'Parry Hero – Lighting Update',
      skills: ['skill-31', 'skill-91', 'skill-16'],
      what: 'I took what I’d learned from a Unity lighting tutorial and gave Parry Hero’s 2D lighting an upgrade.',
      why: 'Each MI 431 project started with research. Then we could try what we’d learned in a new game or bring it into an existing one. Obviously, I went straight back to my magnum opus, Parry Hero.',
      lesson: 'I learned how different types of 2D lights work, how to blend them where they overlap, and how to control them through C# scripts.',
      url: 'https://mediaspace.msu.edu/media/MI+431+Week+5+Monday+-+Proj+1+Creative+Presentations+Group+1.mp4/1_w10jo8qo?st=2280',
      linkLabel: 'Watch presentation at 38:00',
      image: 'images/missions/year-2/SideQuest - 16.png',
      alt: 'The 2D Lighting presentation slide pairs a forest campsite with a neon city skyline.'
    },
    {
      id: 'parry-hero-sound-reactive-lighting',
      title: 'Parry Hero – Sound Reactive Lighting',
      skills: ['skill-30', 'skill-28', 'skill-27'],
      what: 'I split the lighting in Parry Hero into three sections. One reacts to the bass, one to the mids, and one to the highs.',
      why: 'The idea hit me out of nowhere. What if you could see the different parts of a song as you played? I couldn’t get it out of my head, so I built it.',
      lesson: 'I learned to separate a song into frequency bands and use the strength of each band to control its own set of lights. That way, a bass hit could light up one section while the others followed the rest of the track.',
      url: 'https://mediaspace.msu.edu/media/t/1_z6bxtzyx?st=3870',
      linkLabel: 'Watch presentation at 1:04:30',
      image: 'images/missions/year-2/SideQuest - 16png.png',
      alt: 'The Sound Reactivity title over an orange waveform made of glowing dots.'
    },
    {
      id: 'parry-hero-level-generation',
      title: 'Parry Hero – Level Generation',
      skills: ['skill-44', 'skill-43', 'skill-28', 'skill-74', 'skill-40', 'skill-92'],
      what: 'I built a tool that takes a song, generates a Parry Hero level, and records the layout as a color-coded PNG. I can edit the image, load it back into the game, and play the revised level.',
      why: 'Level design still kicks my ass. I figured I could use my coding skills to make trying a new layout as easy as changing a few pixels.',
      lesson: 'I built the music player and its UI, used frequency bands to decide what to spawn, and learned to read and write pixel data. I also used object pooling to reuse objects and distance culling to skip ones too far away.',
      url: 'https://mediaspace.msu.edu/media/t/1_fxwftcm6?st=2970',
      linkLabel: 'Watch presentation at 49:30',
      image: 'images/missions/year-2/SideQuest 17.png',
      alt: 'The Level Generation title surrounded by glowing purple squares on a grid.'
    },
    {
      id: 'parry-hero-event-queue',
      title: 'Parry Hero – Event Queue',
      skills: ['skill-93', 'skill-19', 'skill-73'],
      what: 'I built an event queue for Parry Hero. My spawner script adds spawn requests to the queue, and the game processes them in order.',
      why: 'I wanted to test where my game’s architecture would break down, starting with how it handled spawning objects.',
      lesson: 'I learned how broadcasters and listeners pass events around, how active and passive listeners differ, and when it makes sense to queue a request for later instead of handling it immediately.',
      url: 'https://mediaspace.msu.edu/media/t/1_521ur6j2?st=2160',
      linkLabel: 'Watch presentation at 36:00',
      image: 'images/missions/year-2/SideQuest 18.png',
      alt: 'The Event Queue research presentation title on a patterned blue background.'
    }
  ]
};
