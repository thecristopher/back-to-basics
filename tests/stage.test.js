import { test } from "node:test";
import assert from "node:assert/strict";
import { BAR_CELLS, CARD_WIDTH, clearedLine, fallenLine, healthBar, introCard, spaced, worldOf } from "../src/actions/stage.js";

test("Malenia's world spreads a boss name's letters and keeps its words apart", () => {
  assert.equal(spaced("Two sum"), "T W O   S U M");
});

test("an exercise opens on a card framed by Claire's world", () => {
  const card = introCard({ title: "Hash maps", track: "node", level: 3 }, "Resident Evil", "node · Level 3");
  assert.equal(card.length, 4);
  assert.ok(card[0].includes("═") && card[0].includes("▌"));
  assert.ok(card[1].includes("H A S H   M A P S"));
  assert.ok(card[2].includes("node · Level 3"));
  assert.ok(card.every((line) => [...line].length <= CARD_WIDTH));
});

test("a title too long to spread is written as it is", () => {
  const title = "Group the anniversary playlist by the month Inde added each song";
  const card = introCard({ title, track: "python" }, "Elden Ring", "python");
  assert.ok(card[1].includes(title.toUpperCase()));
});

test("the boss's health is the share of tests still failing", () => {
  assert.equal(healthBar(0, 4, "Elden Ring"), `${"█".repeat(BAR_CELLS)} 4/4`);
  assert.equal(healthBar(2, 4, "Elden Ring"), `${"█".repeat(10)}${"░".repeat(10)} 2/4`);
  assert.equal(healthBar(4, 4, "Elizabeth"), `${"○".repeat(BAR_CELLS)} 0/4`);
});

test("a fallen run names the test that killed it, in each world's words", () => {
  const failures = [{ name: "keeps Inde's love note private" }, { name: "other" }];
  assert.equal(fallenLine(failures, "Elden Ring"), "YOU DIED  ·  keeps Inde's love note private");
  assert.equal(fallenLine(failures, "Resident Evil"), "YOU ARE DEAD  ·  keeps Inde's love note private");
  assert.equal(fallenLine([], "Elizabeth"), "CUT!");
});

test("clearing the tests is felled, cleared or wrapped by world", () => {
  assert.equal(clearedLine("Elden Ring"), "ENEMY FELLED");
  assert.equal(clearedLine("Resident Evil"), "AREA CLEARED");
  assert.equal(clearedLine("Elizabeth"), "THAT'S A WRAP");
});

test("a coach without a world gets the plain stage", () => {
  assert.equal(worldOf(null).fallen, "NOT YET");
  assert.equal(worldOf("Somewhere else").cleared, "CLEARED");
});
