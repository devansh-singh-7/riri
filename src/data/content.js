// src/data/content.js
// ─────────────────────────────────────────────────────────────
//  All site copy & metadata lives here.
// ─────────────────────────────────────────────────────────────

const content = {
  // ── Meta ──────────────────────────────────────────────────
  name: "Riya",

  birthdayMessage: "Happy Birthday, Riya ❤️",

  // ── First Met ─────────────────────────────────────────────
  firstMet: {
    title: "The Lobby That Stuck",
    story:
      "Call of Duty ke ek match mein mile the—bas teammates, nothing more. I thought we'd disappear from each other's friends list after the round.\n\nBut one post-game chat turned into a running commentary, then a hundred more. Ab tumhare bina lobby thodi khaali lagti hai. Unexpected plot twist, Mataji.",
    photos: [
      {
        src: "/images/cafe-selfie.webp",
        alt: "A favorite moment together",
        caption: "Ek queue se shuru hua, ab memories ki gallery bhar gayi ❤️",
      },
      {
        src: "/images/fries.webp",
        alt: "A snack break together",
        caption: "Camera dekhte hi dono ka 'normal photo' mode activate ho jaata hai.",
      },
      {
        src: "/images/icecream.webp",
        alt: "Ice cream and good company",
        caption: "Ice cream, a camera roll, and no shortage of opinions.",
      },
    ],
    date: "Since Day 1",
  },

  // ── Grateful ──────────────────────────────────────────────
  // Each card: a small reason you're glad she exists.
  grateful: [
    {
      title: "Conversations That Wander",
      text: "Ek topic se shuru hote hain, phir pata nahi kaise kisi aur hi kahani pe pahunch jaate hain. I love that.",
      photo: "/images/fries.webp",
    },
    {
      title: "No Fixing Required",
      text: "When I need to talk, tum solutions thopne ke bajaye pehle sun leti ho. That kind of care stays with me.",
      photo: null,
    },
    {
      title: "The 'Last One' Lie",
      text: "Hum 'bas ek aur' bolke queue mein wapas aa jaate hain. Sleep schedule loses, we call it a win.",
      photo: "/images/icecream.webp",
    },
    {
      title: "No Pretend Version",
      text: "Jo sochti ho seedha bolti ho; tumhare saath guessing games ki zaroorat nahi.",
      photo: null,
    },
    {
      title: "Crisis Management (Mostly)",
      text: "Meri uljhi hui plans dekh ke pehle eyebrow raise, phir somehow solution bhi nikaal leti ho. Respect.",
      photo: "/images/cafe-selfie.webp",
    },
    {
      title: "Family, By Choice",
      text: "Kuch log aate hain aur apne aap ghar waale ban jaate hain. Tum bilkul waisi ho.",
      photo: null,
    },
  ],
  gratefulBonus: "Big sis award goes to you—no appeals, no recounts ❤️",

  // ── Future Dreams ─────────────────────────────────────────
  // Things you two are going to do / become.
  future: [
    {
      title: "After-Hours Adventures",
      text: "12:30 AM game nights, questionable strategies, and plans made with absolutely zero research.",
      icon: "star",
    },
    {
      title: "Out-of-Office Plans",
      text: "Let's find new places, get mildly lost, debate directions like it's a competitive sport—and you'll help me keep my trip-planning anxiety in check.",
      icon: "passport",
    },
    {
      title: "Jokes with No Context",
      text: "More blurry photos, callbacks nobody else understands, and stories that need no explanation between us.",
      icon: "camera",
    },
    {
      title: "Lifetime Pass",
      text: "You're stuck with me, Mataji—terms include surprise check-ins and truly terrible puns.",
      icon: "sparkles",
    },
  ],

  // ── Dodge Captions ────────────────────────────────────────
  dodgeCaptions: [
    "respawn pending",
    "plot twist pending",
    "lag spike legend",
    "queen of side quests",
    "dramatic exit",
    "Kuromi-approved",
  ],

  // ── "no" Button Escape Captions ───────────────────────────
  noCaptions: [
    "not so fast",
    "big sis says try again",
    "Kuromi saw that",
    "arey, YES dabao",
    "suspicious choice",
    "Mataji, wrong answer",
  ],

  // ── Easter Eggs ───────────────────────────────────────────
  easterEggs: {
    heroLine:
      "secret mil gaya—yeh chhota sa corner sirf tumhare naam.",
    finaleSignoff:
      "dil se, and with lots of love — happy birthday, Mataji.",
  },

  // ── Character Speech Lines ────────────────────────────────
  characterLines: {
    skully: [
      "psst... cake pe nazar hai meri ✨",
      "bow theek hai? took me all morning.",
      "birthday mode: ON, Mataji! ❤️",
    ],
    batBuddy: [
      "wings ready, party pending!",
      "NO pe click? Main ud ke button chhupa dunga!",
      "party mein milte hain—don't be late!",
    ],
    cupcakeMonster: [
      "I'm not grumpy, I'm just waiting for cake.",
      "that cherry is spoken for, thank you very much.",
      "fine, you may have the first slice 🎂",
    ],
    riya: [
      "haan haan, main sun rahi hoon.",
      "next trip: you pick the playlist.",
      "bas bas, ab cake kaato.",
    ],
    me: [
      "co-op partner for life (you still pick the map).",
      "officially your unpaid hype squad.",
      "your support system, even when I pretend I don't need one ❤️",
    ],
  },

  // ── Finale ────────────────────────────────────────────────
  finale:
    "You have a talent for turning an ordinary day into a story we keep retelling. I hope this birthday starts a year full of those moments, plenty of good food, and the kind of surprises that beat even your best-laid plans. Khush raho hamesha, Mataji. Happy Birthday! ❤️🎂",
};

export default content;
