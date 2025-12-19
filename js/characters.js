"use strict";

const { characters } = window.GAME_DATA;

const gallery = document.getElementById("gallery");
const details = document.getElementById("details");

const tplCard = document.getElementById("tpl-char-card");
const tplDetails = document.getElementById("tpl-char-details");

function clearNode(node) {
  while (node.firstChild) node.removeChild(node.firstChild);
}

function renderDetails(char) {
  const s = char.baseStats || {};

  clearNode(details);

  const frag = tplDetails.content.cloneNode(true);
  frag.querySelector(".char-details__title").textContent = char.name;
  frag.querySelector(".char-role").textContent = char.role;
  frag.querySelector(".char-difficulty").textContent = char.difficulty;
  frag.querySelector(".char-details__power .char-power").textContent = char.power;
  frag.querySelector(".char-bio").textContent = char.bio;

  frag.querySelector(".char-stats").textContent =
    `HP: ${s.hp ?? "?"} • Vitesse: ${s.speed ?? "?"} • Force: ${s.force ?? "?"} • Magie: ${s.magic ?? "?"}`;

  details.appendChild(frag);
}

function renderGallery() {
  clearNode(gallery);

  characters.forEach((c) => {
    const frag = tplCard.content.cloneNode(true);
    const btn = frag.querySelector("button.char-card");

    btn.dataset.charId = c.id;

    frag.querySelector(".char-name").textContent = c.name;
    frag.querySelector(".char-sub").textContent = `${c.role} • ${c.difficulty}`;
    frag.querySelector(".char-power").textContent = c.power;

    const img = frag.querySelector("img.char-img");
    img.src = c.image;
    img.alt = c.name;

    btn.addEventListener("click", () => renderDetails(c));
    gallery.appendChild(frag);
  });
}

renderGallery();
