// Self-check for the page's logic. Run: node test.js
const assert = require("node:assert/strict");
const { nextDays, dayLabel, pickSpot, buildMessage } = require("./script.js");

// The No button always lands on screen and never on Yes or under her finger.
const view = { w: 375, h: 667 }, size = { width: 130, height: 52 };
const avoid = [{ left: 60, top: 420, right: 240, bottom: 500 }, { left: 150, top: 300, right: 290, bottom: 440 }];
for (let i = 0; i < 2000; i++) {
  const s = pickSpot(view, size, avoid);
  assert.ok(s.x >= 16 && s.y >= 16 && s.x + size.width <= view.w - 16 && s.y + size.height <= view.h - 16, "stays inside the viewport");
  assert.ok(!avoid.some((r) => s.x < r.right && s.x + size.width > r.left && s.y < r.bottom && s.y + size.height > r.top), "never overlaps");
}
assert.ok(pickSpot({ w: 100, h: 60 }, size, avoid), "tiny screen still returns a spot");

// Days start tomorrow, use local dates (23:30 must not roll into UTC), tag holidays, cross the new year.
const days = nextDays(new Date(2026, 11, 14, 23, 30), 21);
assert.equal(days[0].iso, "2026-12-15");
assert.equal(days.find((d) => d.iso === "2026-12-24").tag, "Xmas Eve");
assert.equal(days.find((d) => d.iso === "2026-12-19").weekend, true);
assert.equal(days.at(-1).iso, "2027-01-04");
assert.equal(dayLabel("2026-12-19"), "Sat 19 Dec");

// The message he receives.
const msg = buildMessage({ idea: "market", day: "2026-12-19", time: "17:00", cuisine: "indian", dish: "Biryani", spice: "2", custom: "", note: "" });
assert.equal(msg, "🐶 YES! It's a date\n\n🍷 What: Christmas market\n📅 When: Saturday 19 December\n⏰ Time: 17:00\n🍛 Food: Indian · Biryani\n🌶️ Spice: Proper spicy");
assert.match(buildMessage({ idea: "karaoke", day: "2026-12-19", time: "19:00", cuisine: "thai", dish: null, spice: null, custom: "", note: "" }), /🥥 Food: Thai$/); // no dish, no spice line
assert.match(buildMessage({ idea: "that rooftop bar", day: "2027-01-23", time: "19:00", cuisine: "indian", dish: "Chole bhature", spice: null, custom: "", note: "" }), /💡 What: that rooftop bar\n📅 When: Saturday 23 January/); // her own idea + another date
const custom = buildMessage({ idea: "hike", day: "2026-12-20", time: "flex", cuisine: null, dish: null, spice: null, custom: "Flammkuchen", note: "bring cocoa" });
assert.match(custom, /⏰ Time: flexible, you pick\n🍽️ Food: Flammkuchen\n\n💬 bring cocoa$/); // typed food gets a plate, note sits apart

console.log("all good 🐾");
