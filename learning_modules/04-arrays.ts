// ============================================================
// 04 — ARRAYS
// ============================================================
//

// An array is an ORDERED list of values under one name.
// Where an object labels its values (dish.name), an array numbers them.
//

  // const steps = ["preheat", "sear", "rest"];

//
// Square brackets wrap the whole thing, commas separate the values, and the order
// you write them is the order they stay in.
//
// (Python aside: this is a list. Most of what follows works the same way there.)
//
//
// REACHING IN — by position
//
// Every value sits at a numbered POSITION, and the count starts at 0:
//
//     ["preheat",  "sear",  "rest"]
//        0          1        2
//
//     steps[0]        // "preheat"
//     steps[2]        // "rest"
//
// The brackets attach straight to the array. Read `steps[0]` as "steps, position 0."
// It's one expression that becomes the value sitting there, the same way `dish.name`
// became "Casserole" in 03. Objects reach in by label, arrays by position.
//
//
// HOW MANY — .length
//
//     steps.length    // 3
//
// A property, like dish.name — a fact the array carries about itself. No parens.
//
// Because the count starts at 0, the position numbers stop one short of the total:
// three items are numbered 0-1-2. So the last item is  steps[steps.length - 1].
//
//
// TYPING an array — say what's allowed INSIDE it
//
//   const steps: string[] = ["preheat", "sear"];      // only strings
//   const times: number[] = [3, 12, 5];               // only numbers
//
// The `[]` reads as "many of these." A string[] is "many strings." Put a number in
// it and tsc rejects the file. That refusal is the point — it's the same safety idea
// Sous needs for the AI's replies.
//
// For an array of objects, write one item's shape, then `[]`:
//
//   { name: string; minutes: number }[]      // many dishes
//
// One shape describes every item — you don't list them individually, and the array
// can hold 3 or 300.
//
// You can often skip the annotation entirely. TypeScript reads what you put in and
// works the type out itself — that's inference. Hover a variable to see what it got.
//
//
// WALKING an array — for...of
//
// You rarely want one item. You want all of them, one at a time:
//

  // for (const step of steps) {
  //   console.log(step);
  // }

//
// Read it as: "for each value of steps, call it `step`, and run the braces."
//
//   - `step` is a box you're naming right here. It doesn't exist before this line,
//     and it's gone after the closing brace.
//   - `of` means walk the VALUES.
//   - The braces are the body — they run once per item.
//
// With ["preheat", "sear", "rest"] the body runs three times: `step` holds "preheat",
// then "sear", then "rest". Then the array runs out and the loop stops on its own.
// You never say when to stop, and you never touch a position number.
//
// It's `const step` because each pass builds a brand new `step` box, uses it, and
// throws it away. Three passes, three separate boxes that share a name. Nothing is
// ever reassigned.
//
// (Python aside: this is `for step in steps:`.)
//
//
// BUILDING UP A VALUE AS YOU WALK
//
// A loop that prints is easy — each pass is independent. But often you want ONE
// answer built from every item: a total, a count, a collected list. That needs a box
// that survives across passes.
//
// Three parts, always:
//
//   let total = 0;                    // 1. a box, made BEFORE the loop
//   for (const n of [3, 12, 8]) {
//     total = total + n;              // 2. update it on every pass
//   }
//   console.log(total);               // 3. use it AFTER the loop — 23
//
// `let`, not `const` — you're reassigning it every pass, which is exactly what const
// forbids. One of the few times const is wrong.
//
// Read `total = total + n` RIGHT TO LEFT. It's not claiming they're equal. `=` means
// "work out the right side, then store it in the left":
//     pass 1:  total = 0 + 3    → 3
//     pass 2:  total = 3 + 12   → 15
//     pass 3:  total = 15 + 8   → 23
//
// `total += n` is shorthand for the same thing. You'll see it everywhere.
//
//
// ADDING TO AN ARRAY — .push
//
// .push puts one new item onto the END:
//
//   const found: string[] = [];      // starts empty
//   found.push("sear");              // now ["sear"]
//   found.push("rest");              // now ["sear", "rest"]
//
// Arrays aren't a fixed size — they grow as you push. That's what makes "collect the
// ones I want" possible: start empty, walk the original, push the keepers.
//
// .push changes the array it's called on rather than handing back a new one. Call it
// bare, like markBurnt in 03.
//
// An empty array is the one place you MUST annotate:
//
//   const found = [];                // TS has nothing to learn from
//   const found: string[] = [];      // now it knows
//
// Inference works by reading what's inside. An empty array has nothing inside.
//
//
// HANDING BACK vs PRINTING — two different "outputs"
//
//   function showTotal(times: number[]): void {      // PRINTS
//     console.log(23);
//   }
//   function getTotal(times: number[]): number {     // HANDS BACK
//     return 23;
//   }
//
// `showTotal(t)` paints text on your screen; the caller gets nothing back.
// `getTotal(t)` gives the number to whoever called it; nothing appears on screen
// until you print it yourself.
//
// Both are outputs in plain English. The return type only describes the second one —
// what comes back through `return`. That's all `: void` says: nothing comes back.
//
// It changes how you call them:
//   listDishes(dishes);                 // void — bare, it prints itself
//   console.log(totalMinutes(dishes));  // number — wrap it, or you see nothing
//
// Only a returned value can be used by more code — stored, added to, passed on.
// Printed text is gone. That's why the AI's observations have to come BACK to your
// validator, not just get printed at you.
//
//
// LETTING THE ARRAY DO THE WORK — .filter and arrow functions
//
// "Empty array, loop, if, push, return" is common enough that arrays have it built in:
//
//   const nums = [3, 12, 8];
//   const big = nums.filter(n => n > 5);    // [12, 8]
//
// .filter walks the array for you, runs your test once per item, keeps the ones where
// the test came back true, and hands back a NEW array. `nums` is untouched. You get
// an array back even if one item matches, or none.
//
// The `n => n > 5` part is a FUNCTION, written inline with no name:
//
//     n  =>  n > 5
//     │      └─ the body: the test. Its answer is what .filter uses.
//     └─ the parameter. .filter fills it with one item per pass,
//        exactly like `step` gets filled in a for...of.
//
// `=>` is the arrow. A one-line arrow function returns its body automatically — no
// `return`, no braces needed.
//
// The same thing the long way:
//     function isBig(n: number): boolean { return n > 5; }
//     const big = nums.filter(isBig);
//
// Identical. You hand .filter the function itself, never a call — .filter does the
// calling, once per item. The arrow is just shorter when it's one line, used once.
//
//
// RUNNING THIS FILE
//
// Paths are relative to where you're standing. This file is in learning_modules/, so
// the bare filename only works from inside that folder — from the repo root you have
// to say the folder too. `pwd` prints where you are.
//
// And the standing one: running a file does NOT type-check it. The types get stripped
// and the JavaScript runs. The editor's underlines and `npm run check` are the real
// check.
//
//
// WHY SOUS NEEDS THIS
//
// One dish object is a single observation. A recipe is a LIST of steps, and a cooking
// session is a LIST of observations over time. Arrays are how "what did the AI see?"
// becomes "what has the AI seen so far?"
//
// ============================================================
// EXERCISES  (write your answers below each one)
// ============================================================
//
// 1. Make an array called `steps` typed as string[] with three cooking steps in it.
//    console.log the first step, then the last step, then how many steps there are.
//    Use .length to get the last one rather than typing a number.
//

// const steps: string [] = ['Heat pan', 'Pour oil', 'Check Heat'];
// console.log(steps[0])
// console.log(steps[1])
// console.log(steps.length)

//
// 2. Use for...of to print every step in `steps`, one per line.
//


// for (const step of steps) {
//     console.log(step);
// }


//
// 3. Make an array `dishes` holding THREE dish objects, each with a name (string)
//    and minutes (number). Type the array yourself.
//    Then write a function `listDishes` that takes that array, walks it, and prints
//    a sentence per dish. It prints — it doesn't hand anything back. Work out its
//    return type from that.
//



const dishes = [
    {name: "Baked Salmon", minutes: 12},
    {name: "Tuna Casserole", minutes: 25},
    {name: "Steak", minutes: 8}
];
//
// function listDishes(dishes: {name: string; minutes: number}[]) {
//     for (const dish of dishes) {
//         console.log(`${dish.name} should be cooked for ${dish.minutes}.`);
//     }
// }
//
// listDishes(dishes)

//
// 4. Write `totalMinutes` — it takes your dishes array, adds up every dish's minutes,
//    and HANDS BACK the total. Print the result.
//    Same loop as 3. Two differences: you're building a running total as you walk
//    (see "BUILDING UP A VALUE"), and this one returns instead of printing — so its
//    return type isn't void, and the call has to be wrapped to see anything.
//

function totalMinutes(dishes: {name: string, minutes:number}[]): number {
    let total = 0
    for (const n of dishes)
        total = total + n.minutes;
    return total;
}

console.log(totalMinutes(dishes))

//
// 5. Write `quickDishes` — it takes your dishes array and hands back a NEW array
//    holding only the dishes under 10 minutes. Print the result.
//    Its return type is an array of dishes, not one dish. Work out how to write that.
//
//    Do it the LONG WAY first, with the pieces from "ADDING TO AN ARRAY":
//      - an empty array to collect into
//      - walk the original with for...of
//      - an if, testing the dish's minutes (02 has the comparison operators)
//      - push the keepers onto your collector
//      - hand the collector back
//
//    THEN, once that runs: rewrite it using .filter and an arrow function. Same
//    answer, about five fewer lines. Compare the two — that gap is the point.
//
