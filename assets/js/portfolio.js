"use strict";
const $ = (selector) => document.querySelector(selector);
const all = (selector) => [...document.querySelectorAll(selector)];
const dialog = $("dialog");
const inside = $("#inside");
const toast = $("#toast");
let timer;

function announce(message) {
  clearTimeout(timer);
  toast.textContent = message;
  timer = setTimeout(() => (toast.textContent = ""), 4000);
}
function show(title, message) {
  $("#dialogTitle").textContent = title;
  inside.replaceChildren();
  if (message) {
    const p = document.createElement("p");
    p.textContent = message;
    inside.append(p);
  }
  if (!dialog.open) dialog.showModal();
  $(".close").focus();
  dialog.scrollTop = 0;
}
$(".close").onclick = () => dialog.close();
dialog.onclick = (e) => {
  if (e.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom)
    dialog.close();
};

function toggleMenu(open) {
  $("#nav").classList.toggle("show", open);
  $(".menu").setAttribute("aria-expanded", String(open));
  $(".menu use").setAttribute("href", open ? "#x" : "#menu");
}
$(".menu").onclick = () => toggleMenu(!$("#nav").classList.contains("show"));
$("#nav").onclick = () => toggleMenu(false);
$(".copy").onclick = async () => {
  const address = $(".email a").textContent;
  try {
    await navigator.clipboard.writeText(address);
    announce("Email address copied.");
  } catch {
    const range = document.createRange();
    range.selectNodeContents($(".email a"));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    announce("Address selected. Use your device’s copy command.");
  }
};
const boston = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/New_York",
  hour: "numeric",
  minute: "2-digit",
});
function clock() {
  $("time").textContent = boston.format(new Date());
  $("#year").textContent = new Date().getFullYear();
}
clock();
setInterval(clock, 30000);
$(".print").onclick = () => window.print();
let collapsed = [];
window.addEventListener("beforeprint", () => {
  collapsed = all(".timeline details:not([open])");
  collapsed.forEach((item) => (item.open = true));
});
window.addEventListener("afterprint", () => collapsed.forEach((item) => (item.open = false)));

// All discoveries work on a touchscreen. Progress stays in this browser.
const eggs = {
  dig: ["Find the treasure under the shovel.", "Buried treasure"],
  star: ["Look for a laptop sticker.", "Star power"],
  boat: ["Set sail in Boston Harbor.", "Message in a bottle"],
  gulls: ["Who’s flying over the skyline?", "The snack patrol"],
  spark: ["Try the glints beside the sun.", "Shooting stars"],
  brand: ["Tap the logo three times.", "Heavy metal"],
  photo: ["Try the photo in About.", "Alternate headshot"],
  time: ["What time is it in Boston?", "Local time"],
  code: ["Tap the cheat code below, or type DIG.", "Secret handshake"],
};
const key = "titaniumshovel.hunt.v1";
let found = new Set();
try {
  const ids = JSON.parse(localStorage.getItem(key));
  if (Array.isArray(ids)) found = new Set(ids.filter((id) => Object.hasOwn(eggs, id)));
} catch {}
const total = Object.keys(eggs).length;
function count() {
  $("#count").textContent = found.size + "/" + total;
  $(".hunt").setAttribute("aria-label", "Easter egg hunt, " + found.size + " of " + total + " found");
  $(".hunt").classList.toggle("complete", found.size === total);
}
count();
function burst(source, chars = "★") {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !Element.prototype.animate) return;
  const rect = source.getBoundingClientRect();
  const parent = dialog.open ? dialog : document.body;
  for (let n = 0; n < 24; n++) {
    const el = document.createElement("span");
    el.className = "bit";
    el.setAttribute("aria-hidden", "true");
    el.textContent = chars[n % chars.length];
    const a = (n * Math.PI) / 12;
    el.style.cssText =
      "left:" +
      (rect.left + rect.width / 2 - 12) +
      "px;top:" +
      (rect.top + rect.height / 2 - 14) +
      "px;color:" +
      ["#ffa900", "#ff7417", "#71c9ff", "#c8a2ff"][n % 4];
    parent.append(el);
    const distance = 70 + Math.random() * 120;
    el.animate(
      [
        { transform: "scale(.2)" },
        { opacity: 1, offset: 0.6 },
        {
          transform:
            "translate(" + Math.cos(a) * distance + "px," + Math.sin(a) * distance + "px) rotate(200deg)",
          opacity: 0,
        },
      ],
      { duration: 900, easing: "ease-out" },
    ).onfinish = () => el.remove();
  }
}
function unlock(id, source, message) {
  found.add(id);
  try {
    localStorage.setItem(key, JSON.stringify([...found]));
  } catch {}
  count();
  burst(source, id === "spark" ? "✦✧" : "★");
  if (message) announce(message + " · " + $("#count").textContent);
}

function editionButton() {
  const switcher = document.createElement("button");
  switcher.className = "btn";
  switcher.textContent = document.body.classList.contains("remix")
    ? "Restore the original colors"
    : "Try the alternate cover";
  switcher.onclick = () => {
    document.body.classList.toggle("remix");
    dialog.close();
    $("#top").scrollIntoView();
  };
  inside.append(switcher);
}
function hunt() {
  const done = found.size === total;
  show(
    done ? "Chief Excavator!" : "Easter egg hunt",
    done
      ? "You found every secret. You’re officially overqualified to operate this shovel."
      : "Found " +
          found.size +
          " of " +
          total +
          ". Try the illustration first. Your finds are saved on this device when storage is available.",
  );
  const list = document.createElement("ol");
  for (const [id, [hint, name]] of Object.entries(eggs)) {
    const li = document.createElement("li");
    li.textContent = found.has(id) ? "✓ " + name : hint;
    if (found.has(id)) li.className = "found";
    list.append(li);
  }
  inside.append(list);
  if (!found.has("code")) {
    const sequence = document.createElement("button");
    sequence.className = "btn";
    sequence.textContent = "↑ ↑ ↓ ↓";
    sequence.setAttribute("aria-label", "Enter arrow sequence");
    sequence.onclick = () => handshake(sequence);
    inside.append(sequence);
  } else editionButton();
}
$(".hunt").onclick = hunt;
function handshake(source) {
  unlock("code", source);
  show(
    "Access granted",
    "You unlocked the alternate cover. Try a different ink palette, then open the egg menu to switch back.",
  );
  editionButton();
  const back = document.createElement("button");
  back.textContent = "View progress";
  back.className = "btn";
  back.onclick = hunt;
  inside.append(back);
}
let sequence = "";
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && $("#nav").classList.contains("show")) {
    toggleMenu(false);
    $(".menu").focus();
  }
  if (event.ctrlKey || event.metaKey || event.altKey || event.repeat) return;
  sequence = (sequence + event.key.toLowerCase()).slice(-100);
  if (
    sequence.endsWith("dig") ||
    sequence.endsWith("arrowuparrowuparrowdownarrowdownarrowleftarrowrightarrowleftarrowrightba")
  ) {
    handshake($(".hunt"));
    sequence = "";
  }
});
function dig() {
  show(
    "Dig site",
    "One gold star is buried here. Each miss tells you how many steps away it is, moving across or down.",
  );
  const board = document.createElement("div");
  board.className = "tiles";
  const status = document.createElement("p");
  status.setAttribute("role", "status");
  const target = Math.floor(Math.random() * 12);
  let tries = 0;
  for (let n = 0; n < 12; n++) {
    const tile = document.createElement("button");
    tile.setAttribute("aria-label", "Dig square " + (n + 1));
    tile.textContent = "?";
    tile.onclick = () => {
      tries++;
      tile.disabled = true;
      const distance =
        Math.abs((n % 4) - (target % 4)) + Math.abs(Math.floor(n / 4) - Math.floor(target / 4));
      tile.textContent = distance || "★";
      tile.setAttribute("aria-label", distance ? distance + " steps away" : "Gold star");
      if (distance) {
        status.textContent =
          "Square " + (n + 1) + " is " + distance + (distance === 1 ? " step" : " steps") + " away.";
        return;
      }
      for (const cell of board.children) cell.disabled = true;
      unlock("dig", tile);
      status.textContent =
        "Gold in " +
        tries +
        (tries === 1 ? " dig!" : " digs!") +
        " You’ve found " +
        $("#count").textContent +
        " secrets.";
      const again = document.createElement("button");
      again.className = "btn";
      again.textContent = "Dig again";
      again.onclick = dig;
      inside.append(again);
      again.focus();
    };
    board.append(tile);
  }
  inside.append(board, status);
}
let taps = 0;
$(".brand").addEventListener("click", (e) => {
  if (++taps % 3 === 0) {
    unlock("brand", e.currentTarget, "Titanium · Ti · Atomic number 22");
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      $(".brand img").animate?.([{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }], 650);
    }
  }
});
const actions = {
  dig,
  star: (el) => unlock("star", el, "A star for looking closely. No GitHub account required."),
  spark: (el) => {
    const active = document.body.classList.toggle("sparkle");
    el.setAttribute("aria-pressed", String(active));
    unlock("spark", el, active ? "Halftone mode on. Tap again to undo." : "Back to the original print.");
  },
  gulls: (el) => unlock("gulls", el, "Two gulls have requested access to your fries."),
  boat: (el) => {
    unlock("boat", el);
    show(
      "Message in a bottle",
      "A sonar survey picked up a wreck in 1994. Can you spot the shape of a fishing boat?",
    );
    const link = document.createElement("a");
    link.href = "https://titaniumshovel.github.io/project-salvage/sonar/";
    link.textContent = "Explore the sonar";
    inside.append(link);
  },
  photo: (el) => {
    const flipped = el.classList.toggle("flip");
    el.setAttribute("aria-pressed", String(flipped));
    el.querySelector("img").src =
      "assets/images/" + (flipped ? "chris-boston.webp" : "profiles/headshot-2025.png");
    el.querySelector("span").textContent = flipped ? "Business casual" : "Boston, MA";
    unlock("photo", el, flipped ? "Same guy. Slightly more ink." : "Back to business.");
  },
  time: (el) =>
    unlock(
      "time",
      el,
      "Current Boston time is " + $("time").textContent + ". Still iced coffee weather.",
    ),
};
all("[data-egg]").forEach((el) => (el.onclick = () => actions[el.dataset.egg](el)));
document.body.classList.add("ready");
