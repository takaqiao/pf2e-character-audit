import { SEVERITY, SKILLS, PROFICIENCY_RANKS } from "../constants.js";

// Class proficiency progression tables (PC1 / PC2 / Remaster / Legacy core).
// Each list contains only the LEVELS at which a rank advances; ranks are
// 0=untrained, 1=trained, 2=expert, 3=master, 4=legendary.
const LEVEL_GAINS = {
  alchemist: {
    fortitude: [{ level: 1, rank: 2 }, { level: 11, rank: 3 }],
    reflex:    [{ level: 1, rank: 2 }, { level: 9, rank: 3 }, { level: 17, rank: 4 }],
    will:      [{ level: 1, rank: 1 }, { level: 7, rank: 2 }, { level: 15, rank: 3 }],
    perception:[{ level: 1, rank: 1 }, { level: 7, rank: 2 }, { level: 15, rank: 3 }],
    classDC:   [{ level: 1, rank: 1 }, { level: 5, rank: 2 }, { level: 13, rank: 3 }, { level: 17, rank: 4 }]
  },
  barbarian: {
    fortitude: [{ level: 1, rank: 2 }, { level: 7, rank: 3 }, { level: 15, rank: 4 }],
    reflex:    [{ level: 1, rank: 1 }, { level: 9, rank: 2 }],
    will:      [{ level: 1, rank: 2 }, { level: 15, rank: 3 }],
    perception:[{ level: 1, rank: 2 }, { level: 17, rank: 3 }],
    classDC:   [{ level: 1, rank: 1 }, { level: 5, rank: 2 }, { level: 13, rank: 3 }, { level: 17, rank: 4 }]
  },
  bard: {
    fortitude: [{ level: 1, rank: 1 }, { level: 9, rank: 2 }, { level: 17, rank: 3 }],
    reflex:    [{ level: 1, rank: 2 }, { level: 15, rank: 3 }],
    will:      [{ level: 1, rank: 2 }, { level: 9, rank: 3 }, { level: 17, rank: 4 }],
    perception:[{ level: 1, rank: 2 }, { level: 3, rank: 3 }, { level: 17, rank: 4 }],
    classDC:   [{ level: 1, rank: 1 }, { level: 9, rank: 2 }, { level: 17, rank: 3 }],
    spellDC:   [{ level: 1, rank: 1 }, { level: 7, rank: 2 }, { level: 15, rank: 3 }, { level: 19, rank: 4 }]
  },
  champion: {
    fortitude: [{ level: 1, rank: 2 }, { level: 9, rank: 3 }, { level: 17, rank: 4 }],
    reflex:    [{ level: 1, rank: 1 }, { level: 17, rank: 2 }],
    will:      [{ level: 1, rank: 2 }, { level: 9, rank: 3 }],
    perception:[{ level: 1, rank: 1 }, { level: 7, rank: 2 }, { level: 17, rank: 3 }],
    classDC:   [{ level: 1, rank: 1 }, { level: 5, rank: 2 }, { level: 13, rank: 3 }, { level: 17, rank: 4 }]
    // champion has only focus (devotion) spellcasting; focus entries are filtered
    // out of spell-DC checks, so no spellDC table is needed here.
  },
  cleric: {
    fortitude: [{ level: 1, rank: 1 }, { level: 9, rank: 2 }],
    reflex:    [{ level: 1, rank: 1 }, { level: 9, rank: 2 }],
    will:      [{ level: 1, rank: 2 }, { level: 11, rank: 3 }, { level: 19, rank: 4 }],
    perception:[{ level: 1, rank: 1 }, { level: 11, rank: 2 }],
    classDC:   [{ level: 1, rank: 1 }, { level: 13, rank: 2 }],
    spellDC:   [{ level: 1, rank: 1 }, { level: 7, rank: 2 }, { level: 15, rank: 3 }, { level: 19, rank: 4 }]
  },
  druid: {
    fortitude: [{ level: 1, rank: 1 }, { level: 9, rank: 2 }, { level: 15, rank: 3 }],
    reflex:    [{ level: 1, rank: 1 }, { level: 11, rank: 2 }],
    will:      [{ level: 1, rank: 2 }, { level: 9, rank: 3 }, { level: 17, rank: 4 }],
    perception:[{ level: 1, rank: 2 }, { level: 11, rank: 3 }],
    classDC:   [{ level: 1, rank: 1 }, { level: 13, rank: 2 }],
    spellDC:   [{ level: 1, rank: 1 }, { level: 7, rank: 2 }, { level: 15, rank: 3 }, { level: 19, rank: 4 }]
  },
  fighter: {
    fortitude: [{ level: 1, rank: 2 }, { level: 9, rank: 3 }, { level: 15, rank: 4 }],
    reflex:    [{ level: 1, rank: 2 }, { level: 15, rank: 3 }],
    will:      [{ level: 1, rank: 1 }, { level: 7, rank: 2 }, { level: 15, rank: 3 }],
    perception:[{ level: 1, rank: 2 }, { level: 7, rank: 3 }, { level: 17, rank: 4 }],
    classDC:   [{ level: 1, rank: 1 }, { level: 11, rank: 2 }, { level: 17, rank: 3 }]
  },
  monk: {
    fortitude: [{ level: 1, rank: 2 }, { level: 9, rank: 3 }, { level: 17, rank: 4 }],
    reflex:    [{ level: 1, rank: 2 }, { level: 9, rank: 3 }, { level: 17, rank: 4 }],
    will:      [{ level: 1, rank: 2 }, { level: 9, rank: 3 }, { level: 17, rank: 4 }],
    perception:[{ level: 1, rank: 1 }, { level: 7, rank: 2 }, { level: 15, rank: 3 }],
    classDC:   [{ level: 1, rank: 1 }, { level: 5, rank: 2 }, { level: 13, rank: 3 }, { level: 17, rank: 4 }]
  },
  ranger: {
    fortitude: [{ level: 1, rank: 2 }, { level: 9, rank: 3 }, { level: 15, rank: 4 }],
    reflex:    [{ level: 1, rank: 2 }, { level: 9, rank: 3 }, { level: 17, rank: 4 }],
    will:      [{ level: 1, rank: 1 }, { level: 7, rank: 2 }, { level: 15, rank: 3 }],
    perception:[{ level: 1, rank: 2 }, { level: 7, rank: 3 }, { level: 15, rank: 4 }],
    classDC:   [{ level: 1, rank: 1 }, { level: 5, rank: 2 }, { level: 13, rank: 3 }, { level: 17, rank: 4 }]
  },
  rogue: {
    // PC1 Remaster Rogue:
    //   L1: Fort T, Reflex E, Will E, Class DC T, Perception E
    //   L7  Evasion              → Reflex E → M
    //   L9  Great Fortitude      → Fort T → E
    //   L11 Vigilant Senses      → Perception E → M
    //   L13 Master Tricks        → Class DC T → E
    //   L15 Improved Evasion     → Reflex M → L
    //   L17 Slippery Mind        → Will E → M
    fortitude: [{ level: 1, rank: 1 }, { level: 9, rank: 2 }, { level: 17, rank: 3 }],
    reflex:    [{ level: 1, rank: 2 }, { level: 7, rank: 3 }, { level: 15, rank: 4 }],
    will:      [{ level: 1, rank: 2 }, { level: 17, rank: 3 }],
    perception:[{ level: 1, rank: 2 }, { level: 11, rank: 3 }],
    classDC:   [{ level: 1, rank: 1 }, { level: 13, rank: 2 }]
  },
  sorcerer: {
    fortitude: [{ level: 1, rank: 1 }, { level: 9, rank: 2 }, { level: 17, rank: 3 }],
    reflex:    [{ level: 1, rank: 1 }, { level: 9, rank: 2 }, { level: 17, rank: 3 }],
    will:      [{ level: 1, rank: 2 }, { level: 9, rank: 3 }, { level: 17, rank: 4 }],
    perception:[{ level: 1, rank: 1 }, { level: 11, rank: 2 }],
    classDC:   [{ level: 1, rank: 1 }, { level: 13, rank: 2 }],
    spellDC:   [{ level: 1, rank: 1 }, { level: 7, rank: 2 }, { level: 15, rank: 3 }, { level: 19, rank: 4 }]
  },
  wizard: {
    fortitude: [{ level: 1, rank: 1 }, { level: 9, rank: 2 }, { level: 17, rank: 3 }],
    reflex:    [{ level: 1, rank: 1 }, { level: 9, rank: 2 }, { level: 17, rank: 3 }],
    will:      [{ level: 1, rank: 2 }, { level: 9, rank: 3 }, { level: 17, rank: 4 }],
    perception:[{ level: 1, rank: 1 }, { level: 11, rank: 2 }],
    classDC:   [{ level: 1, rank: 1 }, { level: 13, rank: 2 }],
    spellDC:   [{ level: 1, rank: 1 }, { level: 7, rank: 2 }, { level: 15, rank: 3 }, { level: 19, rank: 4 }]
  },
  witch: {
    fortitude: [{ level: 1, rank: 1 }, { level: 9, rank: 2 }, { level: 17, rank: 3 }],
    reflex:    [{ level: 1, rank: 1 }, { level: 9, rank: 2 }, { level: 17, rank: 3 }],
    will:      [{ level: 1, rank: 2 }, { level: 9, rank: 3 }, { level: 17, rank: 4 }],
    perception:[{ level: 1, rank: 1 }, { level: 11, rank: 2 }],
    classDC:   [{ level: 1, rank: 1 }, { level: 13, rank: 2 }],
    spellDC:   [{ level: 1, rank: 1 }, { level: 7, rank: 2 }, { level: 15, rank: 3 }, { level: 19, rank: 4 }]
  },
  investigator: {
    fortitude: [{ level: 1, rank: 1 }, { level: 9, rank: 2 }, { level: 17, rank: 3 }],
    reflex:    [{ level: 1, rank: 2 }, { level: 9, rank: 3 }, { level: 17, rank: 4 }],
    will:      [{ level: 1, rank: 2 }, { level: 11, rank: 3 }, { level: 19, rank: 4 }],
    perception:[{ level: 1, rank: 2 }, { level: 7, rank: 3 }, { level: 17, rank: 4 }],
    classDC:   [{ level: 1, rank: 1 }, { level: 5, rank: 2 }, { level: 13, rank: 3 }, { level: 17, rank: 4 }]
  },
  swashbuckler: {
    fortitude: [{ level: 1, rank: 1 }, { level: 9, rank: 2 }, { level: 17, rank: 3 }],
    reflex:    [{ level: 1, rank: 2 }, { level: 9, rank: 3 }, { level: 17, rank: 4 }],
    will:      [{ level: 1, rank: 2 }, { level: 11, rank: 3 }, { level: 19, rank: 4 }],
    perception:[{ level: 1, rank: 2 }, { level: 7, rank: 3 }, { level: 17, rank: 4 }],
    classDC:   [{ level: 1, rank: 1 }, { level: 5, rank: 2 }, { level: 13, rank: 3 }, { level: 17, rank: 4 }]
  },
  oracle: {
    fortitude: [{ level: 1, rank: 2 }, { level: 11, rank: 3 }],
    reflex:    [{ level: 1, rank: 1 }, { level: 11, rank: 2 }],
    will:      [{ level: 1, rank: 2 }, { level: 9, rank: 3 }, { level: 17, rank: 4 }],
    perception:[{ level: 1, rank: 1 }, { level: 11, rank: 2 }],
    classDC:   [{ level: 1, rank: 1 }, { level: 13, rank: 2 }],
    spellDC:   [{ level: 1, rank: 1 }, { level: 7, rank: 2 }, { level: 15, rank: 3 }, { level: 19, rank: 4 }]
  },
  psychic: {
    fortitude: [{ level: 1, rank: 1 }, { level: 9, rank: 2 }, { level: 17, rank: 3 }],
    reflex:    [{ level: 1, rank: 1 }, { level: 9, rank: 2 }, { level: 17, rank: 3 }],
    will:      [{ level: 1, rank: 2 }, { level: 9, rank: 3 }, { level: 17, rank: 4 }],
    perception:[{ level: 1, rank: 2 }, { level: 11, rank: 3 }],
    classDC:   [{ level: 1, rank: 1 }, { level: 13, rank: 2 }],
    spellDC:   [{ level: 1, rank: 1 }, { level: 7, rank: 2 }, { level: 15, rank: 3 }, { level: 19, rank: 4 }]
  },
  magus: {
    fortitude: [{ level: 1, rank: 2 }, { level: 9, rank: 3 }, { level: 17, rank: 4 }],
    reflex:    [{ level: 1, rank: 1 }, { level: 9, rank: 2 }, { level: 17, rank: 3 }],
    will:      [{ level: 1, rank: 2 }, { level: 9, rank: 3 }, { level: 17, rank: 4 }],
    perception:[{ level: 1, rank: 2 }, { level: 11, rank: 3 }],
    classDC:   [{ level: 1, rank: 1 }, { level: 9, rank: 2 }, { level: 17, rank: 3 }],
    spellDC:   [{ level: 1, rank: 1 }, { level: 7, rank: 2 }, { level: 15, rank: 3 }, { level: 19, rank: 4 }]
  },
  summoner: {
    fortitude: [{ level: 1, rank: 1 }, { level: 9, rank: 2 }, { level: 17, rank: 3 }],
    reflex:    [{ level: 1, rank: 1 }, { level: 9, rank: 2 }, { level: 17, rank: 3 }],
    will:      [{ level: 1, rank: 2 }, { level: 9, rank: 3 }, { level: 17, rank: 4 }],
    perception:[{ level: 1, rank: 1 }, { level: 11, rank: 2 }],
    classDC:   [{ level: 1, rank: 1 }, { level: 9, rank: 2 }, { level: 17, rank: 3 }],
    spellDC:   [{ level: 1, rank: 1 }, { level: 9, rank: 2 }, { level: 17, rank: 3 }] // summoner caps at master
  },
  gunslinger: {
    fortitude: [{ level: 1, rank: 1 }, { level: 9, rank: 2 }, { level: 17, rank: 3 }],
    reflex:    [{ level: 1, rank: 2 }, { level: 9, rank: 3 }, { level: 17, rank: 4 }],
    will:      [{ level: 1, rank: 2 }, { level: 11, rank: 3 }, { level: 19, rank: 4 }],
    perception:[{ level: 1, rank: 2 }, { level: 7, rank: 3 }, { level: 15, rank: 4 }],
    classDC:   [{ level: 1, rank: 1 }, { level: 5, rank: 2 }, { level: 13, rank: 3 }, { level: 17, rank: 4 }]
  },
  inventor: {
    fortitude: [{ level: 1, rank: 1 }, { level: 9, rank: 2 }, { level: 17, rank: 3 }],
    reflex:    [{ level: 1, rank: 2 }, { level: 9, rank: 3 }, { level: 17, rank: 4 }],
    will:      [{ level: 1, rank: 2 }, { level: 11, rank: 3 }, { level: 19, rank: 4 }],
    perception:[{ level: 1, rank: 1 }, { level: 7, rank: 2 }, { level: 17, rank: 3 }],
    classDC:   [{ level: 1, rank: 1 }, { level: 5, rank: 2 }, { level: 13, rank: 3 }, { level: 17, rank: 4 }]
  },
  kineticist: {
    fortitude: [{ level: 1, rank: 2 }, { level: 9, rank: 3 }, { level: 17, rank: 4 }],
    reflex:    [{ level: 1, rank: 1 }, { level: 9, rank: 2 }, { level: 17, rank: 3 }],
    will:      [{ level: 1, rank: 2 }, { level: 9, rank: 3 }, { level: 17, rank: 4 }],
    perception:[{ level: 1, rank: 2 }, { level: 11, rank: 3 }],
    classDC:   [{ level: 1, rank: 1 }, { level: 5, rank: 2 }, { level: 13, rank: 3 }, { level: 17, rank: 4 }]
  },
  thaumaturge: {
    fortitude: [{ level: 1, rank: 2 }, { level: 9, rank: 3 }, { level: 17, rank: 4 }],
    reflex:    [{ level: 1, rank: 1 }, { level: 9, rank: 2 }, { level: 17, rank: 3 }],
    will:      [{ level: 1, rank: 2 }, { level: 11, rank: 3 }, { level: 19, rank: 4 }],
    perception:[{ level: 1, rank: 2 }, { level: 7, rank: 3 }, { level: 17, rank: 4 }],
    classDC:   [{ level: 1, rank: 1 }, { level: 5, rank: 2 }, { level: 13, rank: 3 }, { level: 17, rank: 4 }]
  },
  animist: { // War of Immortals, p. 10 (https://2e.aonprd.com/Classes.aspx?ID=64)
    fortitude: [{ level: 1, rank: 1 }, { level: 3, rank: 2 }],
    reflex:    [{ level: 1, rank: 1 }, { level: 11, rank: 2 }],
    will:      [{ level: 1, rank: 2 }, { level: 13, rank: 3 }],
    perception:[{ level: 1, rank: 1 }, { level: 9, rank: 2 }],
    classDC:   [{ level: 1, rank: 1 }],
    spellDC:   [{ level: 1, rank: 1 }, { level: 7, rank: 2 }, { level: 15, rank: 3 }, { level: 19, rank: 4 }]
  },
  exemplar: { // TODO verify (PC2 War of Immortals)
    fortitude: [{ level: 1, rank: 2 }, { level: 9, rank: 3 }, { level: 17, rank: 4 }],
    reflex:    [{ level: 1, rank: 1 }, { level: 9, rank: 2 }, { level: 17, rank: 3 }],
    will:      [{ level: 1, rank: 2 }, { level: 9, rank: 3 }, { level: 17, rank: 4 }],
    perception:[{ level: 1, rank: 2 }, { level: 7, rank: 3 }, { level: 17, rank: 4 }],
    classDC:   [{ level: 1, rank: 1 }, { level: 5, rank: 2 }, { level: 13, rank: 3 }, { level: 17, rank: 4 }]
  },
  commander: { // TODO verify (Battlecry!)
    fortitude: [{ level: 1, rank: 2 }, { level: 9, rank: 3 }, { level: 17, rank: 4 }],
    reflex:    [{ level: 1, rank: 1 }, { level: 9, rank: 2 }, { level: 17, rank: 3 }],
    will:      [{ level: 1, rank: 2 }, { level: 11, rank: 3 }, { level: 19, rank: 4 }],
    perception:[{ level: 1, rank: 2 }, { level: 7, rank: 3 }, { level: 17, rank: 4 }],
    classDC:   [{ level: 1, rank: 1 }, { level: 5, rank: 2 }, { level: 13, rank: 3 }, { level: 17, rank: 4 }]
  }
};

const SKILL_RANK_MIN_LEVEL = { 2: 3, 3: 7, 4: 15 }; // expert/master/legendary

const STAT_LABELS = {
  fortitude: "Fortitude",
  reflex: "Reflex",
  will: "Will",
  perception: "Perception",
  classDC: "Class DC",
  spellDC: "Spell DC"
};

function makeIssue(code, severity, params = {}) {
  return { code, severity, i18nKey: `PF2E-CA.Audit.Code.${code}`, params };
}

function rankName(rank) {
  return PROFICIENCY_RANKS[rank] ?? String(rank);
}

export function expectedRankAtLevel(progressionList, level) {
  if (!Array.isArray(progressionList)) return 0;
  let best = 0;
  for (const entry of progressionList) {
    if (entry?.level <= level && entry?.rank > best) best = entry.rank;
  }
  return best;
}

function compareRank(stat, actualRank, expectedRank, level, issues) {
  if (typeof actualRank !== "number") return;
  if (actualRank < expectedRank) {
    issues.push(makeIssue("RANK_BEHIND_PROGRESSION", SEVERITY.WARN, {
      stat, level,
      expectedRank: rankName(expectedRank),
      actualRank: rankName(actualRank)
    }));
  } else if (actualRank > expectedRank) {
    issues.push(makeIssue("RANK_AHEAD_OF_PROGRESSION", SEVERITY.ERROR, {
      stat, level,
      expectedRank: rankName(expectedRank),
      actualRank: rankName(actualRank)
    }));
  }
}

function getEntryEffectiveRank(entry) {
  // Preferred: PF2e v8 statistic — rule-element-aware (Expert Spellcaster etc.)
  if (typeof entry?.statistic?.rank === "number") return entry.statistic.rank;
  // Fallback: the raw proficiency value
  if (typeof entry?.system?.proficiency?.value === "number") return entry.system.proficiency.value;
  return null;
}

function isRitualEntry(entry) {
  return entry?.system?.prepared?.value === "ritual"
    || entry?.system?.category === "ritual"
    || entry?.system?.category?.value === "ritual"
    || entry?.isRitual === true;
}

// Innate spellcasting (ancestry feats, deity gifts, items) and focus spellcasting
// (聚能法术) don't follow the class spell-DC progression — their proficiency is
// set by their granting source, not by class features like Expert Spellcaster.
// Skip both from Spell DC progression checks.
function isInnateOrFocusEntry(entry) {
  const prep = entry?.system?.prepared?.value;
  if (prep === "innate" || prep === "focus") return true;
  if (entry?.isInnate === true || entry?.isFocusPool === true) return true;
  return false;
}

function getClassSlug(actor) {
  const slug = actor.class?.slug ?? actor.class?.system?.slug ?? null;
  if (!slug) return null;
  return String(slug).toLowerCase();
}

function featChoice(feat, flag) {
  return feat.flags?.system?.rulesSelections?.[flag]
    ?? feat.flags?.pf2e?.rulesSelections?.[flag]
    ?? feat.system?.rules?.find(r => r.key === "ChoiceSet" && r.flag === flag)?.selection;
}

// The class table alone is not a ceiling. PF2e 8.7.2 stores selected
// increases as ChoiceSets and fixed archetype increases as subfeatures.
function animistFeatRanks(actor, level) {
  const ranks = {};
  for (const feat of actor.itemTypes?.feat ?? []) {
    const data = feat.system;
    if (feat.suppressed || data?.level?.value > level || data?.level?.taken > level) continue;
    const slug = feat.slug ?? data?.slug;
    if (slug === "canny-acumen") {
      const target = featChoice(feat, "cannyAcumen");
      const stat = {
        "system.perception.rank": "perception",
        "system.saves.fortitude.rank": "fortitude",
        "system.saves.reflex.rank": "reflex",
        "system.saves.will.rank": "will"
      }[target];
      if (stat) ranks[stat] = Math.max(ranks[stat] ?? 0, level >= 17 ? 3 : 2);
    } else if (level >= 12 && slug === "perfections-path") {
      const save = featChoice(feat, "save");
      if (["fortitude", "reflex", "will"].includes(save)) ranks[save] = 3;
    } else if (level >= 12 && data?.category === "class") {
      // Master Spotter, Evasiveness, etc. Never use class features here:
      // an early or misplaced feature is precisely what the audit should catch.
      const grants = data.subfeatures?.proficiencies;
      if (!grants) continue;
      for (const stat of ["perception", "fortitude", "reflex", "will"]) {
        if (grants[stat]?.rank === 3) ranks[stat] = 3;
      }
    }
  }
  return ranks;
}

function readClassDCRank(actor, slug) {
  const a = actor.classDC?.rank;
  if (typeof a === "number") return a;
  const b = actor.system?.proficiencies?.classDC?.rank;
  if (typeof b === "number") return b;
  const c = actor.system?.proficiencies?.classDCs;
  // An archetype's higher DC is not the Animist's own class DC.
  if (slug === "animist") return c?.animist?.rank ?? null;
  if (c && typeof c === "object") {
    const vals = Object.values(c).map((e) => e?.rank).filter((n) => typeof n === "number");
    if (vals.length > 0) return Math.max(...vals);
  }
  return null;
}

function checkClassProgression(actor, issues) {
  const slug = getClassSlug(actor);
  if (!slug) return;
  const table = LEVEL_GAINS[slug];
  if (!table) return;
  const level = Number(actor.system?.details?.level?.value ?? 0) || 0;

  const featRanks = slug === "animist" ? animistFeatRanks(actor, level) : null;
  const expected = stat => Math.max(expectedRankAtLevel(table[stat], level), featRanks?.[stat] ?? 0);
  const saves = actor.system?.saves ?? {};
  for (const stat of ["fortitude", "reflex", "will"]) {
    compareRank(STAT_LABELS[stat], saves[stat]?.rank, expected(stat), level, issues);
  }

  const perceptionRank = actor.system?.perception?.rank ?? actor.perception?.rank;
  compareRank(STAT_LABELS.perception, perceptionRank, expected("perception"), level, issues);

  if (table.classDC) {
    const classDCRank = readClassDCRank(actor, slug);
    if (classDCRank !== null) {
      compareRank(STAT_LABELS.classDC, classDCRank, expectedRankAtLevel(table.classDC, level), level, issues);
    }
  }

  // Spell DC progression intentionally NOT checked here. The PF2e system grants
  // the rank advancement via class-feature rule elements (Expert Spellcaster
  // at L11, Master at L19). When a feature is missing, `class-feature-detail`
  // already emits CLASS_FEATURE_NOT_PRESENT — and that's the actionable signal.
  // Reading `entry.statistic.rank` here returned trained for users whose
  // system has correctly advanced the rank, producing false-positives.
  if (false && table.spellDC) {
    const expectedSpell = expectedRankAtLevel(table.spellDC, level);
    const entries = actor.spellcasting?.contents ?? [];
    for (const entry of entries) {
      if (entry?.system?.prepared?.value === "items") continue;
      if (isRitualEntry(entry)) continue;
      if (isInnateOrFocusEntry(entry)) continue;
      const effectiveRank = getEntryEffectiveRank(entry);
      if (typeof effectiveRank !== "number") continue;
      const entryName = entry.name ?? entry.tradition ?? "Spellcasting";
      compareRank(`Spell DC (${entryName})`, effectiveRank, expectedSpell, level, issues);
    }
  }
}

function checkSkillMinLevel(actor, issues) {
  const level = Number(actor.system?.details?.level?.value ?? 0) || 0;
  const skills = actor.skills;
  if (!skills) return;
  for (const key of SKILLS) {
    const skill = skills.get ? skills.get(key) : skills[key];
    const rank = skill?.rank;
    if (typeof rank !== "number" || rank < 2) continue;
    const minLevel = SKILL_RANK_MIN_LEVEL[rank];
    if (!minLevel) continue;
    if (level < minLevel) {
      issues.push(makeIssue("SKILL_RANK_TOO_HIGH_FOR_LEVEL", SEVERITY.ERROR, {
        skill: key,
        rank: rankName(rank),
        characterLevel: level,
        minLevel
      }));
    }
  }
}

export function auditProficiencyProgression(actor) {
  const issues = [];
  if (actor?.type === "character") {
    checkClassProgression(actor, issues);
    checkSkillMinLevel(actor, issues);
  }
  const summary = {
    errors: issues.filter((i) => i.severity === SEVERITY.ERROR).length,
    warnings: issues.filter((i) => i.severity === SEVERITY.WARN).length,
    infos: issues.filter((i) => i.severity === SEVERITY.INFO).length,
    total: issues.length
  };
  return { issues, summary };
}

export { LEVEL_GAINS, SKILL_RANK_MIN_LEVEL };
