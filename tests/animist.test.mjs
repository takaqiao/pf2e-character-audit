import assert from "node:assert/strict";
import test from "node:test";
import { auditProficiencyProgression as audit, expectedRankAtLevel, LEVEL_GAINS }
  from "../scripts/audit/proficiency-progression.js";

// War of Immortals, Animist (https://2e.aonprd.com/Classes.aspx?ID=64).
// Use class grant levels from PF2e 8.7.2, not the shared feature's template level.
function animist(level, feats = []) {
  return {
    type: "character",
    class: { slug: "animist" },
    itemTypes: { feat: feats },
    system: {
      details: { level: { value: level } },
      saves: {
        fortitude: { rank: level < 3 ? 1 : 2 },
        reflex: { rank: level < 11 ? 1 : 2 },
        will: { rank: level < 13 ? 2 : 3 }
      },
      perception: { rank: level < 9 ? 1 : 2 }
    },
    classDC: { rank: 1 }
  };
}

function canny(target) {
  return {
    slug: "canny-acumen",
    flags: { pf2e: { rulesSelections: { cannyAcumen: target } } },
    system: { category: "general", level: { value: 1 } }
  };
}

function spotter() {
  return {
    slug: "master-spotter-ranger",
    system: { category: "class", level: { value: 12 }, subfeatures: { proficiencies: { perception: { rank: 3 } } } }
  };
}

test("issue #1: the trained Perception of a 1st-level Animist is correct", () => {
  assert.deepEqual(audit(animist(1)).issues, []);
});

for (let level = 1; level <= 20; level++) {
  test(`Animist class grants, level ${level}`, () => {
    assert.deepEqual(audit(animist(level)).issues, []);
    assert.equal(expectedRankAtLevel(LEVEL_GAINS.animist.spellDC, level),
      level < 7 ? 1 : level < 15 ? 2 : level < 19 ? 3 : 4);
  });
}

test("under-ranked characters still warn at each real advancement", () => {
  for (const [level, stat, label] of [[3, "fortitude", "Fortitude"], [9, "perception", "Perception"],
    [11, "reflex", "Reflex"], [13, "will", "Will"]]) {
    const actor = animist(level);
    (actor.system.saves[stat] ?? actor.system.perception).rank--;
    const { issues, summary } = audit(actor);
    assert.equal(summary.total, 1);
    assert.equal(summary.warnings, 1);
    assert.equal(issues[0].code, "RANK_BEHIND_PROGRESSION");
    assert.deepEqual(issues[0].params, { stat: label, level,
      expectedRank: stat === "will" ? "master" : "expert", actualRank: stat === "will" ? "expert" : "trained" });
  }
});

test("a shared feature, no source, or a higher rank than granted still gives an error", () => {
  const early = { slug: "perception-expertise", system: { category: "classfeature", level: { value: 3 },
    subfeatures: { proficiencies: { perception: { rank: 2 } } } } };
  for (const [level, rank, feats] of [[1, 2, []], [8, 2, [early]], [11, 3, []], [20, 3, []],
    [11, 3, [spotter()]], [12, 3, [{ ...spotter(), suppressed: true }]],
    [16, 3, [canny("system.perception.rank")]], [17, 4, [canny("system.perception.rank")]]]) {
    const actor = animist(level, feats);
    actor.system.perception.rank = rank;
    const { issues, summary } = audit(actor);
    assert.equal(summary.errors, 1);
    assert.equal(issues[0].code, "RANK_AHEAD_OF_PROGRESSION");
    assert.equal(issues[0].params.stat, "Perception");
  }
});

test("Canny Acumen applies to its choice only and becomes master at 17", () => {
  for (const [level, rank] of [[1, 2], [8, 2], [16, 2], [17, 3], [20, 3]]) {
    const actor = animist(level, [canny("system.perception.rank")]);
    actor.system.perception.rank = rank;
    assert.deepEqual(audit(actor).issues, []);
  }
  const actor = animist(1, [canny("system.saves.reflex.rank")]);
  actor.system.saves.reflex.rank = 2;
  actor.system.perception.rank = 2;
  assert.deepEqual(audit(actor).issues.map(i => i.params.stat), ["Perception"]);
});

test("missing choices, suppressed feats and future selections cannot excuse an early increase", () => {
  for (const feat of [canny(undefined), canny("perception"), { ...canny("system.perception.rank"), suppressed: true },
    { ...canny("system.perception.rank"), system: { level: { value: 1, taken: 7 } } }]) {
    const actor = animist(3, [feat]);
    actor.system.perception.rank = 2;
    assert.deepEqual(audit(actor).issues.map(i => i.code), ["RANK_AHEAD_OF_PROGRESSION"]);
  }
});

test("direct grants and Canny Acumen never stack or depend on feat order", () => {
  const feats = [canny("system.perception.rank"), spotter()];
  const actor = animist(12, feats);
  actor.system.perception.rank = 3;
  assert.deepEqual(audit(actor).issues, []);
  feats.reverse();
  assert.deepEqual(audit(actor).issues, []);
  actor.system.perception.rank = 4;
  assert.equal(audit(actor).issues[0].params.expectedRank, "master");
});

test("12th-level feat grants work for direct and selected increases", () => {
  const path = { slug: "perfections-path", system: { category: "class", level: { value: 12 },
    rules: [{ key: "ChoiceSet", flag: "save", selection: "will" }] } };
  const actor = animist(12, [spotter(), path]);
  actor.system.perception.rank = 3;
  actor.system.saves.will.rank = 3;
  assert.deepEqual(audit(actor).issues, []);
  actor.system.saves.reflex.rank = 3;
  assert.deepEqual(audit(actor).issues.map(i => i.params.stat), ["Reflex"]);
});

test("a direct save grant only affects the named save", () => {
  const feat = { slug: "evasiveness", system: { category: "class", level: { value: 12 },
    subfeatures: { proficiencies: { reflex: { rank: 3 } } } } };
  const actor = animist(12, [feat]);
  actor.system.saves.reflex.rank = 3;
  actor.system.saves.fortitude.rank = 3;
  assert.deepEqual(audit(actor).issues.map(i => i.params.stat), ["Fortitude"]);
});

test("primary Animist DC stays trained even with another class DC", () => {
  const actor = animist(17);
  delete actor.classDC;
  actor.system.proficiencies = { classDCs: { animist: { rank: 1 }, inventor: { rank: 2 } } };
  assert.deepEqual(audit(actor).issues, []);
  actor.system.proficiencies.classDCs.animist.rank = 2;
  assert.deepEqual(audit(actor).issues.map(i => i.params.stat), ["Class DC"]);
});

test("unrelated actors and incomplete data still skip unavailable statistics", () => {
  const actor = { type: "character", class: { system: { slug: "Animist" } },
    system: { details: { level: { value: 9 } } }, perception: { rank: 1 } };
  assert.deepEqual(audit(actor).issues.map(i => i.params.expectedRank), ["expert"]);
  delete actor.perception;
  for (const other of [actor, null, { type: "character" }, { ...actor, class: { slug: "unknown" } }]) {
    assert.deepEqual(audit(other).issues, []);
  }
});

test("other classes keep their own progression and skill checks", () => {
  const rogue = { type: "character", class: { slug: "rogue" },
    system: { details: { level: { value: 11 } }, perception: { rank: 2 } } };
  const [issue] = audit(rogue).issues;
  assert.equal(issue.code, "RANK_BEHIND_PROGRESSION");
  assert.equal(issue.params.expectedRank, "master");
  rogue.system.perception.rank = 3;
  assert.deepEqual(audit(rogue).issues, []);
  rogue.skills = { athletics: { rank: 4 } };
  assert.equal(audit(rogue).issues[0].code, "SKILL_RANK_TOO_HIGH_FOR_LEVEL");
  assert.deepEqual(audit({ ...rogue, type: "npc" }).issues, []);
});
