const units = [
  {
    "title": "Variables & assignments",
    "en": "Variables & assignments",
    "ced": "3.1 · AAP-1.A / AAP-1.B",
    "concept": "A variable is a named abstraction that holds a value. Assignment evaluates the right side first and stores the result in the variable on the left, replacing its previous value.",
    "tip": "b ← a copies the current value of a. Changing a later does not automatically change b.",
    "nodes": [
      "a = 1",
      "b ← a",
      "a ← 2",
      "b = 1"
    ],
    "caption": "Copy a value, rather than create a permanent connection.",
    "qs": [
      [
        "What does DISPLAY(b) show after execution?",
        "a ← 1\nb ← a\na ← 2\nDISPLAY(b)",
        [
          "1",
          "2",
          "3",
          "An error occurs"
        ],
        0,
        "At b ← a, a contains 1, so b receives 1. Later changing a to 2 leaves b at 1."
      ],
      [
        "What is the final value of x?",
        "x ← 4\nx ← x + 3\nx ← x * 2",
        [
          "7",
          "10",
          "14",
          "4"
        ],
        2,
        "Trace the assignments: 4 → 7 → 14. Evaluate the right side before updating x."
      ],
      [
        "Which of the following are benefits of using well-named variables in a computer program?",
        "I. They help readers understand what values represent.\nII. They make code easier to maintain.\nIII. They guarantee faster program execution.",
        [
          "I only",
          "III only",
          "I and II only",
          "I, II, and III"
        ],
        2,
        "Meaningful names such as totalScore help explain purpose and support maintenance. A name alone does not guarantee faster execution."
      ],
      [
        "Which variable name best represents the number of students in a class?",
        "",
        [
          "x",
          "studentCount",
          "value2",
          "temp"
        ],
        1,
        "studentCount describes what the value represents, rather than using an arbitrary label."
      ],
      [
        "Which statement best describes a variable?",
        "",
        [
          "A named abstraction that holds a value",
          "A value that can never change",
          "An instruction that always displays output",
          "A structure that only stores numbers"
        ],
        0,
        "A variable is a named abstraction holding a value. It can be updated and may hold numbers, Booleans, strings or lists."
      ]
    ]
  },
  {
    "title": "Lists & data abstraction",
    "en": "Lists & data abstraction",
    "ced": "3.2 / 3.10 · AAP-1.C / AAP-2.N",
    "concept": "A list is an ordered collection of elements. One name can represent related data, reducing separate variables and repeated code. AP CSP list indices start at 1.",
    "tip": "APPEND adds at the end. INSERT adds at a position. REMOVE deletes an indexed item; later items shift left.",
    "nodes": [
      "1: 20",
      "2: 40",
      "3: 60"
    ],
    "caption": "scores ← [20, 40, 60] · scores[2] = 40",
    "qs": [
      [
        "What does this code display?",
        "scores ← [20, 40, 60]\nREMOVE(scores, 1)\nDISPLAY(scores[2])",
        [
          "20",
          "40",
          "60",
          "An error occurs"
        ],
        2,
        "Removing the first item leaves [40, 60]. The second item is now 60."
      ],
      [
        "Why does storing class scores in a list help manage complexity?",
        "",
        [
          "Lists automatically make every algorithm faster",
          "The same traversal code can process different numbers of scores",
          "Lists need no storage",
          "Lists can only hold three values"
        ],
        1,
        "One collection name and traversal code can handle a changing number of scores without separate variables and repeated instructions."
      ],
      [
        "Which of the following are benefits of data abstraction using a list?",
        "I. Related values can be managed under one name.\nII. One algorithm can process a changing number of items.\nIII. Every item must have its own separately named variable.",
        [
          "I only",
          "II and III only",
          "I, II, and III",
          "I and II only"
        ],
        3,
        "A list groups related data and supports one traversal algorithm for different collection sizes."
      ],
      [
        "A program stores 100 daily temperatures. Which design best supports adding more days?",
        "",
        [
          "Use 100 separate variables and add more statements for each day",
          "Store the temperatures in a list and traverse it",
          "Use one variable that overwrites every previous temperature",
          "Put each temperature in a different procedure name"
        ],
        1,
        "The same list-processing code can support more days without duplicating statements for each day."
      ]
    ]
  },
  {
    "title": "Mathematical expressions",
    "en": "Mathematical expressions",
    "ced": "3.3 · AAP-2.A / AAP-2.C",
    "concept": "An algorithm is a finite set of steps. Instructions run in sequence. In arithmetic expressions, evaluate parentheses, then multiplication, division and MOD, then addition and subtraction.",
    "tip": "In AP pseudocode, / is division. 17 MOD 5 = 2 because 17 = 5 × 3 + 2.",
    "nodes": [
      "17",
      "÷ 5",
      "3 remainder 2",
      "MOD = 2"
    ],
    "caption": "MOD returns a remainder, useful for divisibility and even/odd tests.",
    "qs": [
      [
        "What is the value of this expression?",
        "2 + 3 * 4",
        [
          "20",
          "14",
          "24",
          "9"
        ],
        1,
        "Multiply first: 3 × 4 = 12, then 2 + 12 = 14."
      ],
      [
        "Which condition tests whether n is even?",
        "",
        [
          "n / 2 = 0",
          "n MOD 2 = 1",
          "n MOD 2 = 0",
          "n * 2 = 0"
        ],
        2,
        "An even integer has remainder 0 when divided by 2, including zero and negative even integers."
      ],
      [
        "Which statement best describes an algorithm?",
        "",
        [
          "Any instruction that uses a computer",
          "A programming language",
          "A finite set of instructions for accomplishing a task",
          "A process that must contain a loop"
        ],
        2,
        "An algorithm is a finite set of instructions for a task. It may use natural language, flowcharts or pseudocode and need not contain a loop."
      ]
    ]
  },
  {
    "title": "Strings",
    "en": "Strings",
    "ced": "3.4 · AAP-2.D",
    "concept": "A string is an ordered sequence of characters, such as \"Hello\". Operations may join text or extract characters. The question defines the operation names and syntax.",
    "tip": "The number 12 supports arithmetic. The string \"12\" is text. Concatenation is not numerical addition.",
    "nodes": [
      "\"AP\"",
      "+ concatenate",
      "\" CSP\"",
      "\"AP CSP\""
    ],
    "caption": "Concatenation preserves character order and spaces.",
    "qs": [
      [
        "CONCAT(a, b) joins two strings. What is the result?",
        "CONCAT(\"CS\", \"P\")",
        [
          "\"CS P\"",
          "\"CSP\"",
          "\"P CS\"",
          "An error occurs"
        ],
        1,
        "Concatenation joins the second string immediately after the first. No space was present, so the result is \"CSP\"."
      ],
      [
        "LEN(s) counts characters, including spaces. What is the result?",
        "LEN(\"AP CSP\")",
        [
          "5",
          "7",
          "6",
          "4"
        ],
        2,
        "A, P, space, C, S, P: six characters. LEN is defined by this question."
      ],
      [
        "Which situation is best represented using a string?",
        "",
        [
          "The number of attempts remaining",
          "Whether a player has won",
          "The average of exam scores",
          "A postal code whose leading zero must be preserved"
        ],
        3,
        "A postal code is identifying text. A string preserves a leading zero without treating it as a number for arithmetic."
      ]
    ]
  },
  {
    "title": "Boolean expressions",
    "en": "Boolean expressions",
    "ced": "3.5 · AAP-2.E / AAP-2.F",
    "concept": "A Boolean expression produces true or false. AND requires both operands to be true; OR requires at least one; NOT reverses the Boolean value. Comparisons also produce Boolean values.",
    "tip": "Check boundaries: x > 5 excludes 5, while x ≥ 5 includes it.",
    "nodes": [
      "true",
      "AND",
      "false",
      "false"
    ],
    "caption": "AND is true only when both conditions are true.",
    "qs": [
      [
        "When age = 16, what is the value of this expression?",
        "(age ≥ 13) AND (age < 18)",
        [
          "true",
          "false",
          "16",
          "Cannot be determined"
        ],
        0,
        "Both 16 ≥ 13 and 16 < 18 are true, so their AND is true."
      ],
      [
        "Which expression is equivalent to NOT (x > 10)?",
        "",
        [
          "x < 10",
          "x = 10",
          "x ≥ 10",
          "x ≤ 10"
        ],
        3,
        "Not greater than 10 means less than or equal to 10. Include the boundary x = 10."
      ],
      [
        "A student qualifies if they have a ticket OR are on the guest list. Which statement is true?",
        "",
        [
          "They must satisfy both conditions",
          "Either condition is enough, including when both are true",
          "Exactly one condition must be true",
          "Neither condition may be true"
        ],
        1,
        "OR requires at least one true operand and is also true when both are true."
      ]
    ]
  },
  {
    "title": "Conditionals",
    "en": "Conditionals",
    "ced": "3.6 / 3.7 · AAP-2.G–I",
    "concept": "A conditional chooses instructions based on a Boolean condition. IF / ELSE selects one branch. Nested conditions place a further decision inside a branch.",
    "tip": "Two independent IF statements are both checked. IF / ELSE chooses one branch.",
    "nodes": [
      "score ≥ 60?",
      "true → Pass",
      "false → Retry"
    ],
    "caption": "Evaluate the condition, then follow the selected branch.",
    "qs": [
      [
        "When score = 60, what does the program display?",
        "IF (score ≥ 60)\n{ DISPLAY(\"Pass\") }\nELSE\n{ DISPLAY(\"Retry\") }",
        [
          "Pass",
          "Retry",
          "Pass Retry",
          "Nothing"
        ],
        0,
        "60 satisfies score ≥ 60. The IF branch displays Pass and the ELSE branch is skipped."
      ],
      [
        "When x = 8, what does the program display, in order?",
        "IF (x > 5) { DISPLAY(\"A\") }\nIF (x > 7) { DISPLAY(\"B\") }",
        [
          "A",
          "B",
          "A B",
          "Nothing"
        ],
        2,
        "These are independent IF statements. Both conditions are true, so the program displays A and then B."
      ],
      [
        "What is the purpose of selection in an algorithm?",
        "",
        [
          "To choose which instructions execute based on a condition",
          "To repeat every instruction a fixed number of times",
          "To store an ordered collection of values",
          "To give a reusable group of instructions a name"
        ],
        0,
        "Selection, such as IF / ELSE, chooses an execution path based on a condition. Iteration repeats instructions."
      ]
    ]
  },
  {
    "title": "REPEAT n TIMES",
    "en": "REPEAT n TIMES",
    "ced": "3.8 · AAP-2.J / AAP-2.K",
    "concept": "REPEAT n TIMES executes its body a specified number of times. Use it when the repetition count is known. Each iteration executes the body instructions in order.",
    "tip": "Check the count, then trace each update. REPEAT 0 TIMES executes the body zero times.",
    "nodes": [
      "x = 0",
      "Iteration 1: 2",
      "Iteration 2: 4",
      "Iteration 3: 6"
    ],
    "caption": "REPEAT 3 TIMES { x ← x + 2 } → x = 6",
    "qs": [
      [
        "What is the value of x after the loop?",
        "x ← 0\nREPEAT 3 TIMES\n{ x ← x + 2 }",
        [
          "2",
          "3",
          "6",
          "8"
        ],
        2,
        "The body runs three times, adding 2 each time: 0 → 2 → 4 → 6."
      ],
      [
        "Which task is best suited to REPEAT n TIMES?",
        "",
        [
          "Keep asking until a valid password is entered",
          "Roll a die exactly 10 times",
          "Process each item of a list of unknown length",
          "Wait until a sensor detects light"
        ],
        1,
        "Exactly ten die rolls have a known count. Waiting for a condition suits REPEAT UNTIL; processing a list suits FOR EACH."
      ],
      [
        "What is a benefit of using iteration instead of copying the same instructions many times?",
        "",
        [
          "It guarantees there are no bugs",
          "It makes every algorithm faster",
          "It eliminates the need for a stopping rule",
          "It reduces duplicated code and makes repeated steps easier to update"
        ],
        3,
        "Iteration expresses repeated work with one copy of the instructions. Logic and stopping rules still need checking."
      ],
      [
        "What is the final value of count?",
        "count ← 7\nREPEAT 0 TIMES\n{ count ← count + 1 }",
        [
          "0",
          "7",
          "8",
          "An infinite loop"
        ],
        1,
        "The count is zero, so the body does not execute and count remains 7."
      ]
    ]
  },
  {
    "title": "REPEAT UNTIL",
    "en": "REPEAT UNTIL",
    "ced": "3.8 · AAP-2.K.3–5",
    "concept": "REPEAT UNTIL(condition) checks the condition before each iteration. It executes the body while the condition is false and stops when it becomes true. The repetition count need not be known in advance.",
    "tip": "In AP CSP, an initially true stopping condition means zero iterations. A condition that never becomes true can cause an infinite loop.",
    "nodes": [
      "x = 1",
      "x ≥ 3? false",
      "x + 1",
      "true → stop"
    ],
    "caption": "Check first, then decide whether to execute another iteration.",
    "qs": [
      [
        "How many times does the loop body execute?",
        "x ← 5\nREPEAT UNTIL (x ≥ 5)\n{ x ← x + 1 }",
        [
          "0 times",
          "1 time",
          "5 times",
          "Infinitely many times"
        ],
        0,
        "The stopping condition is checked first. x = 5 already satisfies x ≥ 5, so the body executes zero times."
      ],
      [
        "What is the value of x after the loop?",
        "x ← 1\nREPEAT UNTIL (x ≥ 4)\n{ x ← x + 1 }",
        [
          "3",
          "4",
          "5",
          "An infinite loop"
        ],
        1,
        "The body executes for x = 1, 2 and 3. After x becomes 4, the condition is true and iteration stops."
      ],
      [
        "Which situation can cause an infinite REPEAT UNTIL loop?",
        "",
        [
          "The stopping condition is initially true",
          "The body runs once",
          "The stopping condition can never become true",
          "The program uses a variable"
        ],
        2,
        "If the condition can never become true, the loop cannot finish normally. For example, repeatedly decreasing x from 1 while waiting for x > 5 never succeeds."
      ],
      [
        "Which loop best expresses “keep asking for input until it is valid”?",
        "",
        [
          "REPEAT UNTIL (validInput)",
          "REPEAT 1 TIMES",
          "FOR EACH item IN answers",
          "IF (validInput)"
        ],
        0,
        "The required repetition count is unknown. REPEAT UNTIL naturally expresses continuing until the input becomes valid."
      ]
    ]
  },
  {
    "title": "FOR EACH item IN list",
    "en": "FOR EACH item IN list",
    "ced": "3.10 · AAP-2.O",
    "concept": "FOR EACH item IN aList assigns each element value to item in list order and runs the body once for each. A complete traversal visits every element, often to sum, count or find a maximum.",
    "tip": "item is the value, not the index. An empty list gives zero iterations. With no list changes or early exit, the count equals list length.",
    "nodes": [
      "total = 0",
      "+ 2 → 2",
      "+ 4 → 6",
      "+ 6 → 12"
    ],
    "caption": "FOR EACH n IN [2, 4, 6]: process each value once.",
    "qs": [
      [
        "What is the value of total after the loop?",
        "total ← 0\nFOR EACH n IN [2, 4, 6]\n{ total ← total + n }",
        [
          "6",
          "10",
          "12",
          "0"
        ],
        2,
        "Accumulate in order: 0 + 2 = 2, then 2 + 4 = 6, then 6 + 6 = 12."
      ],
      [
        "In FOR EACH item IN [10, 20, 30], what values does item take?",
        "",
        [
          "1, 2, 3",
          "10, 20, 30 in that order",
          "Only 30",
          "The entire list each time"
        ],
        1,
        "item receives element values 10, 20 and 30 in order, rather than indices 1, 2 and 3."
      ],
      [
        "How many times does the body execute for an empty list?",
        "FOR EACH item IN []\n{ DISPLAY(item) }",
        [
          "1",
          "Infinitely many times",
          "0",
          "It depends on the variable name"
        ],
        2,
        "An empty list contains no elements, so the loop body executes zero times."
      ],
      [
        "Which task is best suited to FOR EACH?",
        "",
        [
          "Repeat an action until a button is pressed",
          "Repeat an action exactly 100 times without a list",
          "Choose one of two paths",
          "Compute the sum of all numbers in a list"
        ],
        3,
        "FOR EACH visits every element and can add each number into a running total."
      ]
    ]
  },
  {
    "title": "Developing algorithms",
    "en": "Developing algorithms",
    "ced": "3.9 · AAP-2.L / AAP-2.M",
    "concept": "Different algorithms can solve the same problem. Compare their results and side effects for all relevant inputs. Combine known approaches such as summing, finding a maximum and linear search.",
    "tip": "To find a maximum, initialize from the first element of a nonempty list rather than 0, especially when values may all be negative.",
    "nodes": [
      "[-8, -3, -5]",
      "best = -8",
      "best = -3",
      "max = -3"
    ],
    "caption": "Update best only when a larger value is found.",
    "qs": [
      [
        "Which initialization correctly finds a maximum when all list values are negative?",
        "",
        [
          "best ← 0",
          "best ← values[1] (nonempty list)",
          "best ← LENGTH(values)",
          "best ← 1"
        ],
        1,
        "Initializing from the first value of a nonempty list correctly handles an all-negative list."
      ],
      [
        "Which statement correctly describes linear search?",
        "",
        [
          "The list must be sorted first",
          "It checks all elements simultaneously",
          "It checks in order until the target is found or the list ends",
          "It checks only the middle element"
        ],
        2,
        "Linear search examines elements in order and does not require sorting. It may stop when the target is found."
      ],
      [
        "Two algorithms look different. What is the best way to determine whether they solve the same problem correctly?",
        "",
        [
          "Compare only their variable names",
          "Assume the shorter one is correct",
          "Run one example and assume all cases work",
          "Analyze their behavior for all valid inputs, including boundary cases"
        ],
        3,
        "Different implementations can solve the same task. Analyze valid inputs and boundaries; one successful test does not establish correctness for all inputs."
      ]
    ]
  },
  {
    "title": "Procedures & parameters",
    "en": "Procedures & parameters",
    "ced": "3.12 / 3.13 · AAP-3.A–C",
    "concept": "A procedure is a named group of instructions. A parameter is an input variable in its definition; an argument is a value passed by a call. Procedures can reduce repetition and improve readability.",
    "tip": "RETURN immediately ends the current procedure and returns a value. DISPLAY produces output, which is different from returning a value.",
    "nodes": [
      "double(4)",
      "n = 4",
      "RETURN(n * 2)",
      "8"
    ],
    "caption": "Argument 4 → parameter n → calculation → return value 8",
    "qs": [
      [
        "What is the final value of result?",
        "PROCEDURE add(a, b)\n{ RETURN(a + b) }\nresult ← add(3, 5)",
        [
          "3",
          "5",
          "8",
          "No return value"
        ],
        2,
        "The call gives a = 3 and b = 5. RETURN yields 8, which is assigned to result."
      ],
      [
        "What does this procedure call return?",
        "PROCEDURE check(n)\n{\n  IF (n > 0) { RETURN(\"positive\") }\n  RETURN(\"other\")\n}\ncheck(2)",
        [
          "\"positive\"",
          "\"other\"",
          "Both strings",
          "2"
        ],
        0,
        "n = 2 satisfies the condition. RETURN(\"positive\") immediately ends the procedure, so the later RETURN does not execute."
      ],
      [
        "Which of the following are benefits of procedural abstraction?",
        "I. Reusing a named procedure can reduce duplicated code.\nII. A caller can use a procedure by knowing what it does.\nIII. Procedures guarantee that every program runs faster.",
        [
          "I only",
          "II and III only",
          "I and II only",
          "I, II, and III"
        ],
        2,
        "A named procedure hides implementation details, supports reuse and improves readability. It does not guarantee a speed improvement."
      ],
      [
        "How do parameters help a procedure manage complexity?",
        "",
        [
          "They let the same procedure work with different input values",
          "They force every call to use the same input",
          "They remove the need to test a procedure",
          "They guarantee a return value"
        ],
        0,
        "Parameters generalize a shared operation to different inputs. For example, drawSquare(size) can handle different side lengths."
      ],
      [
        "A procedure is updated internally but keeps the same specified behavior and interface. What is a benefit for callers?",
        "",
        [
          "Every caller must copy the new implementation",
          "Callers can continue using it without knowing the internal changes",
          "The program no longer needs input",
          "All errors in the whole program are automatically fixed"
        ],
        1,
        "Callers depend on the specified interface and behavior. When both stay the same, callers can keep using the procedure without knowing internal changes."
      ],
      [
        "Which change best demonstrates procedural abstraction?",
        "",
        [
          "Renaming every variable to x",
          "Copying the same code into five places",
          "Replacing all lists with separate variables",
          "Replacing repeated drawing steps with drawSquare(size) calls"
        ],
        3,
        "A parameterized procedure captures repeated steps and provides one place to update the implementation."
      ]
    ]
  },
  {
    "title": "Random values",
    "en": "Random values",
    "ced": "3.15 · AAP-3.E",
    "concept": "RANDOM(a, b) returns an integer from a through b, inclusive, with equally likely outcomes. Repeated calls may give different results.",
    "tip": "There are b − a + 1 possible integers. Equal probability does not require equal counts in a short experiment.",
    "nodes": [
      "RANDOM(1, 3)",
      "1 · ⅓",
      "2 · ⅓",
      "3 · ⅓"
    ],
    "caption": "The outcomes 1, 2 and 3 are equally likely.",
    "qs": [
      [
        "Which value cannot be returned by RANDOM(2, 5)?",
        "",
        [
          "2",
          "3",
          "5",
          "6"
        ],
        3,
        "Possible results are 2, 3, 4 and 5. Endpoints are included, but 6 is not."
      ],
      [
        "What is the probability that RANDOM(1, 6) returns an even number?",
        "",
        [
          "1/6",
          "1/3",
          "1/2",
          "2/3"
        ],
        2,
        "Three of six equally likely results are even: 2, 4 and 6. The probability is 3/6 = 1/2."
      ],
      [
        "A fair die simulation uses RANDOM(1, 6). Which statement is correct?",
        "",
        [
          "Every six calls must contain each number exactly once",
          "The same result cannot occur twice in a row",
          "Each call has six equally likely outcomes, but short runs may be uneven",
          "The next result must be larger than the previous result"
        ],
        2,
        "Equal likelihood does not require equal short-run counts. Repeated outcomes and uneven short sequences are possible."
      ]
    ]
  }
];
const totalQuestions = units.reduce((sum, d) => sum + d.qs.length, 0);
const $=id=>document.getElementById(id);let stored={};try{stored=JSON.parse(CSPProgress.storage.getItem('csp-program-v1')||'{}')}catch{}let answers=stored.answers||{};if(stored.version!==2){answers=Object.fromEntries(Object.entries(answers).map(([k,v])=>{let [u,q]=k.split('-').map(Number);return [u===6?(q===0?'8-0':'7-0'):`${u>6?u+2:u}-${q}`,v]}))}let unit=0,qi=0,selected=null,locked=false,review=false,queue=[],position=0;
const key=(u,q)=>`${u}-${q}`;function save(){try{CSPProgress.storage.setItem('csp-program-v1',JSON.stringify({version:2,answers}))}catch{}}function wrongKeys(){return Object.keys(answers).filter(k=>!answers[k].correct)}
function diagram(d){const count=d.nodes.length,w=340, bw=count===3?91:72,gap=12,start=(w-(count*bw+(count-1)*gap))/2;return `<svg viewBox="0 0 340 145" role="img" aria-label="${d.caption}"><defs><marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6" fill="none" stroke="#8b9f77"/></marker></defs><path d="M20 115 H320" stroke="#dbe3cf" stroke-dasharray="3 5"/>${d.nodes.map((n,i)=>{let x=start+i*(bw+gap);return `<rect x="${x}" y="44" width="${bw}" height="51" rx="10" fill="${i===count-1?'#2c5742':'#fff'}" stroke="${i===count-1?'#2c5742':'#d1ddc1'}"/><text x="${x+bw/2}" y="74" text-anchor="middle" font-size="${n.length>13?8:10}" font-family="monospace" fill="${i===count-1?'#e4f3c3':'#436342'}">${n.replaceAll('&','&amp;').replaceAll('<','&lt;')}</text>${i<count-1?`<path d="M${x+bw+2} 70 h8" stroke="#8b9f77" marker-end="url(#arrow)"/>`:''}`}).join('')}<text x="170" y="24" text-anchor="middle" fill="#91a17d" font-size="9" letter-spacing="2">TRACE THE LOGIC</text></svg><figcaption>${d.caption}</figcaption>`}
function nav(){ $('topics').innerHTML=units.map((d,i)=>`<button class="topic ${i===unit&&!review?'active':''}" data-unit="${i}"><span class="num">${String(i+1).padStart(2,'0')}</span><span><strong>${d.title}</strong><small>${d.en}</small></span>${d.qs.every((_,q)=>answers[key(i,q)])?'<span class="done">✓</span>':''}</button>`).join('');document.querySelectorAll('[data-unit]').forEach(b=>b.onclick=()=>{unit=+b.dataset.unit;qi=0;review=false;render()});$('wrongCount').textContent=wrongKeys().length;$('learnNav').classList.toggle('active',!review);$('reviewNav').classList.toggle('active',review);$('overall').textContent=`Completed ${Object.keys(answers).length} / ${totalQuestions}  questions`}
function render(){if(review&&position<queue.length){[unit,qi]=queue[position].split('-').map(Number)}nav();let d=units[unit];$('unitLabel').textContent=`UNIT ${String(unit+1).padStart(2,'0')} / ${units.length} · CONCEPT & PRACTICE`;$('ced').textContent='CED '+d.ced;$('title').textContent=d.en;$('concept').textContent=d.concept;$('tip').textContent=d.tip;$('diagram').innerHTML=diagram(d);if(review&&position>=queue.length){summary();return}selected=null;locked=false;let q=d.qs[qi];$('questionCount').textContent=review?`Mistake ${position+1} / ${queue.length}`:`${String(qi+1).padStart(2,'0')} / ${String(d.qs.length).padStart(2,'0')}`;$('bar').style.width=(review?position/Math.max(1,queue.length):qi/d.qs.length)*100+'%';$('questionBody').innerHTML=`<div class="qmeta">${review?'REVISIT & UNDERSTAND':'QUICK CHECK'} · ${d.en.toUpperCase()}</div><h3 class="question">${q[0]}</h3>${q[1]?'<pre></pre>':''}<div class="options">${q[2].map((x,i)=>`<button class="option" data-choice="${i}"><b>${'ABCD'[i]}</b><span>${x}</span></button>`).join('')}</div><div id="feedback" aria-live="polite"></div><div class="actions"><span class="hint">Predict first, then check your reasoning.</span><button class="primary" id="submit" disabled>Submit answer →</button></div>`;if(q[1])document.querySelector('pre').textContent=q[1];document.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{if(locked)return;selected=+b.dataset.choice;document.querySelectorAll('[data-choice]').forEach(x=>{x.classList.toggle('selected',x===b);x.setAttribute('aria-pressed',x===b?'true':'false')});$('submit').disabled=false});$('submit').onclick=submit}
function submit(){if(locked){next();return}if(selected===null)return;locked=true;let q=units[unit].qs[qi],correct=selected===q[3];answers[key(unit,qi)]={correct,choice:selected};save();const results=units[unit].qs.map((_,i)=>answers[key(unit,i)]).filter(Boolean);CSPProgress.report('unit-'+(unit+1),{points:results.filter(a=>a.correct).length,max_points:units[unit].qs.length,answered:results.length,total:units[unit].qs.length,completed:results.length===units[unit].qs.length});nav();document.querySelectorAll('[data-choice]').forEach(b=>{let i=+b.dataset.choice;b.disabled=true;b.classList.toggle('correct',i===q[3]);b.classList.toggle('wrong',i===selected&&!correct)});$('feedback').className='feedback '+(correct?'':'error');$('feedback').innerHTML=`<strong>${correct?'✓ Correct!':'Review the reasoning · Correct answer '+ 'ABCD'[q[3]]}</strong><br>${q[4]}`;$('submit').textContent=review?(position+1===queue.length?'View review results →':'Next mistake →'):(qi+1===units[unit].qs.length?'Complete unit →':'Next question →')}
function next(){if(review){position++;render()}else if(qi+1<units[unit].qs.length){qi++;render()}else summary()}
function summary(){let total=Object.keys(answers).length,good=Object.values(answers).filter(a=>a.correct).length;$('bar').style.width='100%';$('questionCount').textContent='Complete';$('questionBody').innerHTML=`<div class="summary"><p class="eyebrow">${review?'REVIEW COMPLETE':'NICE WORK'}</p><h3>${review?(queue.length?'Mistake review complete':'No unresolved mistakes'):'Unit complete ✦'}</h3><p>Total completed:  ${total} / ${totalQuestions}  questions; correct:  ${good}  questions.<br>${wrongKeys().length?`Remaining:  ${wrongKeys().length}  questions to revisit.`:'Keep going and make every step clear.'}</p><button class="primary" id="continue">${!review&&unit<units.length-1?'Next unit →':'Back to the first unit →'}</button> <button class="text-button" id="retry">${review?'Retry this unit':'Retry unit'}</button></div>`;$('continue').onclick=()=>{unit=!review&&unit<units.length-1?unit+1:0;qi=0;review=false;render()};$('retry').onclick=()=>{CSPProgress.newAttempt('unit-'+(unit+1));units[unit].qs.forEach((_,i)=>delete answers[key(unit,i)]);save();review=false;qi=0;render()}}
$('reviewNav').onclick=e=>{e.preventDefault();review=true;queue=wrongKeys();position=0;render();$('practice').scrollIntoView({behavior:'smooth',block:'start'})};$('learnNav').onclick=e=>{e.preventDefault();review=false;qi=0;render()};render();
