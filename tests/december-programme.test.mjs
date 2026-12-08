import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const source = await readFile(new URL("december-programme.js", root), "utf8");
const script = await readFile(new URL("script.js", root), "utf8");
const html = await readFile(new URL("index.html", root), "utf8");
const programmeCSS = await readFile(new URL("december-programme.css", root), "utf8");
const context = vm.createContext({
  window: {},
  document: { getElementById() { return null; } }
});
vm.runInContext(source, context, { filename: "december-programme.js" });
const programme = context.window.PortsideDecember;
assert.ok(programme, "The programme must expose its pure date model before DOM initialization");

const musicDates = [10, 13, 17, 20, 22, 24, 27, 29].map(day => `2026-12-${String(day).padStart(2, "0")}`);
const decemberDates = Array.from({ length: 31 }, (_, index) => `2026-12-${String(index + 1).padStart(2, "0")}`);

test("exactly the eight requested December dates have live music at 21:15 in the Lobby", () => {
  assert.deepEqual(Array.from(programme.MUSIC_DATES), musicDates);
  assert.deepEqual(decemberDates.filter(date => programme.eventForDate(date).type === "music"), musicDates);
  for (const date of musicDates) {
    const event = programme.eventForDate(date);
    assert.equal(event.titleKey, "liveMusic", date);
    assert.equal(event.time, "21:15", date);
    assert.equal(event.location, "Lobby", date);
  }
});

test("Tuesday and Saturday use dance/acrobatics except for the explicit live-music overrides", () => {
  for (const date of decemberDates) {
    const event = programme.eventForDate(date);
    const weekday = new Date(`${date}T12:00:00Z`).getUTCDay();
    const expected = musicDates.includes(date) ? "music" : [2, 6].includes(weekday) ? "performance" : "show";
    assert.equal(event.type, expected, date);
    assert.equal(event.titleKey, expected === "music" ? "liveMusic" : expected === "performance" ? "danceShow" : "showTime", date);
    assert.equal(event.time, "21:15", date);
  }
  assert.equal(programme.eventForDate("2026-12-22").type, "music");
  assert.equal(programme.eventForDate("2026-12-29").type, "music");
});

test("Frau Holle runs every evening from 1 to 24 December, including Thursdays", () => {
  for (const date of decemberDates) assert.equal(programme.eventForDate(date).holle, Number(date.slice(-2)) <= 24, date);
  for (const date of ["2026-12-03", "2026-12-10", "2026-12-17", "2026-12-24"]) assert.equal(programme.eventForDate(date).holle, true, date);
  assert.equal(programme.eventForDate("2026-11-30").holle, false);
  assert.equal(programme.eventForDate("2027-01-01").holle, false);
  assert.match(source, /20:45/);
});

test("special days carry correct Advent candles without invented ceremony times", () => {
  const expected = [13, 20, 24, 25, 26, 31].map(day => `2026-12-${day}`);
  assert.deepEqual(Object.keys(programme.SPECIAL_DATES).sort(), expected);
  assert.deepEqual(decemberDates.filter(date => programme.eventForDate(date).special).sort(), expected);
  assert.equal(programme.eventForDate("2026-12-13").special.candles, 3);
  assert.equal(programme.eventForDate("2026-12-20").special.candles, 4);
  for (const date of expected) assert.equal(programme.eventForDate(date).special.time, null, date);
  const newYear = programme.eventForDate("2026-12-31").special;
  assert.ok(newYear.titleKey && newYear.descriptionKey, "New Year's Eve must have a title and a not-yet-confirmed description");
});

test("both selectable periods contain exactly fourteen consecutive dates", () => {
  for (const index of [0, 1]) {
    const dates = Array.from(programme.periodDates(index));
    assert.equal(dates.length, 14);
    assert.equal(dates[0], index === 0 ? "2026-12-07" : "2026-12-21");
    assert.equal(dates[13], index === 0 ? "2026-12-20" : "2027-01-03");
    for (let day = 1; day < dates.length; day += 1) assert.equal(Date.parse(dates[day]) - Date.parse(dates[day - 1]), 86_400_000);
  }
});

test("the date model rejects invalid calendar dates and invalid date formats", () => {
  for (const date of ["2026-12-32", "2026-02-30", "2026-13-01", "2026-12-1", "13.12.2026", "", null]) {
    assert.throws(() => programme.eventForDate(date), undefined, String(date));
  }
});

test("the printable overview is a localized SVG in all four site languages", () => {
  for (const lang of ["de", "tr", "en", "ru"]) {
    const svg = programme.generatePosterSVG(lang);
    assert.match(svg, /^\s*<svg\b/);
    assert.match(svg, /20:45/);
    assert.match(svg, /21:15/);
    assert.doesNotMatch(svg, /undefined|NaN|\[object Object\]/);
    assert.match(svg, /<\/svg>\s*$/);
  }
});

test("Mini Disco and interactive Advent doors are not part of this programme preview", () => {
  assert.doesNotMatch(html, /id="mini-disco"|data-i18n="miniDiscoTitle"|event-mini-disco\.jpg/);
  assert.doesNotMatch(html, /id="adventGrid"|id="adventDemo"|src="advent(?:-story)?\.js/);
});

test("the duplicate music summary is removed and special-day photos use an uncropped layout", () => {
  assert.doesNotMatch(html, /class="december-music-strip"|id="decemberMusicDates"/);
  assert.doesNotMatch(source, /getElementById\("decemberMusicDates"\)/);
  assert.match(programmeCSS, /\.december-special-card > img,[\s\S]*?height: auto;[\s\S]*?object-fit: contain;/);
  assert.match(programmeCSS, /@media \(max-width: 620px\)[\s\S]*?\.december-special-card \{[^}]*grid-template-columns: minmax\(0, 1fr\)/);
  assert.doesNotMatch(programmeCSS, /min-height: 185px|height: 170px/);
});

test("Christmas cards use the supplied festive Port Side logo without replacing Advent candle images", () => {
  assert.match(source, /special\.candles === 3 \? "december-advent-third\.jpg" : special\.candles === 4 \? "december-advent-fourth\.jpg" : "christmas-port-side-logo\.jpg"/);
});

test("daily activity times, locations and posters retain the approved current-live content", async () => {
  const before = execFileSync("git", ["show", "HEAD:script.js"], { cwd: root, encoding: "utf8" });
  const extract = value => {
    const start = value.indexOf("const content = {");
    const end = value.indexOf("const wellnessActivities", start);
    return JSON.stringify(vm.runInNewContext(`${value.slice(start, end)}\ncontent.activities;`));
  };
  assert.equal(extract(script), extract(before));
  assert.match(script, /const DAY_OFF_UTC_WEEKDAY\s*=\s*4\s*;/);
  for (const file of ["gallery.js", "gallery-config.js", "sudoku.js", "sudoku-config.js", "sudoku-i18n.js", "style.css", "christmas.css", "manifest.json"]) {
    const original = execFileSync("git", ["show", `HEAD:${file}`], { cwd: root });
    assert.ok((await readFile(new URL(file, root))).equals(original), `${file} must remain byte-identical`);
  }
  const oldGameUrl = before.match(/const GAME_SITE_URL = "([^"]+)"/)[1];
  assert.equal(script.match(/const GAME_SITE_URL = "([^"]+)"/)[1], oldGameUrl);
  assert.doesNotMatch(source, /\bfetch\s*\(|localStorage|sessionStorage/);
});
