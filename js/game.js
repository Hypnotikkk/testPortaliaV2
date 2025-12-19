"use strict";

const clearBtn = document.getElementById("clearBtn");

const noSave = document.getElementById("noSave");
const turnPanel = document.getElementById("turnPanel");
const roundValue = document.getElementById("roundValue");
const actorLabel = document.getElementById("actorLabel");
const endTurnBtn = document.getElementById("endTurnBtn");

const eventCard = document.getElementById("eventCard");
const eventTitle = document.getElementById("eventTitle");
const eventDesc = document.getElementById("eventDesc");

const playerActionsCard = document.getElementById("playerActionsCard");
const statHp = document.getElementById("statHp");
const statSpeed = document.getElementById("statSpeed");
const statForce = document.getElementById("statForce");
const statMagic = document.getElementById("statMagic");
const statRange = document.getElementById("statRange");

const statKeyEl = document.getElementById("statKey");
const minusBtn = document.getElementById("statMinus");
const plusBtn = document.getElementById("statPlus");

const monsterSelect = document.getElementById("monsterSelect");
const attackScore = document.getElementById("attackScore");
const attackBtn = document.getElementById("attackBtn");

const stateNoSave = document.getElementById("stateNoSave");
const statePanel = document.getElementById("statePanel");
const playersList = document.getElementById("playersList");
const tplPlayerState = document.getElementById("tpl-player-state");
const tplMonsterOption = document.getElementById("tpl-monster-option");

let state = GameStore.load();

function clearNode(node) {
  while (node.firstChild) node.removeChild(node.firstChild);
}

function charName(id) {
  const c = window.GAME_DATA.characters.find(x => x.id === id);
  return c ? c.name : "Inconnu";
}

function isGMTurn(s) {
  return s.turnIndex === s.players.length;
}

function pickRandomEvent() {
  const events = window.GAME_DATA.events || [];
  if (!events.length) return null;
  return events[Math.floor(Math.random() * events.length)];
}

function getCurrentPlayer() {
  if (!state) return null;
  if (isGMTurn(state)) return null;
  return state.players[state.turnIndex];
}

function aliveMonsters() {
  return (state.monsters || []).filter(m => m && m.hp > 0);
}

function uid() {
  return (crypto && crypto.randomUUID) ? crypto.randomUUID() : `id_${Date.now()}_${Math.random()}`;
}

function createMonsterInstance(monsterId) {
  const t = (window.GAME_DATA.monsters || []).find(m => m.id === monsterId);
  if (!t) return null;
  return {
    uid: uid(),
    monsterId: t.id,
    name: t.name,
    hp: t.maxHp,
    maxHp: t.maxHp,
    threshold: t.threshold
  };
}

function currentActorLabel(s) {
  if (isGMTurn(s)) return "APP";
  const p = s.players[s.turnIndex];
  return `${p.name} (J${p.index})`;
}

function ensureGMEventOncePerRound() {
  if (!state) return;
  const gm = isGMTurn(state);

  if (gm && state.gmEventRound !== state.round) {
    const ev = pickRandomEvent();
    state.currentEvent = ev;
    state.gmEventRound = state.round;

    if (ev && ev.id === "e4") {
      if (!state.monsters) state.monsters = [];
      const m1 = createMonsterInstance("m_base");
      const m2 = createMonsterInstance("m_base");
      if (m1) state.monsters.push(m1);
      if (m2) state.monsters.push(m2);
    }

    GameStore.save(state);
  }
}

function advanceTurn() {
  if (!state) return;

  if (isGMTurn(state)) {
    state.currentEvent = null;
  }

  state.turnIndex += 1;

  if (state.turnIndex > state.players.length) {
    state.turnIndex = 0;
    state.round += 1;
  }

  GameStore.save(state);
  render();
}

function setVisible(el, visible) {
  el.hidden = !visible;
}

function fillMonsterSelect() {
  clearNode(monsterSelect);

  const monsters = aliveMonsters();
  monsters.forEach((m) => {
    const frag = tplMonsterOption.content.cloneNode(true);
    const opt = frag.querySelector("option");
    opt.value = m.uid;
    opt.textContent = `${m.name} — ${m.hp}/${m.maxHp} PV`;
    monsterSelect.appendChild(frag);
  });
}

function renderTurnPanel() {
  if (!state) {
    setVisible(noSave, true);
    setVisible(turnPanel, false);
    return;
  }

  setVisible(noSave, false);
  setVisible(turnPanel, true);

  ensureGMEventOncePerRound();

  const gm = isGMTurn(state);

  roundValue.textContent = String(state.round);
  actorLabel.textContent = currentActorLabel(state);

  const btnLabel = gm
    ? "Terminer le tour du Maître du jeu"
    : "Terminer le tour du joueur";
  endTurnBtn.textContent = btnLabel;

  // Event
  if (gm && state.currentEvent) {
    eventTitle.textContent = state.currentEvent.title;
    eventDesc.textContent = state.currentEvent.desc;
    setVisible(eventCard, true);
  } else {
    setVisible(eventCard, false);
  }

  // Player actions
  if (!gm) {
    const p = getCurrentPlayer();
    const stats = p?.stats || {};

    statHp.textContent = String(stats.hp ?? 0);
    statSpeed.textContent = String(stats.speed ?? 0);
    statForce.textContent = String(stats.force ?? 0);
    statMagic.textContent = String(stats.magic ?? 0);
    statRange.textContent = String(stats.range ?? 0);

    fillMonsterSelect();
    setVisible(playerActionsCard, true);
  } else {
    setVisible(playerActionsCard, false);
  }
}

function renderStatePanel() {
  if (!state) {
    setVisible(stateNoSave, true);
    setVisible(statePanel, false);
    return;
  }

  setVisible(stateNoSave, false);
  setVisible(statePanel, true);

  clearNode(playersList);

  state.players.forEach((p, idx) => {
    const frag = tplPlayerState.content.cloneNode(true);
    const root = frag.querySelector(".player-state");

    const active = (!isGMTurn(state) && idx === state.turnIndex);
    root.classList.toggle("is-active", active);

    frag.querySelector(".p-name").textContent = p.name;
    frag.querySelector(".p-index").textContent = `(J${p.index})`;
    frag.querySelector(".p-char").textContent = `Personnage : ${charName(p.characterId)}`;

    playersList.appendChild(frag);
  });
}

function bindPlayerActions() {
  minusBtn.addEventListener("click", () => changeStat(-1));
  plusBtn.addEventListener("click", () => changeStat(+1));

  attackBtn.addEventListener("click", () => {
    if (!state) return;

    const mUid = monsterSelect.value;
    const score = Number(attackScore.value);

    const m = (state.monsters || []).find(x => x.uid === mUid);
    if (!m || m.hp <= 0 || Number.isNaN(score)) return;

    if (score >= (m.threshold ?? 8)) {
      m.hp = 0;
    } else {
      m.hp = Math.max(0, m.hp - 1);
    }

    GameStore.save(state);
    render();
  });

  endTurnBtn.addEventListener("click", advanceTurn);
}

function changeStat(delta) {
  const p = getCurrentPlayer();
  if (!p) return;

  const key = statKeyEl.value;
  p.stats[key] = (Number(p.stats[key]) || 0) + delta;
  if (p.stats[key] < 0) p.stats[key] = 0;

  GameStore.save(state);
  render();
}

function render() {
  state = GameStore.load();
  renderTurnPanel();
  renderStatePanel();
}

clearBtn.addEventListener("click", () => {
  GameStore.clear();
  location.reload();
});

bindPlayerActions();
render();
