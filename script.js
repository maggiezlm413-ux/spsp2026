const pages = Array.from(document.querySelectorAll(".page"));
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const indicator = document.getElementById("page-indicator");

let current = 0;

function render() {
  pages.forEach((p, i) => {
    p.classList.toggle("is-active", i === current);
  });

  prevBtn.disabled = current === 0;
  nextBtn.disabled = current === pages.length - 1;

  if (indicator) {
    indicator.textContent = `Page ${current + 1} of ${pages.length}`;
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

prevBtn.addEventListener("click", () => {
  if (current > 0) {
    current -= 1;
    render();
  }
});

nextBtn.addEventListener("click", () => {
  if (current < pages.length - 1) {
    current += 1;
    render();
  }
});

render();
















// click sparkle effect

document.addEventListener("click", function (e) {
  const sparkleCount = 8;

  for (let i = 0; i < sparkleCount; i++) {
    const sparkle = document.createElement("span");
    sparkle.className = "sparkle";
    document.body.appendChild(sparkle);

    const size = Math.random() * 6 + 4;
    sparkle.style.width = size + "px";
    sparkle.style.height = size + "px";

    sparkle.style.left = e.clientX + "px";
    sparkle.style.top = e.clientY + "px";

    const angle = Math.random() * 2 * Math.PI;
    const distance = Math.random() * 60 + 20;

    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;

    sparkle.animate(
      [
        { transform: "translate(0, 0)", opacity: 1 },
        { transform: `translate(${x}px, ${y}px)`, opacity: 0 }
      ],
      {
        duration: 600,
        easing: "ease-out"
      }
    );

    setTimeout(() => sparkle.remove(), 600);
  }
});





// curtain expand animation

document.querySelectorAll(".curtain-toggle").forEach(button => {
  button.addEventListener("click", () => {
    const targetId = button.getAttribute("data-target");
    const content = document.getElementById(targetId);

    button.classList.toggle("active");

    if (content.style.maxHeight) {
      content.style.maxHeight = null;
    } else {
      content.style.maxHeight = content.scrollHeight + "px";
    }
  });
});


// page 2 highlight tokens with scroll-friendly expand

function closeAllRQ() {
  document.querySelectorAll(".hl-token").forEach((b) => b.classList.remove("is-active"));
  document.querySelectorAll(".rq-expand").forEach((box) => box.classList.remove("is-open"));
}

document.querySelectorAll(".hl-token").forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetId = btn.getAttribute("data-group");
    const box = document.getElementById(targetId);

    const already = btn.classList.contains("is-active");
    closeAllRQ();

    if (!already) {
      btn.classList.add("is-active");
      if (box) {
        box.classList.add("is-open");
        box.style.maxHeight = box.scrollHeight + "px";
        box.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }
  });
});

function initScratchCard(card) {
  const wrap = card.querySelector(".scratch-wrap");
  const canvas = card.querySelector(".scratch-canvas");
  const ctx = canvas.getContext("2d");

  let dpr = window.devicePixelRatio || 1;
  let isDown = false;
  let last = null;

  function resizeCanvas() {
    const rect = wrap.getBoundingClientRect();
    dpr = window.devicePixelRatio || 1;

    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    canvas.style.width = rect.width + "px";
    canvas.style.height = rect.height + "px";

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);

    paintCover(rect.width, rect.height);
  }

  function paintCover(w, h) {
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = "rgba(160, 190, 200, 0.9)";
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "rgba(255,255,255,0.25)";
    for (let i = 0; i < 160; i++) {
      const x = Math.random() * w;
      const y = Math.random() * h;
      const r = Math.random() * 1.8 + 0.5;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = "rgba(255,255,255,0.95)";
    ctx.font = "700 14px ui-sans-serif, system-ui";
    ctx.fillText("Scratch to reveal", 14, 22);
  }

  function getPos(evt) {
    const rect = canvas.getBoundingClientRect();
    const t = evt.touches ? evt.touches[0] : evt;
    return { x: t.clientX - rect.left, y: t.clientY - rect.top };
  }

  function brushRadius() {
    const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    return isTouch ? 32 : 20;
  }

  function eraseLine(a, b) {
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = brushRadius() * 2;

    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }

  function onDown(evt) {
    isDown = true;
    last = getPos(evt);
    eraseLine(last, last);
  }

  function onMove(evt) {
    if (!isDown) return;
    evt.preventDefault();
    const now = getPos(evt);
    eraseLine(last, now);
    last = now;
  }

  function onUp() {
    isDown = false;
    last = null;
  }

  canvas.addEventListener("mousedown", onDown);
  canvas.addEventListener("mousemove", onMove);
  window.addEventListener("mouseup", onUp);

  canvas.addEventListener("touchstart", onDown, { passive: false });
  canvas.addEventListener("touchmove", onMove, { passive: false });
  window.addEventListener("touchend", onUp);

  const ro = new ResizeObserver(resizeCanvas);
  ro.observe(wrap);
  resizeCanvas();
}

document.querySelectorAll(".scratch-card").forEach(initScratchCard);



document.getElementById("enterPilot")?.addEventListener("click", () => {
  const nextPage = document.querySelector('[data-page="3"]');
  const current = document.querySelector(".page.is-active");

  if (nextPage && current) {
    current.classList.remove("is-active");
    nextPage.classList.add("is-active");

    window.scrollTo({ top: 0, behavior: "smooth" });
  }
});


const stage = document.getElementById("bubbleStage");
const drawer = document.getElementById("responseDrawer");
const responseTitle = document.getElementById("responseTitle");
const responseBody = document.getElementById("responseBody");

const resetBtn = document.getElementById("resetBubbles");
const closeDrawerBtn = document.getElementById("closeDrawer");

function clearStage() {
  while (stage.firstChild) stage.removeChild(stage.firstChild);
}

function openDrawer(title, body) {
  responseTitle.textContent = title;
  responseBody.textContent = body;
  drawer.classList.add("is-open");
}

function closeDrawer() {
  drawer.classList.remove("is-open");
}

closeDrawerBtn?.addEventListener("click", closeDrawer);

function randomBetween(a, b) {
  return a + Math.random() * (b - a);
}

const asianWords = [
  { word: "international", clickable: false },
  { word: "english", clickable: true, response: "Replace with one original response about language or fluency." },
  { word: "smell", clickable: true, response: "Replace with one original response about food smell or comments." },
  { word: "fridge", clickable: false },
  { word: "roommate", clickable: true, response: "Replace with one original response involving roommates or shared space." },
  { word: "kimchi", clickable: false },
  { word: "intersection", clickable: false },
  { word: "microaggression", clickable: false },
  { word: "coming", clickable: false },
  { word: "student", clickable: false }
];

function placeBubbles(words, groupLabel) {
  clearStage();
  closeDrawer();

  const rect = stage.getBoundingClientRect();
  const pad = 14;

  words.forEach((item) => {
    const b = document.createElement("button");
    b.className = "bubble float";
    b.type = "button";
    b.textContent = item.word;

    const left = randomBetween(pad, Math.max(pad, rect.width - 150));
    const top = randomBetween(pad, Math.max(pad, rect.height - 80));

    b.style.left = left + "px";
    b.style.top = top + "px";

    b.style.setProperty("--dx", randomBetween(-18, 18) + "px");
    b.style.setProperty("--dy", randomBetween(-16, 16) + "px");
    b.style.setProperty("--dur", randomBetween(2.8, 4.4) + "s");

    if (item.clickable) {
      b.addEventListener("click", () => {
        b.classList.remove("float");
        b.classList.add("pop");
        setTimeout(() => {
          b.remove();
          openDrawer(`${groupLabel} · "${item.word}"`, item.response);
        }, 240);
      });
    } else {
      b.addEventListener("click", () => {
        b.classList.add("pop");
        setTimeout(() => b.remove(), 220);
      });
    }

    stage.appendChild(b);
  });
}

resetBtn?.addEventListener("click", () => {
  placeBubbles(asianWords, "Asian women");
});

placeBubbles(asianWords, "Asian women");

(function () {
  const stage = document.getElementById("bubbleStage");
  const drawer = document.getElementById("responseDrawer");
  const responseTitle = document.getElementById("responseTitle");
  const responseBody = document.getElementById("responseBody");

  const resetBtn = document.getElementById("resetBubbles");
  const closeDrawerBtn = document.getElementById("closeDrawer");

  if (!stage) return;

  function clearStage() {
    while (stage.firstChild) stage.removeChild(stage.firstChild);
  }

  function openDrawer(title, body) {
    if (!drawer) return;
    responseTitle.textContent = title;
    responseBody.textContent = body;
    drawer.classList.add("is-open");
  }

  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove("is-open");
  }

  closeDrawerBtn?.addEventListener("click", closeDrawer);

  function randomBetween(a, b) {
    return a + Math.random() * (b - a);
  }

  function sizeFromCount(n, minN, maxN) {
    if (maxN === minN) return { font: 16, padY: 12, padX: 16 };
    const t = (n - minN) / (maxN - minN);

    return {
      font: Math.round(14 + t * 14),
      padY: Math.round(10 + t * 10),
      padX: Math.round(14 + t * 16)
    };
  }

const asianWords = [
  {
  word: "international",
  n: 7,
  clickable: true,
  response: `I was told that I was a good writer for being an "international student" in high school. I went to an international school that had an American curriculum and the instructor was aware of that beforehand.

I felt like I was getting underestimated and that I only received a good grade because of lowered expectations, not because my writing was genuinely strong.`
},

  { word: "english", n: 16 },
  { word: "smell", n: 14 },
  {
  word: "roommate",
  n: 6,
  clickable: true,
  response: `I currently live in a triple dorm room, and my roommates and I have a shared fridge in the room. I'm from an Asian country, so I'd usually have Asian food in the fridge, which includes kimchi. I'm aware that kimchi can have a smell, so I've always made sure to close the lid of the jar tightly and also put another plastic bag over it.

About a month ago, we started noticing that the fridge had a pungent smell, so my roommate A and I took everything out of the fridge, smelled them one by one to check, cleaned the fridge, put in baking soda, and sealed everything that could smell. During this process, we figured out that the smell was coming from roommate B's rotten eggs.

After this, the smell kept persisting, and we later realized it was the freezer ice absorbing odor. A few days later, roommate B cut up raw onions and kept them in the fridge unsealed. I joked that this time we knew where the smell was coming from. She then said, "Girl, both of us know where the smell that roommate A has been complaining about is coming from."

When I asked what she meant, she accused my kimchi. I explained that it was sealed and double-bagged, but she still opened the fridge to check. This made me feel angry because it sounded like she assumed I knew it was my fault but wasn't doing anything. She has shown microaggressions toward me before related to my culture, so even though kimchi can smell, the broader pattern made this feel like a microaggression.`
},

  { word: "kimchi", n: 12 },
  { word: "fridge", n: 11 },
  { word: "accent", n: 10 },
  { word: "microaggression", n: 9 },
  { word: "intersection", n: 9 },
  { word: "student", n: 8 },
  { word: "class", n: 8 },
  { word: "food", n: 7 },
  { word: "culture", n: 7 },
  { word: "family", n: 6 },
  { word: "joke", n: 6 },
  { word: "comment", n: 5 },
  { word: "group", n: 5 },
  { word: "experience", n: 4 },
  { word: "assume", n: 4 },
  { word: "identity", n: 3 }
];


  function placeBubbles(words, label) {
    clearStage();
    closeDrawer();

    const rect = stage.getBoundingClientRect();
    const pad = 20;

    const counts = words.map(w => w.n);
    const minN = Math.min(...counts);
    const maxN = Math.max(...counts);

    words.forEach((item) => {
     const b = document.createElement("button");
b.className = "bubble float";
b.type = "button";
b.textContent = item.word;

if (item.clickable) {
  b.classList.add("clickable");
}


      const s = sizeFromCount(item.n, minN, maxN);
      b.style.fontSize = s.font + "px";
      b.style.padding = `${s.padY}px ${s.padX}px`;

      const left = randomBetween(pad, Math.max(pad, rect.width - 170));
      const top = randomBetween(pad, Math.max(pad, rect.height - 90));

      b.style.left = left + "px";
      b.style.top = top + "px";

      b.style.setProperty("--dx", randomBetween(-18, 18) + "px");
      b.style.setProperty("--dy", randomBetween(-16, 16) + "px");
      b.style.setProperty("--dur", randomBetween(3, 5) + "s");

      b.addEventListener("click", () => {
        b.classList.remove("float");
        b.classList.add("pop");

        setTimeout(() => {
          b.remove();

          if (item.clickable) {
            openDrawer(`${label} | ${item.word}`, item.response);
          }
        }, 240);
      });

      stage.appendChild(b);
    });
  }

  resetBtn?.addEventListener("click", () => {
    placeBubbles(asianWords, "Asian women");
  });

  placeBubbles(asianWords, "Asian women");
})();



(function () {
  const stage = document.getElementById("bubbleStage");
  const drawer = document.getElementById("responseDrawer");
  const responseTitle = document.getElementById("responseTitle");
  const responseBody = document.getElementById("responseBody");

  const resetBtn = document.getElementById("resetBubbles");
  const closeDrawerBtn = document.getElementById("closeDrawer");
  const sampleNote = document.getElementById("sampleNote");

  if (!stage) return;

  function clearStage() {
    while (stage.firstChild) stage.removeChild(stage.firstChild);
  }

  function openDrawer(title, body) {
    if (!drawer) return;
    responseTitle.textContent = title;
    responseBody.textContent = body;
    drawer.classList.add("is-open");
  }

  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove("is-open");
  }

  closeDrawerBtn?.addEventListener("click", closeDrawer);

  function randomBetween(a, b) {
    return a + Math.random() * (b - a);
  }

  function sizeFromCount(n, minN, maxN) {
    if (maxN === minN) return { font: 16, padY: 12, padX: 16 };
    const t = (n - minN) / (maxN - minN);
    return {
      font: Math.round(14 + t * 14),
      padY: Math.round(10 + t * 10),
      padX: Math.round(14 + t * 16)
    };
  }

  const roommateStory = `I currently live in a triple dorm room, and my roommates and I have a shared fridge in the room. I'm from an Asian country, so I'd usually have Asian food in the fridge, which includes kimchi. I'm aware that kimchi can have a smell, so I've always made sure to close the lid of the jar tightly and also put another plastic bag over it. About a month ago, we started noticing that the fridge had a pungent smell, so my roommate A and I took everything out of the fridge, smelled them one by one to check, cleaned the fridge, put in baking soda, and sealed everything that could smell. During this process, we figured out that the smell was coming from roommate B's rotten eggs (which we notified her about afterwards and threw the eggs away). After this, the smell kept persisting, and we couldn't figure out where else it was coming from (roommate A and I eventually figured out that it was the ice in the freezer that absorbed the smell, but this doesn't really matter). Then, a few days later, roommate B cut up her raw onions and kept them in our fridge without sealing it up, so the fridge smelled exactly like onions, and I joked with her saying that this time we know where the smell is coming from. Then, she said to me, "Girl, both of us know where the smell that roommate A has been complaining about is coming from." I asked her what she meant, and she rudely remarked that it was my kimchi. I told her that it can't be possible because it is in a sealed jar, bagged up, and it has another layer of a ziplock bag over it. She didn't believe me, so she went to open the fridge to look at it herself. This made me feel very angry because the way she said it sounded like she was accusing me that I knew it was my food, but I'm not doing anything about it, which isn't the case. I was also mad that she didn't believe me and had to see it for herself. Roommate B has always shown microaggressions to me in multiple instances, so even though this situation might seem neutral in that kimchi really can smell, but a lot of the microaggressions she's inflicted on me are also related to my culture, so I feel like this situation also fits under microaggression.`;

  const internationalStory = `I was told that I was a good writer for being an "international student" in high school. I went to an international school that had an American curriculum and the instructor was aware of that beforehand. I felt like I was getting underestimated and that I only got a good grade because of that, not because my writing was truly good.`;

  const seniorAssassinStory = `In my senior year, we were doing a senior class tradition called "Senior Assassin" where each person gets a target (and has to eliminate them before the round ends) as well as an assassin (who has to get their target before the round ends). My assassin chased me down and cornered me while I was on my way to track practice, and I ended up running into a bush so he was able to get me. He had taken a video (as part of the rules) and it got posted on Instagram reels as a senior assassin "update" and my [White] friend who saw it made a joke and said that "[I] would not have survived the underground railroad" if I was a slave and laughed it off like it was nothing.`;

  const data = {
    asian: {
      label: "Asian women",
      sample: "Sample shown here: Asian women undergraduate students at Tufts University (Pilot Study 1).",
      stageClass: "",
      words: [
        { word: "smell", n: 9, clickable: true, response: "You can keep this as is, or replace it with another response later." },
        { word: "fridge", n: 8, clickable: false },
        { word: "english", n: 7, clickable: false },
        { word: "international", n: 7, clickable: true, response: internationalStory },
        { word: "roommate", n: 6, clickable: true, response: roommateStory },
        { word: "coming", n: 4, clickable: false },
        { word: "intersection", n: 4, clickable: false },
        { word: "kimchi", n: 4, clickable: false },
        { word: "truck", n: 4, clickable: false },
        { word: "student", n: 4, clickable: false },
        { word: "asian", n: 3, clickable: false },
        { word: "driver", n: 3, clickable: false },
        { word: "microaggression", n: 3, clickable: false },
        { word: "stop", n: 3, clickable: false },
        { word: "week", n: 3, clickable: false },
        { word: "feel", n: 3, clickable: false },
        { word: "food", n: 3, clickable: false },
        { word: "surprised", n: 3, clickable: false },
        { word: "lot", n: 3, clickable: false },
        { word: "assuming", n: 2, clickable: false }
      ]
    },

    black: {
      label: "Black women",
      sample: "Sample shown here: Black women undergraduate students at Tufts University (Pilot Study 1).",
      stageClass: "is-black",
      words: [
        { word: "black", n: 5, clickable: false },
        { word: "assassin", n: 4, clickable: true, response: seniorAssassinStory },
        { word: "senior", n: 4, clickable: true, response: seniorAssassinStory },
        { word: "mom", n: 3, clickable: false },
        { word: "creole", n: 2, clickable: false },
        { word: "round", n: 2, clickable: false },
        { word: "speaking", n: 2, clickable: false },
        { word: "target", n: 2, clickable: false },
        { word: "class", n: 2, clickable: false },
        { word: "girl", n: 2, clickable: false },
        { word: "speak", n: 2, clickable: false },
        { word: "white", n: 2, clickable: false },
        { word: "aave", n: 1, clickable: false },
        { word: "chased", n: 1, clickable: false },
        { word: "bush", n: 1, clickable: false }
      ]
    }
  };

  let active = "asian";

  function placeBubbles(groupKey) {
    clearStage();
    closeDrawer();

    const group = data[groupKey];
    active = groupKey;

    stage.classList.toggle("is-black", group.stageClass === "is-black");
    if (sampleNote) sampleNote.textContent = group.sample;

    const rect = stage.getBoundingClientRect();
    const pad = 20;

    const counts = group.words.map(w => w.n);
    const minN = Math.min(...counts);
    const maxN = Math.max(...counts);

    group.words.forEach((item) => {
      const b = document.createElement("button");
      b.className = "bubble float";
      b.type = "button";
      b.textContent = item.word;

      if (item.clickable) b.classList.add("clickable");

      const s = sizeFromCount(item.n, minN, maxN);
      b.style.fontSize = s.font + "px";
      b.style.padding = `${s.padY}px ${s.padX}px`;

      const left = randomBetween(pad, Math.max(pad, rect.width - 170));
      const top = randomBetween(pad, Math.max(pad, rect.height - 90));

      b.style.left = left + "px";
      b.style.top = top + "px";

      b.style.setProperty("--dx", randomBetween(-18, 18) + "px");
      b.style.setProperty("--dy", randomBetween(-16, 16) + "px");
      b.style.setProperty("--dur", randomBetween(3, 5) + "s");

      b.addEventListener("click", () => {
        b.classList.remove("float");
        b.classList.add("pop");

        setTimeout(() => {
          b.remove();
          if (item.clickable) {
            openDrawer(`${group.label} | ${item.word}`, item.response);
          }
        }, 240);
      });

      stage.appendChild(b);
    });
  }

  document.querySelectorAll(".group-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".group-btn").forEach(b => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const key = btn.getAttribute("data-group");
      placeBubbles(key);
    });
  });

  resetBtn?.addEventListener("click", () => {
    placeBubbles(active);
  });

  placeBubbles(active);
})();


(function () {
  const list = document.getElementById("rankList");
  const submit = document.getElementById("submitRank");
  const reset = document.getElementById("resetRank");
  const result = document.getElementById("rankResult");
  const card = document.getElementById("rankCard");
  const fxLayer = document.getElementById("fxLayer");

  if (!list || !submit || !reset || !result || !card || !fxLayer) return;

  const correctOrder = ["1", "2", "3", "4", "5"];
  const originalItems = Array.from(list.children).map(li => li.cloneNode(true));

  let dragged = null;

  function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  function renderList(itemsArray) {
    list.innerHTML = "";
    itemsArray.forEach(el => list.appendChild(el));
    attachDnD();
  }

  function items() {
    return Array.from(list.querySelectorAll(".rank-item"));
  }

  function currentOrder() {
    return items().map(el => el.getAttribute("data-id"));
  }

  function clearStates() {
    items().forEach(el => {
      el.classList.remove("over");
      el.classList.remove("dragging");
    });
  }

  function clearMarking() {
    items().forEach(el => {
      el.classList.remove("correct");
      el.classList.remove("incorrect");
    });
  }

  function attachDnD() {
    items().forEach(el => {

      el.addEventListener("dragstart", (e) => {
        dragged = el;
        el.classList.add("dragging");
        e.dataTransfer.effectAllowed = "move";
      });

      el.addEventListener("dragend", () => {
        dragged = null;
        clearStates();
      });

      el.addEventListener("dragover", (e) => {
        e.preventDefault();
        if (!dragged || dragged === el) return;
        el.classList.add("over");
      });

      el.addEventListener("dragleave", () => {
        el.classList.remove("over");
      });

      el.addEventListener("drop", (e) => {
        e.preventDefault();
        if (!dragged || dragged === el) return;

        const rect = el.getBoundingClientRect();
        const before = e.clientY < rect.top + rect.height / 2;

        if (before) {
          list.insertBefore(dragged, el);
        } else {
          list.insertBefore(dragged, el.nextSibling);
        }

        clearStates();
      });

    });
  }

  function flashBomb() {
    card.classList.add("shake");

    const flash = document.createElement("div");
    flash.className = "bomb-flash";
    fxLayer.appendChild(flash);

    for (let i = 0; i < 18; i++) {
      const p = document.createElement("div");
      p.className = "bomb-particle";
      p.style.left = "50%";
      p.style.top = "35%";
      p.style.setProperty("--x", (Math.random() - 0.5) * 260 + "px");
      p.style.setProperty("--y", (Math.random() - 0.7) * 220 + "px");
      fxLayer.appendChild(p);
      setTimeout(() => p.remove(), 720);
    }

    setTimeout(() => {
      card.classList.remove("shake");
      flash.remove();
    }, 620);
  }

  function fireworks() {
    const colors = [
      "#ff4d6d",
      "#ffa502",
      "#2ed573",
      "#1e90ff",
      "#a55eea",
      "#ffd32a",
      "#ff6b81"
    ];

    for (let i = 0; i < 46; i++) {
      const fw = document.createElement("div");
      fw.className = "firework";
      fw.style.background = colors[Math.floor(Math.random() * colors.length)];
      fw.style.left = "50%";
      fw.style.top = "35%";
      fw.style.setProperty("--x", (Math.random() - 0.5) * 360 + "px");
      fw.style.setProperty("--y", (Math.random() - 0.6) * 300 + "px");
      fxLayer.appendChild(fw);
      setTimeout(() => fw.remove(), 900);
    }
  }

  submit.addEventListener("click", () => {
    clearMarking();
    const order = currentOrder();
    let exact = 0;
    const els = items();

    for (let i = 0; i < correctOrder.length; i++) {
      const ok = order[i] === correctOrder[i];
      if (ok) {
        exact += 1;
        els[i].classList.add("correct");
      } else {
        els[i].classList.add("incorrect");
      }
    }

    if (exact === 5) {
      result.textContent = "Perfect. All five positions are correct.";
      fireworks();
      return;
    }

    if (exact < 2) {
      result.textContent = `You got ${exact} out of 5 exactly correct. Try again.`;
      flashBomb();
      return;
    }

    result.textContent = `You got ${exact} out of 5 exactly correct. Keep going.`;
  });

  reset.addEventListener("click", () => {
    const shuffled = shuffle(originalItems.map(el => el.cloneNode(true)));
    renderList(shuffled);
    result.textContent = "";
    clearMarking();
  });

  // 🔥 初始加载就打乱
  const shuffledInitial = shuffle(originalItems.map(el => el.cloneNode(true)));
  renderList(shuffledInitial);

})();
