// ============================================================
// 03 — OBJECTS
// ============================================================
//

// An object groups related values under ONE name, each with a label (a "key").
// Where a variable holds one thing, an object holds a labelled bundle.
//

  // const dish = {
  //   name: "Baked Salmon",
  //   minutes: 12,
  //   isDone: false,
  // };

//
// - Curly braces { } wrap the whole object.
// - Each line is  key: value  — a label and what's stored under it.
// - Lines are separated by commas.
//
// Python parallel: this is basically a dict — {"name": "Baked Salmon"} — but
// the keys are written WITHOUT quotes, and you reach in with a DOT, not [ ].
//
//   dish.name        // "Baked Salmon"   ← dot notation, TS knows this key exists
//   dish["name"]     // also works, but the dot is what you'll use
//
// Changing a value inside:
//   dish.isDone = true;        // allowed even though the object is `const` (!)
//
// ⚠️ Why `const` still lets this change: `const` locks the BOX (you can't point
// `dish` at a different object), but not what's INSIDE the box. The contents can
// still move.
//
// Typing an object — say the exact shape you expect:
//   function serve(dish: { name: string; minutes: number }): string { ... }
// Inside the braces it's  key: type  (with ; or , between), not key: value.
//
// This is the heart of Sous: the AI will hand back an OBJECT of observations
// ({ doneness: "golden", color: "brown" }), and the type is how you say what a
// valid observation even looks like before your code trusts it.
//
// ============================================================
// EXERCISES  (write your answers below each one — no peeking at 02 for these)
// ============================================================
//
// 1. Make an object called `dish` with three keys: name (string), minutes
//    (number), and isBurnt (boolean). Give it real values. Then console.log
//    just the name, and on another line just the minutes.
//

const dish = {
    name: "Casserole",
    minutes: 15,
    isBurnt: false,
};
//
// console.log(dish.name)
// console.log(dish.minutes)

//
// 2. Write a function  summarize(dish: { name: string; minutes: number }): string
//    that takes a dish object and returns a sentence like
//    "Baked Salmon has been cooking for 12 minutes." Call it with your object
//    from exercise 1 and print the result.

function summarize(dish: {name: string; minutes: number; isBurnt: boolean}): string {
    return `${dish.name} has been cooking for ${dish.minutes} so it is ${dish.isBurnt} that it is burnt`
}
//
// console.log(summarize(dish))

//
//
//
// 3. Write a function  markBurnt(dish: { name: string; isBurnt: boolean }): void
//    that sets dish.isBurnt to true. Call it on your object, then console.log the
//    whole object afterward to prove the value changed.
//    (`: void` means the function returns nothing — it just DOES something.)
//

function markBurnt(dish: {minutes: number; isBurnt: boolean}): void {
    dish.minutes = 21;
    dish.isBurnt = true;

}

markBurnt(dish)

console.log(summarize(dish))