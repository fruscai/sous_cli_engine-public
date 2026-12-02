// ============================================================
// 01 — VARIABLES, TYPES & FUNCTIONS
// ============================================================
//
// A variable is a named box that holds one value. Two ways to make one:
//
//   const dish = "Baked Salmon";   // never changes — the language ENFORCES it
//   let minutes = 8;               // can change later
//   minutes = 9;                   // fine, no `let` — the box already exists
//   dish = "Toast";                // ERROR: Assignment to constant variable.
//
// Default to `const`. Reach for `let` only when the value genuinely has to move —
// then the `let` itself tells a reader "this one changes."
//
// Python parallel: Python has no real const. CAPS like DISH are only a hint to
// humans; nothing stops you reassigning. In TypeScript, const is enforced.
//
// ⚠️  `=` gives a VALUE.  `:` declares a TYPE. Mixing them up gives
//     "The constant must be initialized." They are not interchangeable.
//
// The three basic types — usually you DON'T write them; TS reads the value:
//   let dish = "eggs";     // string  — text
//   let minutes = 3;       // number  — 3, 3.5, -2 are all just "number"
//   let isBurnt = false;   // boolean — only true or false
//
// Write the type explicitly in three cases:
//   1. Function parameters — ALWAYS (TS can't guess what a caller will pass).
//   2. Declaring with no value yet:      let dish: string;
//   3. Narrowing what's allowed:         let done: "raw" | "golden" | "burnt";
// That third one is a RULE, not a list — the box holds ONE string, and the | says
// which ones are legal. This is the Sous safety check on the AI.
//
// FUNCTIONS — a reusable machine: values go in, a value comes back out.
//
//   function describe(dish: string, minutes: number): string {
//     return `${dish} has been cooking for ${minutes} minutes!`;
//   }
//   console.log(describe("Baked Salmon", 9));
//
// - `describe` is the NAME you call.
// - `dish: string, minutes: number` are PARAMETERS — empty boxes + the type each
//   accepts. They're filled at call time, in order, and only exist INSIDE the { }.
// - `: string` after the parens is the RETURN TYPE — a promise of what comes back.
// - `return` is what produces the output. The call then BECOMES that value.
//
// ⚠️  No parens = never called.  console.log(describe) prints [Function: describe]
//     — you handed over the machine instead of the thing it makes.
//
// Template strings put a variable inside text: backticks ` ` and ${ }.
//   `${dish} is ready`   ✅        "${dish} is ready"  ✗ (prints literally)
// Same idea as Python's f"{dish}", different punctuation.
//
// Run with:  npx tsx learning_modules/01-variables.ts
//
// ============================================================
// EXERCISES
// ============================================================

// Exercise 1 — in 01-variables.ts:
//
//   - a const for a dish name (string)
//   - a let for elapsed minutes (number)
//   - a const for whether the pan is preheated (boolean)
//
//   Print all three with console.log.
//
//   Run it with npx tsx 01-variables.ts.

// const dish = "baked_salmon"
// let timeElapsed = 8
// const panHeated = true
// console.log(dish, timeElapsed, panHeated);

// Exercise 2: Add 1 to timeElapsed and print it again.
// Then try reassigning one of your consts (e.g. panHeated = false) and run it.
// Read the error you get — that error is the point of const.

// const dish = "baked_salmon"
// let timeElapsed = 8
// const panHeated = true
// timeElapsed += 1
// panHeated = false
// console.log(dish, timeElapsed, panHeated);

//
//  ⏺ Exercise 3: Write a function called describe that takes two parameters — a dish (string) and minutes (number) — and returns a sentence like:
//  baked_salmon has been cooking for 9 minutes
//  Then call it and print the result.
//  Two things to remember from hello.ts:
//  - Function parameters always need their types written out (name: string)
//  - Building a sentence from variables uses backticks and ${} — that's the `Hello, ${name}` pattern
//  Run it with npx tsx 01-variables.ts.

// const dish = "Baked Salmon"
// let minutes = 8
// let panHeated = true
// not needed because these two are called in the below function and filled with the value assigned at the time of call, which will also call the paramter "Baked Salmon" as a string, no need to specific any of these they can all be assigned in the console call later after function is setup

function describe(dish: string, minutes: number): string {
    return `${dish} has been cooking for ${minutes} minutes!`
}
console.log(describe("Baked Salmon", 9))