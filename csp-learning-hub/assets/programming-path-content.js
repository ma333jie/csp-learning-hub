/* Seven concept-first programming sites. AP pseudocode and Python examples are paired. */
window.CSP_PROGRAMMING_PATH = [
  {
    "id": "path-foundations",
    "slug": "foundations",
    "title": "Variables, types & expressions",
    "order": 1,
    "label": "Units 1–2",
    "description": "Give values names, work with data types, and evaluate expressions in AP pseudocode and Python.",
    "prerequisite": "Start here. No programming experience required.",
    "units": [
      {
        "number": 1,
        "title": "Variables & assignment",
        "goal": "Read, store and update values in the correct order.",
        "concepts": [
          {
            "title": "A name for a value",
            "text": "A variable lets a program refer to a stored value by name. Choose meaningful names such as apples or total_cost. A name must be assigned before you read it."
          },
          {
            "title": "Evaluate, then store",
            "text": "Assignment evaluates the expression on the right using current values, then stores the result under the name on the left. A later assignment replaces the previous value."
          },
          {
            "title": "Copying a number",
            "text": "Assigning one numerical variable to another copies its current value. Changing the first number later does not change the copied number."
          }
        ],
        "mistake": "Assignment is not an equation. apples = apples + 2 is valid Python: read the old value, add 2, then store the result.",
        "examples": [
          {
            "title": "A fruit delivery",
            "problem": "A stand starts with 3 apples. A delivery adds 2. Save a copy, then sell 1 apple.",
            "pseudocode": "apples ← 3\napples ← apples + 2\nsaved ← apples\napples ← apples - 1\nDISPLAY(apples)\nDISPLAY(saved)",
            "python": "apples = 3\napples = apples + 2\nsaved = apples\napples = apples - 1\nprint(apples)\nprint(saved)",
            "note": "AP uses ← for assignment and DISPLAY for output. Python uses = and print(). The variable names and operations match.",
            "trace": {
              "columns": [
                "apples",
                "saved",
                "Output"
              ],
              "steps": [
                {
                  "action": "Store the starting quantity",
                  "values": [
                    "3",
                    "—",
                    "—"
                  ],
                  "why": "The literal 3 becomes the current value of apples."
                },
                {
                  "action": "Add the delivery",
                  "values": [
                    "5",
                    "—",
                    "—"
                  ],
                  "why": "Read 3, calculate 3 + 2, then store 5."
                },
                {
                  "action": "Copy the current number",
                  "values": [
                    "5",
                    "5",
                    "—"
                  ],
                  "why": "saved receives the number 5."
                },
                {
                  "action": "Sell one apple",
                  "values": [
                    "4",
                    "5",
                    "—"
                  ],
                  "why": "Only apples changes. saved still holds 5."
                },
                {
                  "action": "Display both values",
                  "values": [
                    "4",
                    "5",
                    "4, then 5"
                  ],
                  "why": "Output reads the two current values in order."
                }
              ]
            },
            "prediction": "What two numbers are displayed?",
            "predictionAnswer": "4, then 5. saved keeps the earlier number.",
            "output": "4\n5"
          }
        ],
        "questions": [
          {
            "skill": "Understand",
            "language": "Concept",
            "prompt": "What does assignment do?",
            "code": "",
            "options": [
              "Tests whether two values are equal",
              "Stores the right-side value using the left-side name",
              "Always adds to an existing value",
              "Displays a value without storing it"
            ],
            "answer": 1,
            "why": "Assignment stores a value. Comparison and output are different operations."
          },
          {
            "skill": "Trace",
            "language": "Python",
            "prompt": "What is displayed?",
            "code": "x = 3\nx = 7\nprint(x)",
            "options": [
              "3",
              "10",
              "7",
              "An error"
            ],
            "answer": 2,
            "why": "The second assignment replaces 3 with 7."
          },
          {
            "skill": "Trace",
            "language": "AP pseudocode",
            "prompt": "What is displayed?",
            "code": "a ← 2\nb ← a\na ← 9\nDISPLAY(b)",
            "options": [
              "2",
              "9",
              "11",
              "b"
            ],
            "answer": 0,
            "why": "b copied the number 2 before a changed."
          },
          {
            "skill": "Debug",
            "language": "Python",
            "prompt": "Which statement increases apples by 2?",
            "code": "",
            "options": [
              "apples == 2",
              "apples = 2",
              "2 = apples",
              "apples = apples + 2"
            ],
            "answer": 3,
            "why": "The right side reads the old quantity and adds 2. = 2 replaces the quantity."
          },
          {
            "skill": "Apply",
            "language": "AP pseudocode",
            "prompt": "Which sequence swaps the numbers in a and b?",
            "code": "",
            "options": [
              "a ← b; b ← a",
              "temp ← a; a ← b; b ← temp",
              "a ← temp; b ← a",
              "temp ← b; b ← temp"
            ],
            "answer": 1,
            "why": "A temporary variable preserves a before it is overwritten."
          },
          {
            "skill": "Understand",
            "language": "Python",
            "prompt": "Which is a valid, meaningful variable name?",
            "code": "",
            "options": [
              "2apples",
              "apple count",
              "apple_count",
              "class"
            ],
            "answer": 2,
            "why": "apple_count uses letters and an underscore. Names cannot start with a digit, contain spaces, or use the Python keyword class."
          }
        ]
      },
      {
        "number": 2,
        "title": "Data types & expressions",
        "goal": "Choose suitable values and evaluate expressions before storing results.",
        "concepts": [
          {
            "title": "Numbers, strings and Booleans",
            "text": "Numbers support arithmetic. Strings represent text and use quotes in code. A Boolean has one of two values: true or false. Python writes these as True and False."
          },
          {
            "title": "Order of operations",
            "text": "Parentheses come first, then multiplication and division, then addition and subtraction. Store a calculation after its input values are ready."
          },
          {
            "title": "Whole groups and leftovers",
            "text": "For nonnegative integers, Python // finds a whole-number quotient and % finds a remainder. AP pseudocode uses MOD for the remainder. Python / performs division; it is different from //."
          }
        ],
        "mistake": "\"3\" is text and 3 is a number. Python input() returns a string; convert suitable numerical input with int() before arithmetic.",
        "examples": [
          {
            "title": "Share the apples",
            "problem": "Share 17 apples among 5 people. Find the leftovers and the cost of the whole batch at 2 coins each.",
            "pseudocode": "apples ← 17\npeople ← 5\nleftovers ← apples MOD people\ncost ← apples * 2\nDISPLAY(leftovers)\nDISPLAY(cost)",
            "python": "apples = 17\npeople = 5\nleftovers = apples % people\ncost = apples * 2\nprint(leftovers)\nprint(cost)",
            "note": "MOD and % match here because both operands are nonnegative integers. In Python, apples // people would give 3 apples per person.",
            "trace": {
              "columns": [
                "apples",
                "people",
                "leftovers",
                "cost",
                "Output"
              ],
              "steps": [
                {
                  "action": "Store the inputs",
                  "values": [
                    "17",
                    "5",
                    "—",
                    "—",
                    "—"
                  ],
                  "why": "Inputs are numerical values, not quoted strings."
                },
                {
                  "action": "Find the remainder",
                  "values": [
                    "17",
                    "5",
                    "2",
                    "—",
                    "—"
                  ],
                  "why": "17 = 5 × 3 + 2, so 2 remain."
                },
                {
                  "action": "Calculate the cost",
                  "values": [
                    "17",
                    "5",
                    "2",
                    "34",
                    "—"
                  ],
                  "why": "Multiply the quantity 17 by the price 2."
                },
                {
                  "action": "Display the results",
                  "values": [
                    "17",
                    "5",
                    "2",
                    "34",
                    "2, then 34"
                  ],
                  "why": "The stored calculations are ready to read."
                }
              ]
            },
            "prediction": "What are the leftovers and cost?",
            "predictionAnswer": "2 apples remain and the batch costs 34 coins.",
            "output": "2\n34"
          }
        ],
        "questions": [
          {
            "skill": "Understand",
            "language": "Python",
            "prompt": "Which value is a Boolean?",
            "code": "",
            "options": [
              "\"False\"",
              "False",
              "0.5",
              "\"0\""
            ],
            "answer": 1,
            "why": "False without quotes is a Boolean. Quoted values are strings."
          },
          {
            "skill": "Trace",
            "language": "Python",
            "prompt": "What is displayed?",
            "code": "print(2 + 3 * 4)",
            "options": [
              "20",
              "24",
              "14",
              "9"
            ],
            "answer": 2,
            "why": "Multiplication happens first: 3 × 4 = 12, then 2 + 12 = 14."
          },
          {
            "skill": "Trace",
            "language": "AP pseudocode",
            "prompt": "What is displayed?",
            "code": "DISPLAY(17 MOD 5)",
            "options": [
              "3",
              "3.4",
              "5",
              "2"
            ],
            "answer": 3,
            "why": "The remainder after making 3 groups of 5 is 2."
          },
          {
            "skill": "Debug",
            "language": "Python",
            "prompt": "age_text contains \"16\" from input(). Which compares its numerical value with 13?",
            "code": "",
            "options": [
              "int(age_text) >= 13",
              "age_text >= 13",
              "\"age_text\" >= 13",
              "age_text = 13"
            ],
            "answer": 0,
            "why": "int() converts valid integer text to a number. Comparing a string with an integer using >= raises an error."
          },
          {
            "skill": "Apply",
            "language": "Python",
            "prompt": "Which expression finds the number of full groups of 5 in 23 items?",
            "code": "",
            "options": [
              "23 % 5",
              "23 / 5",
              "23 // 5",
              "23 + 5"
            ],
            "answer": 2,
            "why": "23 // 5 is 4. % gives the 3 leftovers and / gives 4.6."
          },
          {
            "skill": "Trace",
            "language": "Python",
            "prompt": "What is displayed?",
            "code": "name = \"apple\"\nprint(name + \"s\")",
            "options": [
              "apples",
              "apple + s",
              "An error",
              "names"
            ],
            "answer": 0,
            "why": "+ joins strings here, producing apples."
          }
        ]
      }
    ]
  },
  {
    "id": "path-selection",
    "slug": "selection",
    "title": "Logic & selection",
    "order": 2,
    "label": "Units 3–4",
    "description": "Build Boolean conditions, test boundaries, and choose the correct branch.",
    "prerequisite": "Continue after Variables, types & expressions.",
    "units": [
      {
        "number": 3,
        "title": "Boolean expressions",
        "goal": "Build conditions that match the intended rule, including boundaries.",
        "concepts": [
          {
            "title": "Compare current values",
            "text": "Comparisons produce Boolean values. AP uses = for equality and ≠ for inequality; Python uses == and !=. Both use <, >, <= and >= in these examples."
          },
          {
            "title": "Combine rules",
            "text": "AND requires both conditions. OR requires at least one, including when both are true. NOT reverses a Boolean. Python uses lowercase and, or and not."
          },
          {
            "title": "Test the edges",
            "text": "For ages 13 through 17, use age >= 13 AND age < 18. Check 12, 13, 17 and 18 to see both included and excluded boundaries."
          }
        ],
        "mistake": "Do not use OR when both requirements must hold. age >= 13 OR has_ticket would allow someone who meets only one requirement.",
        "examples": [
          {
            "title": "Check an entry rule",
            "problem": "A visitor needs to be at least 13 and have a ticket. Evaluate the rule for a 16-year-old with a ticket.",
            "pseudocode": "age ← 16\nhasTicket ← true\nallowed ← (age ≥ 13) AND hasTicket\nDISPLAY(allowed)",
            "python": "age = 16\nhas_ticket = True\nallowed = (age >= 13) and has_ticket\nprint(allowed)",
            "note": "AP Booleans are written true/false here; Python uses True/False. hasTicket and has_ticket name the same idea.",
            "trace": {
              "columns": [
                "age ≥ 13",
                "Ticket",
                "AND result",
                "Output"
              ],
              "steps": [
                {
                  "action": "Read the inputs",
                  "values": [
                    "—",
                    "true",
                    "—",
                    "—"
                  ],
                  "why": "age is 16 and the ticket value is true."
                },
                {
                  "action": "Evaluate the comparison",
                  "values": [
                    "true",
                    "true",
                    "—",
                    "—"
                  ],
                  "why": "16 is at least 13."
                },
                {
                  "action": "Combine the two requirements",
                  "values": [
                    "true",
                    "true",
                    "true",
                    "—"
                  ],
                  "why": "AND is true because both operands are true."
                },
                {
                  "action": "Display the Boolean",
                  "values": [
                    "true",
                    "true",
                    "true",
                    "true / True"
                  ],
                  "why": "The languages print the same logical result with different capitalization."
                }
              ]
            },
            "prediction": "Does the rule allow entry?",
            "predictionAnswer": "Yes. Both requirements are true; Python displays True.",
            "output": "True"
          }
        ],
        "questions": [
          {
            "skill": "Understand",
            "language": "Concept",
            "prompt": "When is A OR B true?",
            "code": "",
            "options": [
              "Only when both are true",
              "Only when exactly one is true",
              "When at least one is true",
              "Only when A is false"
            ],
            "answer": 2,
            "why": "OR includes either true operand and the case where both are true."
          },
          {
            "skill": "Trace",
            "language": "Python",
            "prompt": "What is displayed?",
            "code": "print((5 > 3) and (2 > 4))",
            "options": [
              "True",
              "False",
              "2",
              "An error"
            ],
            "answer": 1,
            "why": "The first comparison is True but the second is False, so and gives False."
          },
          {
            "skill": "Trace",
            "language": "AP pseudocode",
            "prompt": "What is displayed?",
            "code": "ready ← false\nDISPLAY(NOT ready)",
            "options": [
              "true",
              "false",
              "ready",
              "NOT"
            ],
            "answer": 0,
            "why": "NOT reverses false to true."
          },
          {
            "skill": "Apply",
            "language": "Python",
            "prompt": "Which condition includes ages 13 through 17 only?",
            "code": "",
            "options": [
              "age > 13 and age < 17",
              "age >= 13 or age < 18",
              "age < 13 and age >= 18",
              "age >= 13 and age < 18"
            ],
            "answer": 3,
            "why": "The lower boundary 13 is included and the upper boundary 18 is excluded."
          },
          {
            "skill": "Debug",
            "language": "Python",
            "prompt": "Which operator compares two values for equality?",
            "code": "",
            "options": [
              "=",
              "==",
              "!=",
              "←"
            ],
            "answer": 1,
            "why": "== compares. = assigns; != tests inequality; ← is AP assignment notation."
          },
          {
            "skill": "Apply",
            "language": "Concept",
            "prompt": "Entry requires a ticket and either an adult age (18+) or permission. Which expression matches?",
            "code": "",
            "options": [
              "ticket OR adult OR permission",
              "ticket AND adult AND permission",
              "ticket AND (adult OR permission)",
              "NOT ticket AND adult"
            ],
            "answer": 2,
            "why": "The ticket is always required, while either adult or permission satisfies the other requirement."
          }
        ]
      },
      {
        "number": 4,
        "title": "Selection & branches",
        "goal": "Choose branches in order and explain which statements execute.",
        "concepts": [
          {
            "title": "One decision, two paths",
            "text": "IF / ELSE chooses exactly one branch. Python uses if / else, colons and indentation. Only the selected body runs; execution then continues after the whole decision."
          },
          {
            "title": "Multiple choices",
            "text": "An IF / ELSE IF / ELSE chain selects the first matching branch. Python writes elif. Test more restrictive thresholds first, such as >= 90 before >= 80."
          },
          {
            "title": "Independent and nested decisions",
            "text": "Two separate IF statements are checked independently and may both run. A nested IF is checked only after the outer condition selects its containing branch."
          }
        ],
        "mistake": "Python indentation is part of the program. A statement aligned after the if/else block runs regardless of which branch was chosen.",
        "examples": [
          {
            "title": "Choose a grade band",
            "problem": "Display A for scores of at least 90, B for at least 80 but below 90, and Practice otherwise. Test score 85.",
            "pseudocode": "score ← 85\nIF (score ≥ 90)\n{\n  DISPLAY(\"A\")\n}\nELSE\n{\n  IF (score ≥ 80)\n  {\n    DISPLAY(\"B\")\n  }\n  ELSE\n  {\n    DISPLAY(\"Practice\")\n  }\n}",
            "python": "score = 85\nif score >= 90:\n    print(\"A\")\nelif score >= 80:\n    print(\"B\")\nelse:\n    print(\"Practice\")",
            "note": "AP uses a nested IF in the ELSE block. Python elif expresses the same chain. Both choose B for 85.",
            "trace": {
              "columns": [
                "score",
                "≥ 90",
                "≥ 80",
                "Output"
              ],
              "steps": [
                {
                  "action": "Read the score",
                  "values": [
                    "85",
                    "—",
                    "—",
                    "—"
                  ],
                  "why": "Use the current score value."
                },
                {
                  "action": "Test the first threshold",
                  "values": [
                    "85",
                    "false",
                    "—",
                    "—"
                  ],
                  "why": "85 is below 90, so enter ELSE."
                },
                {
                  "action": "Test the second threshold",
                  "values": [
                    "85",
                    "false",
                    "true",
                    "—"
                  ],
                  "why": "85 is at least 80, so choose B."
                },
                {
                  "action": "Skip the remaining branch",
                  "values": [
                    "85",
                    "false",
                    "true",
                    "B"
                  ],
                  "why": "The Practice branch is not executed."
                }
              ]
            },
            "prediction": "Which single message appears?",
            "predictionAnswer": "B. The first condition is false; the second is true.",
            "output": "B"
          }
        ],
        "questions": [
          {
            "skill": "Trace",
            "language": "Python",
            "prompt": "What is displayed at the boundary?",
            "code": "score = 60\nif score >= 60:\n    print(\"Pass\")\nelse:\n    print(\"Practice\")",
            "options": [
              "Practice",
              "Pass",
              "Both messages",
              "Nothing"
            ],
            "answer": 1,
            "why": ">= includes 60, so only the if body executes."
          },
          {
            "skill": "Trace",
            "language": "Python",
            "prompt": "What is displayed?",
            "code": "x = 8\nif x > 5:\n    print(\"A\")\nif x > 7:\n    print(\"B\")",
            "options": [
              "A only",
              "B only",
              "A, then B",
              "Neither"
            ],
            "answer": 2,
            "why": "These are independent if statements. Both conditions are true."
          },
          {
            "skill": "Understand",
            "language": "Concept",
            "prompt": "What happens after a true condition in an if / elif / else chain?",
            "code": "",
            "options": [
              "The program always terminates",
              "The selected body executes; later branches in that chain are skipped",
              "Every later true branch also executes",
              "The else branch always executes"
            ],
            "answer": 1,
            "why": "One chain selects its first matching branch, then continues after the chain."
          },
          {
            "skill": "Debug",
            "language": "Python",
            "prompt": "A score of 95 prints Pass. What fixes the intended A / Pass bands?",
            "code": "if score >= 60:\n    print(\"Pass\")\nelif score >= 90:\n    print(\"A\")",
            "options": [
              "Replace elif with else without changing its condition",
              "Put the >= 90 test first",
              "Use score = 90 as the condition",
              "Indent print(\"A\") outside the chain"
            ],
            "answer": 1,
            "why": "The broad >= 60 condition captures 95 first. Test the more restrictive band first."
          },
          {
            "skill": "Trace",
            "language": "AP pseudocode",
            "prompt": "What is displayed?",
            "code": "age ← 12\nIF (age ≥ 13)\n{\n  IF (age < 18)\n  {\n    DISPLAY(\"Teen\")\n  }\n}\nDISPLAY(\"Done\")",
            "options": [
              "Teen only",
              "Teen, then Done",
              "Nothing",
              "Done only"
            ],
            "answer": 3,
            "why": "The outer condition is false, so the nested block is skipped. Done is outside it."
          },
          {
            "skill": "Apply",
            "language": "Python",
            "prompt": "Which arrangement prints exactly one shipping charge?",
            "code": "",
            "options": [
              "Two independent if statements with overlapping conditions",
              "An if / elif / else chain with an appropriate final else",
              "Three unconditional print calls",
              "A comparison without a print call"
            ],
            "answer": 1,
            "why": "A complete chain selects exactly one shipping band."
          }
        ]
      }
    ]
  },
  {
    "id": "path-loops",
    "slug": "loops",
    "title": "Loops & repetition",
    "order": 3,
    "label": "Units 5–6",
    "description": "Trace fixed-count loops and condition-controlled loops, including zero iterations and stopping rules.",
    "prerequisite": "Continue after Logic & selection.",
    "units": [
      {
        "number": 5,
        "title": "Count-controlled loops",
        "goal": "Track a repeated update for a known number of iterations.",
        "concepts": [
          {
            "title": "Repeat a fixed count",
            "text": "AP REPEAT n TIMES executes a body n times for a nonnegative integer n. Python for _ in range(n): does the same. The underscore means the counter value is not needed."
          },
          {
            "title": "Keep a running total",
            "text": "Initialize an accumulator before the loop. Update it inside the body, then use its final value after the loop. Resetting it inside loses earlier work."
          },
          {
            "title": "Read range carefully",
            "text": "Python range(1, 4) provides 1, 2, 3; the stop is excluded. range(4) provides 0, 1, 2, 3. Indentation determines which statements repeat."
          }
        ],
        "mistake": "A loop body can execute zero times. REPEAT 0 TIMES and range(0) leave an accumulator at its initial value.",
        "examples": [
          {
            "title": "Pack three boxes",
            "problem": "Each box needs 2 apples. Calculate the apples needed for 3 boxes.",
            "pseudocode": "total ← 0\nREPEAT 3 TIMES\n{\n  total ← total + 2\n}\nDISPLAY(total)",
            "python": "total = 0\nfor _ in range(3):\n    total = total + 2\nprint(total)",
            "note": "The AP and Python bodies both execute exactly three times. print is outside the Python loop.",
            "trace": {
              "columns": [
                "Iteration",
                "total",
                "Output"
              ],
              "steps": [
                {
                  "action": "Initialize",
                  "values": [
                    "0",
                    "0",
                    "—"
                  ],
                  "why": "No boxes have been packed."
                },
                {
                  "action": "Pack box 1",
                  "values": [
                    "1",
                    "2",
                    "—"
                  ],
                  "why": "0 + 2 = 2."
                },
                {
                  "action": "Pack box 2",
                  "values": [
                    "2",
                    "4",
                    "—"
                  ],
                  "why": "The previous total is retained."
                },
                {
                  "action": "Pack box 3",
                  "values": [
                    "3",
                    "6",
                    "—"
                  ],
                  "why": "4 + 2 = 6."
                },
                {
                  "action": "Exit and display",
                  "values": [
                    "3",
                    "6",
                    "6"
                  ],
                  "why": "Three iterations are complete; display once."
                }
              ]
            },
            "prediction": "What is the final total?",
            "predictionAnswer": "6 apples: the update adds 2 three times.",
            "output": "6"
          }
        ],
        "questions": [
          {
            "skill": "Understand",
            "language": "Python",
            "prompt": "How many values does range(4) provide?",
            "code": "",
            "options": [
              "3",
              "4",
              "5",
              "An unlimited number"
            ],
            "answer": 1,
            "why": "It provides 0, 1, 2 and 3: four values."
          },
          {
            "skill": "Trace",
            "language": "AP pseudocode",
            "prompt": "What is displayed?",
            "code": "total ← 1\nREPEAT 3 TIMES\n{\n  total ← total + 2\n}\nDISPLAY(total)",
            "options": [
              "3",
              "6",
              "7",
              "9"
            ],
            "answer": 2,
            "why": "The successive totals are 3, 5 and 7."
          },
          {
            "skill": "Trace",
            "language": "Python",
            "prompt": "What is displayed?",
            "code": "total = 0\nfor n in range(1, 4):\n    total += n\nprint(total)",
            "options": [
              "6",
              "10",
              "3",
              "4"
            ],
            "answer": 0,
            "why": "Add 1 + 2 + 3. The stop value 4 is excluded."
          },
          {
            "skill": "Debug",
            "language": "Python",
            "prompt": "Why does this display 2 rather than 6?",
            "code": "for _ in range(3):\n    total = 0\n    total += 2\nprint(total)",
            "options": [
              "range(3) repeats only once",
              "+= subtracts",
              "print is inside the loop",
              "total is reset during every iteration"
            ],
            "answer": 3,
            "why": "Initialize total once before the loop to retain previous additions."
          },
          {
            "skill": "Apply",
            "language": "Python",
            "prompt": "Which repeats an action exactly 5 times?",
            "code": "",
            "options": [
              "for _ in range(1, 5):",
              "for _ in range(5):",
              "if count == 5:",
              "while True:"
            ],
            "answer": 1,
            "why": "range(5) has five values. range(1, 5) has only four."
          },
          {
            "skill": "Trace",
            "language": "AP pseudocode",
            "prompt": "What is displayed?",
            "code": "total ← 4\nREPEAT 0 TIMES\n{\n  total ← total + 1\n}\nDISPLAY(total)",
            "options": [
              "0",
              "1",
              "5",
              "4"
            ],
            "answer": 3,
            "why": "A zero-count loop does not execute its body."
          }
        ]
      },
      {
        "number": 6,
        "title": "Condition-controlled loops",
        "goal": "Translate stop conditions and explain why a loop terminates.",
        "concepts": [
          {
            "title": "Repeat until finished",
            "text": "In AP pseudocode, REPEAT UNTIL(condition) checks the condition before each iteration and stops when it is true. The body can execute zero times."
          },
          {
            "title": "Continue while unfinished",
            "text": "Python while condition: continues while its condition is true. Translate AP REPEAT UNTIL(done) as while not done:. The stop condition and continuation condition are opposites."
          },
          {
            "title": "Make progress",
            "text": "Initialize values before the loop and update something that can move the condition toward stopping. A missing or incorrect update can create an infinite loop."
          }
        ],
        "mistake": "Do not copy an UNTIL condition unchanged into while. UNTIL total >= 6 becomes while total < 6, not while total >= 6.",
        "examples": [
          {
            "title": "Fill a basket",
            "problem": "Start with 0 apples and add 2 at a time until the basket has at least 6.",
            "pseudocode": "apples ← 0\nREPEAT UNTIL (apples ≥ 6)\n{\n  apples ← apples + 2\n}\nDISPLAY(apples)",
            "python": "apples = 0\nwhile apples < 6:\n    apples = apples + 2\nprint(apples)",
            "note": "The AP stop test is apples ≥ 6. The equivalent Python continuation test is apples < 6.",
            "trace": {
              "columns": [
                "apples before test",
                "AP stop?",
                "Python continue?",
                "Action"
              ],
              "steps": [
                {
                  "action": "First condition check",
                  "values": [
                    "0",
                    "false",
                    "True",
                    "add 2"
                  ],
                  "why": "The basket is not full, so both programs enter the body."
                },
                {
                  "action": "Second condition check",
                  "values": [
                    "2",
                    "false",
                    "True",
                    "add 2"
                  ],
                  "why": "2 is still below 6."
                },
                {
                  "action": "Third condition check",
                  "values": [
                    "4",
                    "false",
                    "True",
                    "add 2"
                  ],
                  "why": "One more iteration reaches 6."
                },
                {
                  "action": "Final condition check",
                  "values": [
                    "6",
                    "true",
                    "False",
                    "exit; print 6"
                  ],
                  "why": "The stop condition is true; the Python continuation condition is false."
                }
              ]
            },
            "prediction": "How many times does the body execute?",
            "predictionAnswer": "Three times, producing the final output 6.",
            "output": "6"
          }
        ],
        "questions": [
          {
            "skill": "Understand",
            "language": "AP pseudocode",
            "prompt": "When does REPEAT UNTIL(done) stop?",
            "code": "",
            "options": [
              "When done becomes false",
              "When done is true at a condition check",
              "Only after exactly one iteration",
              "After a fixed number of iterations"
            ],
            "answer": 1,
            "why": "UNTIL names the stop condition. It is checked before each iteration."
          },
          {
            "skill": "Trace",
            "language": "Python",
            "prompt": "What is displayed?",
            "code": "x = 1\nwhile x < 5:\n    x += 2\nprint(x)",
            "options": [
              "3",
              "4",
              "5",
              "7"
            ],
            "answer": 2,
            "why": "The body changes x from 1 to 3 to 5, then the test is false."
          },
          {
            "skill": "Trace",
            "language": "AP pseudocode",
            "prompt": "How many times does the body execute?",
            "code": "x ← 8\nREPEAT UNTIL (x ≥ 6)\n{\n  x ← x + 1\n}",
            "options": [
              "0",
              "1",
              "6",
              "8"
            ],
            "answer": 0,
            "why": "The stop condition is already true before the first iteration."
          },
          {
            "skill": "Debug",
            "language": "Python",
            "prompt": "What is missing if n starts at 0 and the loop should reach 3?",
            "code": "n = 0\nwhile n < 3:\n    print(n)",
            "options": [
              "An update such as n += 1 inside the loop",
              "Another print after the loop",
              "Quotes around n",
              "Replacing < with =="
            ],
            "answer": 0,
            "why": "Without changing n, n < 3 stays true indefinitely."
          },
          {
            "skill": "Apply",
            "language": "Python",
            "prompt": "Which translates AP REPEAT UNTIL(score >= 10)?",
            "code": "",
            "options": [
              "while score >= 10:",
              "if score >= 10:",
              "for score in range(10):",
              "while score < 10:"
            ],
            "answer": 3,
            "why": "Continue while the stop condition is false."
          },
          {
            "skill": "Trace",
            "language": "Python",
            "prompt": "What is displayed?",
            "code": "x = 0\nwhile x < 6:\n    x += 4\nprint(x)",
            "options": [
              "4",
              "6",
              "8",
              "An error"
            ],
            "answer": 2,
            "why": "A condition-controlled loop can overshoot: 0 → 4 → 8, then it stops."
          }
        ]
      }
    ]
  },
  {
    "id": "path-lists",
    "slug": "lists",
    "title": "Lists, operations & traversal",
    "order": 4,
    "label": "Units 7–9",
    "description": "Connect AP and Python indices, edit lists, and build counting and search algorithms.",
    "prerequisite": "Continue after Loops & repetition.",
    "units": [
      {
        "number": 7,
        "title": "Lists & indexing",
        "goal": "Read and update the same list positions in AP pseudocode and Python.",
        "concepts": [
          {
            "title": "A sequence of values",
            "text": "A list groups multiple values under one name. Ordered positions let an algorithm access each element. Values can repeat, so a value is not the same thing as a position."
          },
          {
            "title": "Different starting indices",
            "text": "AP list positions run from 1 through LENGTH(list). Python indices run from 0 through len(list) - 1. AP position k corresponds to Python index k - 1."
          },
          {
            "title": "Replace a single item",
            "text": "Assignment to a valid list position replaces its value without changing the length. Accessing an invalid position is an error; Python does not automatically expand the list."
          }
        ],
        "mistake": "AP list[1] is the first item. Python items[1] is the second item. Check the indexing convention before tracing a question.",
        "examples": [
          {
            "title": "Read and replace a fruit",
            "problem": "Read the second fruit, replace it with Mango, and display the first fruit.",
            "pseudocode": "fruits ← [\"Apple\", \"Pear\", \"Kiwi\"]\nDISPLAY(fruits[2])\nfruits[2] ← \"Mango\"\nDISPLAY(fruits[1])",
            "python": "fruits = [\"Apple\", \"Pear\", \"Kiwi\"]\nprint(fruits[1])\nfruits[1] = \"Mango\"\nprint(fruits[0])",
            "note": "Every Python index is one lower than the corresponding AP position. Replacement preserves the three-item length.",
            "trace": {
              "columns": [
                "AP positions 1–3 / Python indices 0–2",
                "Output"
              ],
              "steps": [
                {
                  "action": "Create the list",
                  "values": [
                    "Apple | Pear | Kiwi",
                    "—"
                  ],
                  "why": "Both languages store the same ordered values."
                },
                {
                  "action": "Read the second item",
                  "values": [
                    "Apple | Pear | Kiwi",
                    "Pear"
                  ],
                  "why": "AP [2] and Python [1] both read Pear."
                },
                {
                  "action": "Replace the second item",
                  "values": [
                    "Apple | Mango | Kiwi",
                    "Pear"
                  ],
                  "why": "Assignment changes the value, not the length."
                },
                {
                  "action": "Read the first item",
                  "values": [
                    "Apple | Mango | Kiwi",
                    "Pear, then Apple"
                  ],
                  "why": "AP [1] corresponds to Python [0]."
                }
              ]
            },
            "prediction": "What is displayed before and after replacement?",
            "predictionAnswer": "Pear, then Apple. The first item was never changed.",
            "output": "Pear\nApple"
          }
        ],
        "questions": [
          {
            "skill": "Understand",
            "language": "Concept",
            "prompt": "AP position 3 corresponds to which Python index?",
            "code": "",
            "options": [
              "3",
              "4",
              "2",
              "1"
            ],
            "answer": 2,
            "why": "Subtract 1 from a valid AP position to obtain the corresponding nonnegative Python index."
          },
          {
            "skill": "Trace",
            "language": "Python",
            "prompt": "What is displayed?",
            "code": "fruits = [\"Apple\", \"Pear\", \"Kiwi\"]\nprint(fruits[1])",
            "options": [
              "Apple",
              "Pear",
              "Kiwi",
              "An error"
            ],
            "answer": 1,
            "why": "Python starts at index 0, so index 1 is the second item."
          },
          {
            "skill": "Trace",
            "language": "AP pseudocode",
            "prompt": "What is displayed?",
            "code": "items ← [4, 8, 6]\nitems[1] ← 9\nDISPLAY(LENGTH(items))",
            "options": [
              "2",
              "4",
              "9",
              "3"
            ],
            "answer": 3,
            "why": "Replacing an item does not change the list length."
          },
          {
            "skill": "Debug",
            "language": "Python",
            "prompt": "A list has three items. Which nonnegative index is invalid?",
            "code": "",
            "options": [
              "0",
              "1",
              "2",
              "3"
            ],
            "answer": 3,
            "why": "Valid nonnegative indices are 0, 1 and 2."
          },
          {
            "skill": "Apply",
            "language": "Python",
            "prompt": "Which replaces the first item with \"Mango\"?",
            "code": "",
            "options": [
              "fruits[0] = \"Mango\"",
              "fruits[1] = \"Mango\"",
              "fruits.append(\"Mango\")",
              "fruits = \"Mango\""
            ],
            "answer": 0,
            "why": "Index 0 identifies the first item. append adds a new last item."
          },
          {
            "skill": "Understand",
            "language": "Concept",
            "prompt": "What does the length of a list count?",
            "code": "",
            "options": [
              "Distinct values only",
              "All elements, including repeated values",
              "Only numerical elements",
              "The highest value"
            ],
            "answer": 1,
            "why": "Each stored element contributes one to the length, even when values repeat."
          }
        ]
      },
      {
        "number": 8,
        "title": "List operations",
        "goal": "Insert, append and remove values while tracking shifting positions.",
        "concepts": [
          {
            "title": "Insert and append",
            "text": "AP INSERT(items, k, value) inserts before position k. Python items.insert(k - 1, value) matches a valid AP insertion position. AP APPEND and Python append add at the end."
          },
          {
            "title": "Remove by position",
            "text": "AP REMOVE(items, k) removes the item at position k. Python items.pop(k - 1) matches it. Python remove(value) searches for a value instead, so it is a different operation."
          },
          {
            "title": "Positions shift",
            "text": "Insertion increases length by one and shifts later items right. Removal decreases length by one and shifts later items left. Re-read positions after every change."
          }
        ],
        "mistake": "Use Python pop(index) for AP REMOVE by position. remove(value) does something different and may remove the wrong item.",
        "examples": [
          {
            "title": "Change a fruit order",
            "problem": "Insert Mango before Pear, remove the original last item, and append Orange.",
            "pseudocode": "fruits ← [\"Apple\", \"Pear\", \"Kiwi\"]\nINSERT(fruits, 2, \"Mango\")\nREMOVE(fruits, LENGTH(fruits))\nAPPEND(fruits, \"Orange\")\nDISPLAY(fruits[3])\nDISPLAY(LENGTH(fruits))",
            "python": "fruits = [\"Apple\", \"Pear\", \"Kiwi\"]\nfruits.insert(1, \"Mango\")\nfruits.pop(len(fruits) - 1)\nfruits.append(\"Orange\")\nprint(fruits[2])\nprint(len(fruits))",
            "note": "AP INSERT at 2 maps to Python insert at 1. For valid positions, AP REMOVE at k maps to Python pop(k - 1).",
            "trace": {
              "columns": [
                "List in order",
                "Length",
                "Output"
              ],
              "steps": [
                {
                  "action": "Start",
                  "values": [
                    "Apple | Pear | Kiwi",
                    "3",
                    "—"
                  ],
                  "why": "Both languages begin with three fruits."
                },
                {
                  "action": "Insert before the second item",
                  "values": [
                    "Apple | Mango | Pear | Kiwi",
                    "4",
                    "—"
                  ],
                  "why": "Pear and Kiwi move one position right."
                },
                {
                  "action": "Remove the current last item",
                  "values": [
                    "Apple | Mango | Pear",
                    "3",
                    "—"
                  ],
                  "why": "The current length is 4, so Kiwi is removed."
                },
                {
                  "action": "Append a new item",
                  "values": [
                    "Apple | Mango | Pear | Orange",
                    "4",
                    "—"
                  ],
                  "why": "Orange becomes the last item."
                },
                {
                  "action": "Read position 3 and length",
                  "values": [
                    "Apple | Mango | Pear | Orange",
                    "4",
                    "Pear, then 4"
                  ],
                  "why": "AP [3] and Python [2] refer to Pear."
                }
              ]
            },
            "prediction": "What are the third item and final length?",
            "predictionAnswer": "Pear and 4. Insert and append each add one; remove subtracts one.",
            "output": "Pear\n4"
          }
        ],
        "questions": [
          {
            "skill": "Understand",
            "language": "Python",
            "prompt": "Which adds one new item to the end?",
            "code": "",
            "options": [
              "items[0] = value",
              "items.pop(0)",
              "items.append(value)",
              "len(items)"
            ],
            "answer": 2,
            "why": "append adds at the end and increases length by one."
          },
          {
            "skill": "Trace",
            "language": "AP pseudocode",
            "prompt": "What is the final list?",
            "code": "items ← [10, 20, 30]\nINSERT(items, 2, 15)",
            "options": [
              "[10, 15, 20, 30]",
              "[10, 20, 15, 30]",
              "[10, 15, 30]",
              "[15, 10, 20, 30]"
            ],
            "answer": 0,
            "why": "INSERT places 15 before the current second item 20."
          },
          {
            "skill": "Trace",
            "language": "Python",
            "prompt": "What is displayed?",
            "code": "items = [10, 20, 30]\nitems.pop(1)\nprint(items[1])",
            "options": [
              "10",
              "20",
              "30",
              "An error"
            ],
            "answer": 2,
            "why": "Removing 20 shifts 30 to Python index 1."
          },
          {
            "skill": "Debug",
            "language": "Python",
            "prompt": "Which matches AP REMOVE(items, 2)?",
            "code": "",
            "options": [
              "items.remove(2)",
              "items.pop(1)",
              "items.pop(2)",
              "items[1] = 0"
            ],
            "answer": 1,
            "why": "AP position 2 corresponds to Python index 1. remove(2) searches for the value 2."
          },
          {
            "skill": "Apply",
            "language": "AP pseudocode",
            "prompt": "A nonempty list has n items. Which removes its last item?",
            "code": "",
            "options": [
              "REMOVE(items, 0)",
              "REMOVE(items, n + 1)",
              "APPEND(items, n)",
              "REMOVE(items, LENGTH(items))"
            ],
            "answer": 3,
            "why": "The last AP position equals the current length."
          },
          {
            "skill": "Trace",
            "language": "Python",
            "prompt": "What is the final length?",
            "code": "items = [1, 2]\nitems.insert(0, 9)\nitems.append(8)\nitems.pop(1)\nprint(len(items))",
            "options": [
              "2",
              "3",
              "4",
              "5"
            ],
            "answer": 1,
            "why": "Start at 2, add 1, add 1, remove 1: length 3."
          }
        ]
      },
      {
        "number": 9,
        "title": "List traversal & search",
        "goal": "Process list elements to count, total and search without missing positions.",
        "concepts": [
          {
            "title": "Visit each value",
            "text": "AP FOR EACH item IN items and Python for item in items: visit each element value in order. The loop variable holds a value, not an index."
          },
          {
            "title": "Accumulate and count",
            "text": "Initialize a sum or counter before traversal. Add every value to find a sum; add 1 only when a condition matches to count qualifying items. Average is sum / count, provided the count is positive."
          },
          {
            "title": "Search and stop safely",
            "text": "Linear search checks elements one at a time until a match is found or every item has been checked. Test first-item, last-item and absent cases; partial traversal can miss a valid match."
          }
        ],
        "mistake": "Do not confuse count += 1 with total += value. They measure different things. Avoid dividing by zero when there are no matching items.",
        "examples": [
          {
            "title": "Count large orders",
            "problem": "For quantities [2, 5, 3, 6], calculate the total and count quantities of at least 5.",
            "pseudocode": "orders ← [2, 5, 3, 6]\ntotal ← 0\nlarge ← 0\nFOR EACH quantity IN orders\n{\n  total ← total + quantity\n  IF (quantity ≥ 5)\n  {\n    large ← large + 1\n  }\n}\nDISPLAY(total)\nDISPLAY(large)",
            "python": "orders = [2, 5, 3, 6]\ntotal = 0\nlarge = 0\nfor quantity in orders:\n    total += quantity\n    if quantity >= 5:\n        large += 1\nprint(total)\nprint(large)",
            "note": "Each loop variable is the element value. No index conversion is needed for this FOR EACH translation.",
            "trace": {
              "columns": [
                "quantity",
                "total",
                "large",
                "Output"
              ],
              "steps": [
                {
                  "action": "Initialize",
                  "values": [
                    "—",
                    "0",
                    "0",
                    "—"
                  ],
                  "why": "Counters are outside the loop."
                },
                {
                  "action": "Visit 2",
                  "values": [
                    "2",
                    "2",
                    "0",
                    "—"
                  ],
                  "why": "2 contributes to the sum but is below 5."
                },
                {
                  "action": "Visit 5",
                  "values": [
                    "5",
                    "7",
                    "1",
                    "—"
                  ],
                  "why": "5 is included by >= 5."
                },
                {
                  "action": "Visit 3",
                  "values": [
                    "3",
                    "10",
                    "1",
                    "—"
                  ],
                  "why": "Only the total increases."
                },
                {
                  "action": "Visit 6",
                  "values": [
                    "6",
                    "16",
                    "2",
                    "—"
                  ],
                  "why": "6 also qualifies as large."
                },
                {
                  "action": "Display after traversal",
                  "values": [
                    "—",
                    "16",
                    "2",
                    "16, then 2"
                  ],
                  "why": "All four values were visited exactly once."
                }
              ]
            },
            "prediction": "What are the total and large-order count?",
            "predictionAnswer": "The sum is 16; two quantities are at least 5.",
            "output": "16\n2"
          }
        ],
        "questions": [
          {
            "skill": "Understand",
            "language": "Concept",
            "prompt": "What does the loop variable hold in FOR EACH item IN items?",
            "code": "",
            "options": [
              "Always an index",
              "The current element value",
              "The entire list length",
              "Only the first element"
            ],
            "answer": 1,
            "why": "FOR EACH provides each element value in order."
          },
          {
            "skill": "Trace",
            "language": "Python",
            "prompt": "What is displayed?",
            "code": "total = 0\nfor value in [2, 4, 3]:\n    total += value\nprint(total)",
            "options": [
              "3",
              "6",
              "9",
              "24"
            ],
            "answer": 2,
            "why": "The running totals are 2, 6 and 9."
          },
          {
            "skill": "Trace",
            "language": "AP pseudocode",
            "prompt": "What is displayed?",
            "code": "count ← 0\nFOR EACH n IN [5, 3, 5, 7]\n{\n  IF (n ≥ 5)\n  {\n    count ← count + 1\n  }\n}\nDISPLAY(count)",
            "options": [
              "2",
              "3",
              "4",
              "17"
            ],
            "answer": 1,
            "why": "Both 5s and 7 qualify, giving three elements."
          },
          {
            "skill": "Debug",
            "language": "Concept",
            "prompt": "A linear search skips the final item. Which test case is most useful?",
            "code": "",
            "options": [
              "A match only at the first item",
              "A match in every item",
              "A match only at the last item",
              "An empty list only"
            ],
            "answer": 2,
            "why": "A last-item match exposes an upper-bound error directly."
          },
          {
            "skill": "Apply",
            "language": "Concept",
            "prompt": "How should an algorithm average only positive values?",
            "code": "",
            "options": [
              "Divide their sum by the full list length",
              "Count positives and divide their sum by that count when it is nonzero",
              "Divide by the first element",
              "Divide by zero if no positives exist"
            ],
            "answer": 1,
            "why": "The denominator must count only the values included in the sum."
          },
          {
            "skill": "Trace",
            "language": "Concept",
            "prompt": "A search stops at its first match. In [\"Pear\", \"Apple\", \"Pear\"], how many comparisons find Pear?",
            "code": "",
            "options": [
              "0",
              "2",
              "3",
              "1"
            ],
            "answer": 3,
            "why": "The first element matches, so later items are not checked."
          }
        ]
      }
    ]
  },
  {
    "id": "path-functions",
    "slug": "functions",
    "title": "Procedures & functions",
    "order": 5,
    "label": "Unit 10",
    "description": "Pass arguments, return results, and reuse a calculation through a clear interface.",
    "prerequisite": "Continue after Lists, operations & traversal.",
    "units": [
      {
        "number": 10,
        "title": "Procedures & functions",
        "goal": "Use parameters and return values to build reusable parts.",
        "concepts": [
          {
            "title": "Define once, call with inputs",
            "text": "A procedure or function groups a named sequence of steps. A parameter is a name in the definition; an argument is the value supplied by a call. Defining a function does not run its body."
          },
          {
            "title": "Return versus display",
            "text": "RETURN sends a value back to the caller. DISPLAY or print shows output. A function can return a result without printing anything; the caller decides how to use it."
          },
          {
            "title": "Local values and abstraction",
            "text": "Parameters and local variables belong to a call. Use a function’s interface—name, inputs and result—to reason about a larger algorithm without repeating every detail."
          }
        ],
        "mistake": "Printing a result is not the same as returning it. A Python function with no explicit return returns None.",
        "examples": [
          {
            "title": "Calculate a purchase total",
            "problem": "Define a function for price × quantity, then call it with price 3 and quantity 4.",
            "pseudocode": "PROCEDURE purchaseTotal(price, quantity)\n{\n  RETURN(price * quantity)\n}\ncost ← purchaseTotal(3, 4)\nDISPLAY(cost)",
            "python": "def purchase_total(price, quantity):\n    return price * quantity\n\ncost = purchase_total(3, 4)\nprint(cost)",
            "note": "PROCEDURE and def define a reusable calculation. RETURN and return pass the product to the caller.",
            "trace": {
              "columns": [
                "price",
                "quantity",
                "Returned value",
                "cost",
                "Output"
              ],
              "steps": [
                {
                  "action": "Define the function",
                  "values": [
                    "—",
                    "—",
                    "—",
                    "—",
                    "—"
                  ],
                  "why": "The body is stored, not executed yet."
                },
                {
                  "action": "Call with arguments 3 and 4",
                  "values": [
                    "3",
                    "4",
                    "—",
                    "—",
                    "—"
                  ],
                  "why": "Arguments bind to the parameters in order."
                },
                {
                  "action": "Evaluate and return",
                  "values": [
                    "3",
                    "4",
                    "12",
                    "—",
                    "—"
                  ],
                  "why": "3 × 4 is returned without printing."
                },
                {
                  "action": "Store the returned value",
                  "values": [
                    "—",
                    "—",
                    "12",
                    "12",
                    "—"
                  ],
                  "why": "The caller assigns the result to cost."
                },
                {
                  "action": "Display in the caller",
                  "values": [
                    "—",
                    "—",
                    "12",
                    "12",
                    "12"
                  ],
                  "why": "Printing happens outside the function."
                }
              ]
            },
            "prediction": "Does defining the function print anything?",
            "predictionAnswer": "No. The one output, 12, is produced by print(cost) after the call.",
            "output": "12"
          }
        ],
        "questions": [
          {
            "skill": "Understand",
            "language": "Concept",
            "prompt": "What is a parameter?",
            "code": "",
            "options": [
              "A value displayed on screen",
              "A name in a function definition that receives an argument",
              "The name of every global variable",
              "A required random number"
            ],
            "answer": 1,
            "why": "Parameters let the same body work with different input arguments."
          },
          {
            "skill": "Trace",
            "language": "Python",
            "prompt": "What is displayed?",
            "code": "def double(n):\n    return n * 2\n\nprint(double(3) + double(4))",
            "options": [
              "7",
              "12",
              "14",
              "34"
            ],
            "answer": 2,
            "why": "The calls return 6 and 8, then the caller adds them."
          },
          {
            "skill": "Trace",
            "language": "AP pseudocode",
            "prompt": "What is displayed?",
            "code": "PROCEDURE addOne(n)\n{\n  RETURN(n + 1)\n}\nx ← 4\ny ← addOne(x)\nDISPLAY(x)\nDISPLAY(y)",
            "options": [
              "5, then 5",
              "4, then 5",
              "4, then 4",
              "Nothing"
            ],
            "answer": 1,
            "why": "The numerical argument is read as n. The returned 5 is stored in y; x stays 4."
          },
          {
            "skill": "Debug",
            "language": "Python",
            "prompt": "Why is result None?",
            "code": "def total(a, b):\n    print(a + b)\n\nresult = total(2, 3)",
            "options": [
              "The function must be named result",
              "Arguments cannot be numbers",
              "print must always follow return",
              "The function prints but has no explicit return"
            ],
            "answer": 3,
            "why": "Use return a + b when the caller needs a numerical value. This code prints 5 but returns None."
          },
          {
            "skill": "Apply",
            "language": "Concept",
            "prompt": "Why use a function for a repeated calculation?",
            "code": "",
            "options": [
              "It removes the need for inputs",
              "It guarantees correctness without testing",
              "It centralizes the calculation so calls can reuse it",
              "It makes every algorithm constant time"
            ],
            "answer": 2,
            "why": "Reuse reduces duplicated logic, but functions still need suitable tests."
          },
          {
            "skill": "Trace",
            "language": "Python",
            "prompt": "What is displayed?",
            "code": "def greet():\n    print(\"Hello\")\n\nprint(\"Ready\")",
            "options": [
              "Ready only",
              "Hello only",
              "Hello, then Ready",
              "Ready, then Hello"
            ],
            "answer": 0,
            "why": "The function is defined but never called."
          }
        ]
      }
    ]
  },
  {
    "id": "path-random",
    "slug": "random",
    "title": "Randomness & simulation",
    "order": 6,
    "label": "Unit 11",
    "description": "Explore random ranges, repeated trials, and the difference between possible and guaranteed outcomes.",
    "prerequisite": "Continue after Procedures & functions.",
    "units": [
      {
        "number": 11,
        "title": "Randomness & simulation",
        "goal": "Distinguish possible results from guarantees and count repeated trials.",
        "concepts": [
          {
            "title": "A range of possible outcomes",
            "text": "AP RANDOM(a, b) and Python random.randint(a, b) return an integer from a through b, including both endpoints. Import random in Python before using it."
          },
          {
            "title": "Fair does not mean evenly spaced",
            "text": "Each integer is equally likely on an ideal fair draw. Independent repeated draws can repeat. A short sample is not guaranteed to contain every value or match theoretical probabilities exactly."
          },
          {
            "title": "Model repeated trials",
            "text": "A simulation represents a process using assumptions and repeated trials. Reset counters before a run, generate a fresh draw inside the loop, and compare observed frequency with the model’s probability."
          }
        ],
        "mistake": "Drawing once before a loop repeats the same stored value. Draw inside the loop when each trial should be new. A simulation estimate does not prove a real-world outcome.",
        "examples": [
          {
            "title": "Count high die rolls",
            "problem": "Roll a fair six-sided die 5 times and count rolls of 5 or 6. Trace the illustrative sample 2, 5, 6, 1, 4.",
            "pseudocode": "high ← 0\nREPEAT 5 TIMES\n{\n  die ← RANDOM(1, 6)\n  IF (die ≥ 5)\n  {\n    high ← high + 1\n  }\n}\nDISPLAY(high)",
            "python": "import random\n\nhigh = 0\nfor _ in range(5):\n    die = random.randint(1, 6)\n    if die >= 5:\n        high += 1\nprint(high)",
            "note": "The trace uses the chosen sample 2, 5, 6, 1, 4 to make the reasoning visible. Running Python normally produces fresh random draws and may give a different count.",
            "trace": {
              "columns": [
                "Trial",
                "Sample die",
                "die ≥ 5",
                "high"
              ],
              "steps": [
                {
                  "action": "Initialize",
                  "values": [
                    "0",
                    "—",
                    "—",
                    "0"
                  ],
                  "why": "No draws have occurred."
                },
                {
                  "action": "Use sample draw 2",
                  "values": [
                    "1",
                    "2",
                    "false",
                    "0"
                  ],
                  "why": "2 is below 5."
                },
                {
                  "action": "Use sample draw 5",
                  "values": [
                    "2",
                    "5",
                    "true",
                    "1"
                  ],
                  "why": "5 qualifies."
                },
                {
                  "action": "Use sample draw 6",
                  "values": [
                    "3",
                    "6",
                    "true",
                    "2"
                  ],
                  "why": "6 qualifies."
                },
                {
                  "action": "Use sample draw 1",
                  "values": [
                    "4",
                    "1",
                    "false",
                    "2"
                  ],
                  "why": "The count is unchanged."
                },
                {
                  "action": "Use sample draw 4",
                  "values": [
                    "5",
                    "4",
                    "false",
                    "2"
                  ],
                  "why": "For this sample only, display 2."
                }
              ]
            },
            "prediction": "For these five sample draws, what count is displayed?",
            "predictionAnswer": "2. A different run can produce any count from 0 through 5.",
            "output": "2",
            "draws": [
              2,
              5,
              6,
              1,
              4
            ]
          }
        ],
        "questions": [
          {
            "skill": "Understand",
            "language": "Python",
            "prompt": "Which can random.randint(2, 5) return?",
            "code": "",
            "options": [
              "Only 2, 3 and 4",
              "Only 3 and 4",
              "Any of 2, 3, 4 and 5",
              "Any integer from 0 through 5"
            ],
            "answer": 2,
            "why": "Both endpoints are included."
          },
          {
            "skill": "Trace",
            "language": "AP pseudocode",
            "prompt": "What are all possible displayed values?",
            "code": "bonus ← RANDOM(1, 3)\nDISPLAY(10 + bonus)",
            "options": [
              "10, 11, 12",
              "11, 12, 13",
              "Only 13",
              "Any number from 1 to 13"
            ],
            "answer": 1,
            "why": "Add 10 to each possible bonus: 1, 2 and 3."
          },
          {
            "skill": "Understand",
            "language": "Concept",
            "prompt": "What is true of six independent fair die rolls?",
            "code": "",
            "options": [
              "Every face must appear exactly once",
              "No value can repeat",
              "The total must equal 21",
              "Values may repeat and some faces may not appear"
            ],
            "answer": 3,
            "why": "Fairness describes probabilities per draw, not a guaranteed pattern in six draws."
          },
          {
            "skill": "Debug",
            "language": "Python",
            "prompt": "What change makes each loop iteration draw again?",
            "code": "die = random.randint(1, 6)\nfor _ in range(5):\n    print(die)",
            "options": [
              "Move the randint assignment inside the loop",
              "Move print before the assignment",
              "Remove the loop",
              "Change print(die) to print(\"die\")"
            ],
            "answer": 0,
            "why": "The current code draws once and prints that stored value five times."
          },
          {
            "skill": "Apply",
            "language": "Concept",
            "prompt": "For a fair six-sided die, what is the probability of a roll of at least 5?",
            "code": "",
            "options": [
              "1/6",
              "1/2",
              "1/3",
              "5/6"
            ],
            "answer": 2,
            "why": "The favorable outcomes are 5 and 6: 2 of 6 equally likely outcomes."
          },
          {
            "skill": "Trace",
            "language": "Concept",
            "prompt": "A simulation observes 30 successes in 100 trials. What is its observed success frequency?",
            "code": "",
            "options": [
              "3%",
              "30%",
              "70%",
              "Exactly the true probability in every future run"
            ],
            "answer": 1,
            "why": "30 / 100 = 0.30 = 30%. It is an observation, not a guarantee about future runs."
          }
        ]
      }
    ]
  },
  {
    "id": "path-algorithms",
    "slug": "algorithms",
    "title": "Building algorithms",
    "order": 7,
    "label": "Unit 12",
    "description": "Combine programming structures, state assumptions, and test a complete algorithm.",
    "prerequisite": "Continue after Randomness & simulation.",
    "units": [
      {
        "number": 12,
        "title": "Building & testing algorithms",
        "goal": "Combine sequence, selection, iteration and functions, then test the result.",
        "concepts": [
          {
            "title": "Start with a specification",
            "text": "State the input, required output and assumptions before writing steps. For example: given a nonempty list of numbers, return its largest value, including when all values are negative."
          },
          {
            "title": "Combine familiar structures",
            "text": "Sequence orders the steps, selection chooses an update, and iteration visits values. A function packages the solution so a caller can reuse it."
          },
          {
            "title": "Reason, test and compare",
            "text": "Trace typical and boundary cases. For maximum, test one item, all-negative numbers, repeats and a maximum at the end. Linear traversal visits n items; avoid repeating the same full scan unnecessarily."
          }
        ],
        "mistake": "Initializing a maximum to 0 fails on an all-negative list. Use the first actual element, and explicitly handle or exclude empty input.",
        "examples": [
          {
            "title": "Find the largest value",
            "problem": "Write a reusable algorithm that finds the maximum of a nonempty list. Trace [-4, -2, -9].",
            "pseudocode": "PROCEDURE maximum(values)\n{\n  best ← values[1]\n  FOR EACH value IN values\n  {\n    IF (value > best)\n    {\n      best ← value\n    }\n  }\n  RETURN(best)\n}\nDISPLAY(maximum([-4, -2, -9]))",
            "python": "def maximum(values):\n    best = values[0]\n    for value in values:\n        if value > best:\n            best = value\n    return best\n\nprint(maximum([-4, -2, -9]))",
            "note": "Both versions assume a nonempty list. AP [1] and Python [0] initialize from the same first value. Comparing that first value again is harmless.",
            "trace": {
              "columns": [
                "Current value",
                "value > best?",
                "best",
                "Output"
              ],
              "steps": [
                {
                  "action": "Initialize from the first element",
                  "values": [
                    "—",
                    "—",
                    "-4",
                    "—"
                  ],
                  "why": "Using an actual value handles all-negative inputs."
                },
                {
                  "action": "Visit -4",
                  "values": [
                    "-4",
                    "false",
                    "-4",
                    "—"
                  ],
                  "why": "An equal value does not need to replace best."
                },
                {
                  "action": "Visit -2",
                  "values": [
                    "-2",
                    "true",
                    "-2",
                    "—"
                  ],
                  "why": "-2 is larger than -4, so update best."
                },
                {
                  "action": "Visit -9",
                  "values": [
                    "-9",
                    "false",
                    "-2",
                    "—"
                  ],
                  "why": "Keep the larger value already found."
                },
                {
                  "action": "Return and display",
                  "values": [
                    "—",
                    "—",
                    "-2",
                    "-2"
                  ],
                  "why": "The maximum among all visited values is returned."
                }
              ]
            },
            "prediction": "What is the largest value?",
            "predictionAnswer": "-2. Zero is not an input value and is not the correct answer.",
            "output": "-2"
          }
        ],
        "questions": [
          {
            "skill": "Understand",
            "language": "Concept",
            "prompt": "What should be decided first when designing an algorithm?",
            "code": "",
            "options": [
              "The font used for code",
              "The input, output and assumptions",
              "The number of comment lines",
              "A random test result"
            ],
            "answer": 1,
            "why": "A specification defines the problem and the conditions under which a solution must work."
          },
          {
            "skill": "Trace",
            "language": "Python",
            "prompt": "What does the maximum algorithm return for these values?",
            "code": "values = [-7, -3, -8]\nbest = values[0]\nfor value in values:\n    if value > best:\n        best = value\nprint(best)",
            "options": [
              "0",
              "-8",
              "-3",
              "-7"
            ],
            "answer": 2,
            "why": "best changes from -7 to -3 and then remains -3."
          },
          {
            "skill": "Debug",
            "language": "Concept",
            "prompt": "A maximum algorithm begins best = 0. Which test exposes its error?",
            "code": "",
            "options": [
              "[2, 4, 6]",
              "[0, 1]",
              "[8]",
              "[-5, -2, -9]"
            ],
            "answer": 3,
            "why": "It would return 0 even though every input is negative. Initialize from an actual element."
          },
          {
            "skill": "Apply",
            "language": "Concept",
            "prompt": "Which set best checks a linear search implementation?",
            "code": "",
            "options": [
              "Only a first-item match",
              "Only a missing target in a long list",
              "First-item match, last-item match, missing target and empty input",
              "Only a middle-item match"
            ],
            "answer": 2,
            "why": "The set covers early success, final-position handling, failure and the zero-element boundary."
          },
          {
            "skill": "Understand",
            "language": "Concept",
            "prompt": "A single FOR EACH traversal over n items visits how many items?",
            "code": "",
            "options": [
              "n",
              "Always 1",
              "n × n",
              "Always 0"
            ],
            "answer": 0,
            "why": "One complete traversal visits each item once; work grows linearly with n."
          },
          {
            "skill": "Apply",
            "language": "Concept",
            "prompt": "The maximum function assumes a nonempty list. What should a caller do with empty input?",
            "code": "",
            "options": [
              "Assume the first element is 0",
              "Treat empty and [0] as identical",
              "Read position 1 anyway",
              "Reject it or define a separate empty-input behavior"
            ],
            "answer": 3,
            "why": "An empty list has no first element and no maximum under this specification."
          }
        ]
      }
    ]
  }
];
