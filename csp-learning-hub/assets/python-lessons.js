/* English lesson content. The editors save Python source; they do not execute it. */
window.PYTHON_LESSONS={
'python-variables-lesson-01':{
 title:'Python 01 · Variables',subtitle:'Give values a name. Read, update and use them.',description:'Connect a name with its current value, recognize strings, numbers and Booleans, and write small programs for a fruit stand.',
 concepts:[
 ['A name and a current value','A variable gives a value a name. Assignment evaluates the right side and stores the result under the name on the left.','apple_count = 3','apple_count is the name; 3 is its current value. The equals sign means assignment.'],
 ['Replacing a value','A new assignment replaces the old value. It does not add the two values together.','apple_count = 3\napple_count = 5\nprint(apple_count)  # 5','Read the right side first, then update the name on the left.'],
 ['Updating from an old value','You can calculate a new value from the current one.','apple_count = 3\napple_count = apple_count + 1\nprint(apple_count)  # 4','The right side reads the old value 3 before the assignment stores 4.'],
 ['Strings, numbers and Booleans','A string contains text, a number supports arithmetic, and a Boolean represents True or False.','fruit_name = "apple"  # str\napple_count = 3       # int\nprice = 2.5           # float\nis_open = True        # bool','"3" is text, while 3 is a number. Python Boolean literals have a capital first letter and no quotes.'],
 ['Names and quoted text','Without quotes, print reads a variable. With quotes, it displays the literal text.','apple_count = 3\nprint(apple_count)    # 3\nprint("apple_count")  # apple_count','A quoted name does not read the variable.'],
 ['Name values clearly','Use meaningful names with lowercase letters and underscores. Names cannot start with a digit, contain spaces or use Python keywords.','apple_count = 4\nbanana_count = 3\ntotal = apple_count + banana_count\nprint(total)  # 7','Names are case-sensitive: apple_count and Apple_count are different. Assign a value before reading it.']
 ],
 quiz:[
 ['What does apple_count = 4 do?',['Check whether apple_count equals 4','Assign 4 to the variable apple_count','Display 4'],1,'= performs assignment: the value on the right is stored using the name on the left.'],
 ['What is displayed after apple_count = 3, then apple_count = 5?',['3','8','5'],2,'The second assignment replaces 3 with 5.'],
 ['banana_count = 2; banana_count = banana_count + 3. What is its new value?',['5','3','The code cannot run because both sides differ'],0,'Read 2, add 3, then assign the result 5.'],
 ['Which name follows the rules used in this lesson?',['2apples','apple count','apple_count'],2,'The other options start with a digit or contain a space.'],
 ['What does print("apple_count") display?',['The current numerical value','apple_count','Nothing'],1,'Quotes make this literal text rather than a variable lookup.'],
 ['Which sequence is a string, a number and a Boolean?',['"apple", 3, True','apple, "3", "True"','3, True, "apple"'],0,'Quoted text is a string. 3 is a number. True is a Boolean literal.'],
 ['How can a later statement read the result of 3 + 2 using total?',['Write only 3 + 2','Assign total = 3 + 2 first','Write only print(3 + 2)'],1,'Calculation or printing alone does not create the variable total.']
 ],
 tasks:[
 ['Create a fruit stand','Assign 4 to apple_count and 3 to banana_count. Display each on a separate line.','Expected output: 4, then 3.','task01.py'],
 ['A delivery arrives','Start with 4 apples. Display the count. Add 2 using the existing apple_count value, then display the new count.','Use an update expression; do not assign the literal 6. Expected output: 4, then 6.','task02.py'],
 ['What is left?','Start with 6 apples and 4 bananas. Sell 2 apples and receive 3 bananas. Update both variables, calculate total, then display all three.','Expected output: 4, 7, 11. Compute the total from the variables.','task03.py'],
 ['A fruit-stand information card','Create fruit_name (string), price (number) and is_open (Boolean). Display their values.','Use quotes for the name, a number for price, and True or False without quotes.','task04.py']
 ],checklist:['I can explain a variable name and its current value.','I can distinguish strings, numbers and Booleans.','I know to store a value before reading it by name.','I have run and saved my code.'],demo:'variables'
},
'python-calculation-random-lesson-02':{
 title:'Python 02 · Calculation & random',subtitle:'Turn values into calculations and controlled randomness.',description:'Use arithmetic, order of operations and random integers to solve small problems. Predict possible results before running a program.',
 concepts:[
 ['Arithmetic operators','Python uses +, -, *, /, //, % and ** for addition, subtraction, multiplication, division, floor division, remainder and exponentiation.','print(7 + 3)   # 10\nprint(7 / 2)   # 3.5\nprint(7 // 2)  # 3\nprint(7 % 2)   # 1\nprint(2 ** 3)  # 8','/ produces a division result. // floors the quotient; % gives the remainder.'],
 ['Order matters','Use parentheses to make the intended calculation clear. Multiplication and division happen before addition and subtraction.','print(2 + 3 * 4)    # 14\nprint((2 + 3) * 4)  # 20','Equal-precedence operations such as + and - are evaluated from left to right.'],
 ['Calculate with variables','Store related values in named variables, then calculate a result from them.','price = 2.5\nquantity = 4\ntotal = price * quantity\nprint(total)  # 10.0','Updating quantity before the total calculation changes the result.'],
 ['Quotient and remainder','Use // and % to split a positive whole number into equal groups and leftovers.','candies = 17\npeople = 5\nprint(candies // people)  # 3 each\nprint(candies % people)   # 2 left','For these nonnegative integers: 17 = 5 * 3 + 2.'],
 ['Random integers','Import random before using random.randint(a, b). Both endpoints are included and each integer is equally likely.','import random\ndie = random.randint(1, 6)\nprint(die)','Repeated calls can return the same value. A short run need not contain every possible value.'],
 ['Trace a random calculation','Separate the random choice from the calculation that follows it.','import random\nbonus = random.randint(1, 3)\nscore = 10 + bonus\nprint(score)','Possible outputs are 11, 12 and 13. The exact output cannot be predicted before the draw.']
 ],
 quiz:[
 ['What is 2 + 3 * 4?',['20','14','24'],1,'Multiply first, then add: 2 + 12 = 14.'],
 ['What is (2 + 3) * 4?',['14','20','24'],1,'Parentheses are evaluated first: 5 * 4 = 20.'],
 ['What is 17 // 5?',['3','2','3.4'],0,'The floor quotient is 3.'],
 ['What is 17 % 5?',['3','2','5'],1,'17 = 5 * 3 + 2, so the remainder is 2.'],
 ['Which value cannot be returned by random.randint(2, 5)?',['2','5','6'],2,'The possible values are 2, 3, 4 and 5, including endpoints.'],
 ['Which statement about repeated fair die draws is true?',['Every six calls contain all six values','Repeats are impossible','Each draw is equally likely, but short runs may be uneven'],2,'Equal probability is not a short-run frequency guarantee.'],
 ['If bonus = random.randint(1, 3), what can 10 + bonus produce?',['10, 11, 12','11, 12, 13','Only 13'],1,'Add 10 to each possible bonus: 1, 2 or 3.']
 ],
 tasks:[
 ['A shopping total','Create price = 2.5 and quantity = 6. Calculate total and display it.','Expected numerical result: 15.0. Use both variables in the expression.','calculation01.py'],
 ['Share the fruit','Use // and % to share 23 apples equally among 5 people. Display apples per person and leftovers.','Expected output: 4, then 3.','calculation02.py'],
 ['A fair die','Import random, draw an integer from 1 through 6, store it in die and display it.','Run several times. All outputs must be integers from 1 to 6; repeats are allowed.','random01.py'],
 ['A mystery bonus','Draw bonus from 1 through 3. Add it to a starting score of 10 and display the bonus and final score.','The final score must be 11, 12 or 13. Record your prediction before each run.','random02.py']
 ],checklist:['I can explain the difference between /, // and %.','I can use parentheses to control order.','I know randint includes both endpoints.','I distinguish a possible output from a guaranteed output.'],demo:'random'
},
'python-conditions':{
 title:'Python 03 · Conditions',subtitle:'Let a program choose the next step.',description:'Use comparisons and Boolean logic with if, elif and else. Trace boundary cases, compare independent and chained conditions, and write clear branches.',
 concepts:[
 ['Compare values','A comparison produces a Boolean. Use == to compare equality and = to assign a value.','score = 60\nprint(score >= 60)  # True\nprint(score == 60)  # True\nprint(score != 60)  # False','Comparisons include ==, !=, >, <, >= and <=. Check the equality boundary carefully.'],
 ['Choose a branch','An if / else statement selects exactly one of its two branches. A colon starts each branch, and indentation defines the body.','score = 60\nif score >= 60:\n    print("Pass")\nelse:\n    print("Try again")','Here 60 satisfies >= 60, so the program prints Pass. Use four spaces for indentation.'],
 ['More than two choices','An if / elif / else chain tests conditions in order. The first true condition chooses the branch; later tests are skipped.','score = 85\nif score >= 90:\n    print("A")\nelif score >= 80:\n    print("B")\nelse:\n    print("Keep practicing")','Put more restrictive thresholds first. With >= 60 before >= 90, a score of 95 would take the first branch.'],
 ['Separate if statements','Independent if statements are each checked. They may execute more than one body.','x = 8\nif x > 5:\n    print("A")\nif x > 7:\n    print("B")','Both conditions are true, so output is A and then B. This differs from an if / elif chain.'],
 ['Combine conditions','and requires both operands to be true. or requires at least one. not reverses a Boolean.','age = 16\nhas_ticket = True\nif age >= 13 and has_ticket:\n    print("Welcome")','Python keywords are lowercase: and, or, not. Parentheses can make compound conditions easier to read.'],
 ['Read input and nest decisions','input() returns a string. Convert numerical input before comparing numbers. A nested condition runs inside a selected branch.','age = int(input("Age: "))\nif age >= 13:\n    if age < 18:\n        print("Teen")\n    else:\n        print("Adult")\nelse:\n    print("Child")','The conversion requires valid numerical input. Missing colons, inconsistent indentation and using = in place of == are common errors.']
 ],
 quiz:[
 ['Which operator tests equality?',['=','==','!='],1,'= assigns a value; == compares two values.'],
 ['score = 60. Which branch is taken by if score >= 60?',['The if branch','The else branch','Both branches'],0,'The boundary 60 is included by >=.'],
 ['In an if / elif / else chain, what happens after a true condition?',['All later branches execute','The selected body executes and later branches are skipped','The program always ends'],1,'A chain chooses the first matching branch.'],
 ['x = 8. Two independent tests are x > 5 and x > 7. What happens?',['Only the first body executes','Only the second executes','Both execute in order'],2,'Independent if statements are each checked.'],
 ['When is A and B true?',['When both are true','When exactly one is true','Whenever A is false'],0,'and requires both conditions to be true.'],
 ['What does input() return?',['Always an integer','A string','Always a Boolean'],1,'Use int() or another conversion for suitable numerical input.'],
 ['Which interval includes ages 13 through 17?',['age > 13 and age > 18','age >= 13 and age < 18','age <= 13 or age >= 18'],1,'The lower boundary is inclusive; the upper boundary 18 is excluded.']
 ],
 tasks:[
 ['Pass or practice','Create a score variable. Print Pass if score is at least 60; otherwise print Try again.','Test 59, 60 and 61. Check the equality boundary.','conditions01.py'],
 ['Grade bands','Print A for scores of at least 90, B for at least 80 but below 90, and Keep practicing otherwise.','Use an if / elif / else chain and test 79, 80, 89, 90 and 100.','conditions02.py'],
 ['A ticket to enter','Create age and has_ticket. Print Welcome only when age is at least 13 and has_ticket is True.','Test combinations where neither, one or both requirements hold.','conditions03.py'],
 ['Compare two designs','Write one program with two independent if statements for x > 5 and x > 7. Write another using if / elif.','Predict and compare results for x = 4, 6 and 8. Explain why x = 8 differs.','conditions04.py']
 ],checklist:['I distinguish assignment from comparison.','I can trace a chain and independent if statements.','I test values at boundaries.','I use colons and consistent indentation.'],demo:'conditions'
}
};
