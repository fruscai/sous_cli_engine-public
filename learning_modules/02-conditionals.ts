// ============================================================
// 02 — CONDITIONALS
// ============================================================
//
// A conditional runs different code depending on whether something is true.
//
//   if (minutes < 5) {
//     return "raw";
//   } else if (minutes >= 5 && minutes <= 10) {
//     return "golden";
//   } else {
//     return "burnt";
//   }
//
// - Parens around the condition are REQUIRED.
// - Braces { } mark the blocks — not indentation like Python.
// - It's `else if`, not Python's `elif`.
//
// OPERATORS:
//   ===   equal          ← ALWAYS use this one
//   !==   not equal
//   >  <  >=  <=         greater / less / and-equal
//   &&    and   (Python: and)
//   ||    or    (Python: or)
//   !     not   (Python: not)
//
// ⚠️  = vs == vs ===  — the most notorious bug in this language family:
//   if (panHeated = true)     ASSIGNS true. Condition is ALWAYS true. Silently broken.
//   if (panHeated == true)    compares, but converts types behind your back.
//   if (panHeated === true)   compares strictly ✅
//   "5" == 5   is true (!).   "5" === 5   is false.   Always ===.
//   (Also: `panHeated === true` is redundant — it's already a boolean. Just use it.)
//
// ⚠️  Python habits that silently break here:
//   - and / or / not  →  must be  && / || / !
//   - `5 < minutes < 10` does NOT work. TS reads left-to-right: `5 < minutes` gives
//     a boolean, then compares THAT to 10. Nonsense. Write `minutes > 5 && minutes < 10`.
//   - TRUE / True don't exist. It's lowercase `true`.
//
// ⚠️  Test the BOUNDARIES, not the middle. For "raw <5, golden 5–10, burnt >10",
//     test 4, 5, 10, 11. A `>` where you needed `>=` runs fine and looks believable.
//     Types can't catch a boundary bug — only thinking can.
//
// AN EXPRESSION IS ALREADY A VALUE — you often don't need the `if`:
//   function canStart(panHeated: boolean, hasOil: boolean): boolean {
//     return panHeated && hasOil;     // the condition IS the answer
//   }
// Use `if` when doing real work (a number → one of three WORDS). Skip it when the
// answer is already sitting in the condition. (You'd never write `if (2+3===5) return 5`.)
//
// FUNCTIONS CALLING FUNCTIONS — one machine feeds another:
//   const word = checkDoneness(minutes);   // call it, CATCH what it hands back
//   return `${dish} is ${word} after ${minutes} minutes`;
//
//   - `function` is ONLY for MAKING a function. To CALL, just name + a real value:
//     checkDoneness(7)  — never re-write `function`, types, or parameter names.
//   - Pass along what you were handed: checkDoneness(minutes), NOT checkDoneness(7)
//     hardcoded inside — otherwise it ignores the minutes it was actually given.
//   - Same-named parameters in different functions are DIFFERENT boxes — same label,
//     different rooms. The value is handed along, not shared.
//
// Run with:  npx tsx learning_modules/02-conditionals.ts
//
// ============================================================
// EXERCISES
// ============================================================

  // Exercises — in 02-conditionals.ts:

  // 1. Write a function checkDoneness(minutes: number): string that returns "raw" under 5 minutes, "golden" from 5 to 10, and "burnt" over 10. Print it with a few different numbers.

// function checkDoness(minutes: number): string {
//     if (minutes < 5)
//         return("Raw")
//       else if (minutes >= 5 && minutes <= 10)
//           return("Golden")
//       else return("Burnt")
//   }
//
//   console.log(checkDoness(11))

  // 2. Write a function canStart(panHeated: boolean, hasOil: boolean): boolean that returns true only if both are true. Try it with all four combinations.

// function canStart(panHeated: boolean, hasOil: boolean): string {
//     if (panHeated && hasOil)
//         return "Ready to GO!!!"
//     else
//         return "Hmmm, something's not right"
// }
//
// console.log(canStart(true, true))alrifht

// 3. Write describeStep(dish: string, minutes: number): string that uses checkDoneness inside it, and returns a sentence like "salmon is golden after 7 minutes".

function checkDoness(minutes: number): string {
    if (minutes < 5)
        return("Raw")
      else if (minutes >= 5 && minutes <= 10)
          return("Golden")
      else return("Burnt")
  }

function describeStep(dish: string, minutes: number): string {
    const word = checkDoness(minutes)
        return `That ${dish} is looking friggen ${word}!`
    }

console.log(describeStep("Baked Salmon", 15))

// Run with npx tsx learning_modules/02-conditionals.ts (or drop the folder if you're already in it).