import type { Lesson } from '../types/quest';

export const PHASE_0_LESSONS: Lesson[] = [
  {
    id: 'day-01-python-zero',
    day: 1,
    phaseId: 'phase-0',
    areaId: 'foundations',
    phaseBadge: 'Step 1 · Absolute Beginner',
    title: 'Your Very First Python Lesson',
    subtitle: 'Never written code before? Perfect. In 10 minutes you will make the computer remember words and talk back.',
    estimatedMinutes: 15,
    conceptIds: ['fnd-01'],
    beginnerAnalogy:
      'Saving a value in Python is just like saving a contact on your phone: you save `"Alex"` under the name `my_name` (`my_name = "Alex"`), so you can reuse `my_name` anywhere instead of retyping it—just like plugging your name into an AI prompt template.',
    plainEnglishExplanation: [
      'A **variable** stores a value under a clear `snake_case` name (lowercase words joined with `_`, like `my_name`, never starting with a digit or using spaces/hyphens). `=` saves the value on the right into the name on the left.',
      'Python has 4 basic types (you can check any value with `type(42)`): **Strings (`str`)** for text inside single `\'...\'` or double `"..."` quotes, **Integers (`int`)** for whole numbers (`42`), **Floats (`float`)** for decimals (`0.7`), and **Booleans (`bool`)** for capital `True` or `False` (NO quotes!).',
      'Use `print(...)` to show output. Put `f` right before quotes (`f"Stars: {2 + 3}"`, called an **f-string**) to plug variables or math inside `{}` right into text. Lines starting with `#` are human **comments** that Python ignores.',
    ],
    keyTakeaways: [
      '4 types: `str` ("hello"), `int` (42), `float` (0.7), `bool` (True / False — capital, no quotes). Check with `type(...)`.',
      'Use clean `snake_case` names (`my_name`), `#` for human notes, and `f"Hi {my_name}!"` to mix text with saved values.',
      'Forgetting quotes around text (`print(pizza)` without defining `pizza`) causes a `NameError`!',
    ],
    commonMistake:
      'Forgetting quotes around text (`print(pizza)` without defining `pizza` first causes `NameError`), OR forgetting `f` before `"Hi {my_name}"` so `{my_name}` prints literally.',
    codeExampleTitle: 'Watch Python Remember & Speak (5 Tiny Lines)',
    codeExample: `my_name = "Alex"
lessons_today = 1
excited = True

print(f"Hi {my_name}! Welcome to AI Engineering.")
print(f"Today's goal: {lessons_today} easy lesson. Ready? {excited}")`,
    codeExampleWalkthrough: [
      'Line 1 saves the word `"Alex"` inside a jar named `my_name`.',
      'Line 2 saves the number `1` inside `lessons_today`.',
      'Line 3 saves a yes/no switch (`True`) inside `excited`.',
      'Lines 5–6 print friendly sentences with `{my_name}`, `{lessons_today}`, and `{excited}` filled in automatically.',
    ],
    practice: {
      title: 'Your Turn: Make Python Greet You!',
      prompt:
        'Type your name in `learner_name` and finish the `print(...)` line so it prints `"AI Engineer"` and `"goal:"`. (Incomplete starter code — type to learn!)',
      starterCode: `learner_name = "Alex"
daily_goal = 1
# Box 1 lo Line 3 chusi ikkada exact ga type cheyandi:`,
      hint: 'Just edit the text inside `"..."` on line 1, and make sure `"AI Engineer"` and `"goal:"` stay in the print message.',
      solutionCode: `learner_name = "Alex"
daily_goal = 1
print(f"Hi {learner_name}, goal: {daily_goal} AI Engineer lesson today!")`,
      expectedOutputContains: ['AI Engineer', 'goal:'],
      verifyNote: 'Your output should print a greeting containing "AI Engineer" and "goal:".',
    },
    animationKind: 'python-flow',
    animationTitle: 'See Inside the Computer’s Brain',
    animationCaption: 'Click "Step Next" to watch Python create labeled jars in memory one line at a time.',
    quiz: [
      {
        id: 'd1-q1',
        prompt: 'What does `=` mean in `my_name = "Alex"`?',
        options: [
          'It checks if two things match',
          'It saves `"Alex"` inside the nickname `my_name`',
          'It deletes `my_name`',
          'It sends an email',
        ],
        correctIndex: 1,
        explanation: 'A single `=` means "store the value on the right inside the variable name on the left".',
        conceptTag: 'Variables',
      },
      {
        id: 'd1-q2',
        prompt: 'Which line saves text the right way in Python?',
        options: ['topic = AI', 'topic = "AI"', 'topic == AI', 'text topic = AI'],
        correctIndex: 1,
        explanation: 'Words/text must always wear quotes (`"AI"` or `\'AI\'`), otherwise Python thinks you are naming another variable.',
        conceptTag: 'Strings',
      },
      {
        id: 'd1-q3',
        prompt: 'What kind of value is `0.7` (a number with a decimal point)?',
        options: ['Whole number (`int`)', 'Yes/No switch (`bool`)', 'Decimal number (`float`)', 'Text (`str`)'],
        correctIndex: 2,
        explanation: 'Numbers with decimals like `0.7` are called `float`. Whole numbers like `7` are `int`.',
        conceptTag: 'Numbers',
      },
      {
        id: 'd1-q4',
        prompt: 'What does `print(f"Stars: {2 + 3}")` show on screen?',
        options: ['Stars: {2 + 3}', 'Stars: 5', 'f"Stars: 5"', 'Error'],
        correctIndex: 1,
        explanation: 'Because of the `f` in front of the quotes, Python solves `2 + 3` inside `{}` and prints `Stars: 5`.',
        conceptTag: 'f-strings',
      },
      {
        id: 'd1-q5',
        prompt: 'Which variable name is cleanest in Python?',
        options: ['1st_name', 'my-name', 'my_name', 'my name'],
        correctIndex: 2,
        explanation: 'Python loves lowercase words joined with underscores (`my_name`). Spaces, hyphens, or starting with a number are not allowed.',
        conceptTag: 'Clean Names',
      },
      {
        id: 'd1-q6',
        prompt: 'How do you write a Yes / No value in Python?',
        options: ['"true" and "false"', 'yes and no', 'True and False', '1 and 2'],
        correctIndex: 2,
        explanation: 'Capital `True` and `False` (with NO quotes!) are Python’s built-in Yes/No values.',
        conceptTag: 'Booleans',
      },
      {
        id: 'd1-q7',
        prompt: 'What happens if you type `print(pizza)` without creating `pizza` first?',
        options: [
          'It prints the word pizza',
          'Python says NameError because it never heard of `pizza`',
          'It orders food',
          'It prints 0',
        ],
        correctIndex: 1,
        explanation: 'Without quotes around `"pizza"`, Python looks for a saved jar called `pizza` and stops with a `NameError`.',
        conceptTag: 'Common Errors',
      },
      {
        id: 'd1-q8',
        prompt: 'Why do AI engineers love `f"..."` strings?',
        options: [
          'They make Wi-Fi faster',
          'They easily plug a user’s question right into an AI prompt template',
          'They hide passwords',
          'They draw pictures',
        ],
        correctIndex: 1,
        explanation: 'AI apps constantly combine instructions with a user’s question — `f"..."` makes that effortless.',
        conceptTag: 'AI Connection',
      },
      {
        id: 'd1-q9',
        prompt: 'What does `type(42)` tell you?',
        options: ["It is text ('str')", "It is a decimal ('float')", "It is a whole number ('int')", "It is a switch ('bool')"],
        correctIndex: 2,
        explanation: '`42` has no decimal point, so Python calls it an integer (`int`).',
        conceptTag: 'type()',
      },
      {
        id: 'd1-q10',
        prompt: 'What does a `#` symbol do at the start of a line like `# note for me`?',
        options: [
          'Prints `# note for me`',
          'Leaves a human note that Python completely ignores when running',
          'Breaks the program',
          'Deletes the file',
        ],
        correctIndex: 1,
        explanation: 'Lines starting with `#` are comments — sticky notes for humans reading the code.',
        conceptTag: 'Comments',
      },
    ],
  },
  {
    id: 'day-02-python-flow',
    day: 2,
    phaseId: 'phase-0',
    areaId: 'foundations',
    phaseBadge: 'Step 2 · Decisions & Loops',
    title: 'Making Decisions & Repeating Tasks',
    subtitle: 'Teach Python to choose paths (`if` / `else`) and repeat boring work automatically (`for` / `while`).',
    estimatedMinutes: 20,
    conceptIds: ['fnd-02'],
    beginnerAnalogy:
      '`if / else` is just checking the weather before leaving home: "IF it is raining, grab an umbrella; ELSE wear sunglasses." A `for` loop is handing out snacks to every friend in a line one by one.',
    plainEnglishExplanation: [
      'Python uses a colon `:` at the end of `if`, `elif` ("else if"), `else`, `for`, and `while`, followed by **4 spaces of indentation** to group lines inside. Use `==` to test equality (`>=` for greater/equal, `and`/`or` to combine checks).',
      'A `for` loop walks through items one by one—either `range(4)` (`0, 1, 2, 3`) or a simple bracketed list of words like `["llm", "rag", "eval"]` (`len("RAG")` counts characters or items).',
      'A `while` loop repeats while a condition is `True`. Always update the counter inside (`step += 1` adds 1 to `step` each round) with a `max_steps` stop limit—otherwise an AI agent loop runs forever!',
    ],
    keyTakeaways: [
      'End `if`/`elif`/`else`/`for`/`while` with `:`, and indent lines underneath by 4 spaces.',
      'Use `==` to check equality (`and` needs both True); `range(4)` gives `0, 1, 2, 3`.',
      '`step += 1` adds 1 to `step`—always include it in `while` loops so the loop stops safely.',
    ],
    commonMistake:
      'Forgetting the colon `:` at the end of `if score >= 70:` or forgetting to indent the lines underneath.',
    codeExampleTitle: 'Sorting Questions by Length (Simple Traffic Router)',
    codeExample: `questions = ["hi", "Explain AI agents like I am five", ""]

for q in questions:
    if len(q) == 0:
        print("Empty question -> skipped!")
    elif len(q) < 10:
        print(f"Short question '{q}' -> Fast AI")
    else:
        print(f"Deep question '{q}' -> Smart AI")`,
    codeExampleWalkthrough: [
      'Line 1 makes a list of 3 sample questions.',
      'Line 3 picks up each question one at a time and calls it `q`.',
      'Lines 4–9 check the length (`len(q)`) and route it to the right place.',
    ],
    practice: {
      title: 'Count 3 Safe Steps in a Loop',
      prompt:
        'Type `step += 1` inside the `while` loop so it counts from 1 to 3 and prints `"Loop finished safely"` at the end!',
      starterCode: `step = 1
max_steps = 3
while step <= max_steps:
    print(f"Step {step}: checking tool")
    # Line 5: ikkada step += 1 type cheyandi:`,
      hint: '`step += 1` adds 1 to `step` every round so it eventually passes `max_steps` and stops.',
      solutionCode: `step = 1
max_steps = 3
while step <= max_steps:
    print(f"Step {step}: checking tool")
    step += 1
print("Loop finished safely")`,
      expectedOutputContains: ['Step 1', 'Step 3', 'Loop finished safely'],
      verifyNote: 'Your output should show Steps 1 to 3 and finish with "Loop finished safely".',
    },
    animationKind: 'python-flow',
    animationTitle: 'Watch Python Pick a Branch',
    animationCaption: 'Step through how Python tests an `if` condition and moves forward.',
    quiz: [
      {
        id: 'd2-q1',
        prompt: 'How do you show Python which lines belong inside an `if` block?',
        options: ['Put `{ }` around them', 'Put `;` at the end', 'End the `if` line with `:` and indent the lines below by 4 spaces', 'Write `end if`'],
        correctIndex: 2,
        explanation: 'Python uses a colon `:` plus indentation (spaces pushed to the right) to group lines inside a block.',
        conceptTag: 'Indentation',
      },
      {
        id: 'd2-q2',
        prompt: 'How do you ask "is score 70 or higher?" in Python?',
        options: ['score => 70', 'score >= 70', 'score == 70', 'score = 70'],
        correctIndex: 1,
        explanation: '`>=` means greater than or equal to.',
        conceptTag: 'Comparisons',
      },
      {
        id: 'd2-q3',
        prompt: 'How many times does `for i in range(4):` repeat?',
        options: ['3 times', '4 times (0, 1, 2, 3)', '5 times', 'Forever'],
        correctIndex: 1,
        explanation: '`range(4)` counts 4 numbers starting from 0: `0, 1, 2, 3`.',
        conceptTag: 'for loops',
      },
      {
        id: 'd2-q4',
        prompt: 'What happens if you forget `step += 1` inside `while step <= 3:`?',
        options: ['Python adds 1 anyway', 'It stops after 1 run', 'It loops forever because `step` stays 1!', 'It jumps to `else`'],
        correctIndex: 2,
        explanation: 'If `step` never grows, `step <= 3` stays `True` forever.',
        conceptTag: 'while loops',
      },
      {
        id: 'd2-q5',
        prompt: 'When does `elif` run?',
        options: ['Always', 'Only if the `if` above it was False AND the `elif` condition is True', 'Only after loops', 'Only on errors'],
        correctIndex: 1,
        explanation: '`elif` means "else, if this other thing is true...".',
        conceptTag: 'elif',
      },
      {
        id: 'd2-q6',
        prompt: 'Which word requires BOTH checks to be True?',
        options: ['or', 'and', 'not', '!='],
        correctIndex: 1,
        explanation: '`A and B` is only True when both `A` and `B` are True.',
        conceptTag: 'Boolean Logic',
      },
      {
        id: 'd2-q7',
        prompt: 'What does `len("RAG")` give?',
        options: ['2', '3', '4', 'Error'],
        correctIndex: 1,
        explanation: '`len()` counts how many letters or items are inside: `"RAG"` has 3 letters.',
        conceptTag: 'len()',
      },
      {
        id: 'd2-q8',
        prompt: 'Why do AI Agents need a `max_steps` limit in their loop?',
        options: ['To make text bold', 'So the AI does not keep calling paid APIs forever if it gets confused', 'To delete files', 'To speed up fonts'],
        correctIndex: 1,
        explanation: 'A step budget protects your wallet and keeps the app from hanging forever.',
        conceptTag: 'Stop Conditions',
      },
      {
        id: 'd2-q9',
        prompt: 'In `for word in ["llm", "rag", "eval"]:`, what is `word` on the 2nd round?',
        options: ['"llm"', '"rag"', '"eval"', '1'],
        correctIndex: 1,
        explanation: 'Loops visit items in exact order: 1st `"llm"`, 2nd `"rag"`, 3rd `"eval"`.',
        conceptTag: 'List Loops',
      },
      {
        id: 'd2-q10',
        prompt: 'Which line correctly checks if `role` is `"system"`?',
        options: ['if role = "system":', 'if role == "system":', 'if role === "system":', 'if role is "system"'],
        correctIndex: 1,
        explanation: 'Use double `==` to compare values in an `if` statement.',
        conceptTag: 'Equality',
      },
    ],
  },
  {
    id: 'day-03-python-data-functions',
    day: 3,
    phaseId: 'phase-0',
    areaId: 'foundations',
    phaseBadge: 'Step 3 · Lists, Dicts & Functions',
    title: 'Packing Data & Making Reusable Recipes',
    subtitle: 'Organize info with Lists `[...]`, Dictionaries `{...}`, and reusable Functions (`def`).',
    estimatedMinutes: 20,
    conceptIds: ['fnd-03'],
    beginnerAnalogy:
      'A **List** (`["milk", "eggs"]`) is a numbered shopping list. A **Dictionary** (`{"name": "Sam", "score": 95}`) is a phone contact card where you look things up by label. A **Function** (`def`) is a saved blender preset — press one button anytime instead of repeating 5 steps.',
    plainEnglishExplanation: [
      'Every AI chat app sends messages as a **list of dictionaries**, like `[{"role": "user", "content": "Hi!"}]`. Once you see that, AI APIs become super easy.',
      'To safely read from a dictionary without crashing if a label is missing, use `.get("label", fallback)` instead of `["label"]`.',
      'To create a reusable recipe, write `def my_recipe(input):` and send back the answer using `return answer`.',
    ],
    keyTakeaways: [
      'Lists count from `0`: `items[0]` is the 1st item, `items[-1]` is the last item.',
      'Use `msg.get("content", "")` so missing fields never crash your app.',
      '`return` hands a result back to your code; `print` only shows text on screen.',
    ],
    commonMistake:
      'Using `print(answer)` at the end of a function instead of `return answer` — then `x = my_func()` ends up empty (`None`).',
    codeExampleTitle: 'Counting Message Characters with a Simple Function',
    codeExample: `def estimate_cost(messages, price_per_char):
    total_chars = 0
    for msg in messages:
        text = msg.get("content", "")
        total_chars += len(text)
    return round(total_chars * price_per_char, 4)

chat = [
    {"role": "system", "content": "Be kind and simple."},
    {"role": "user", "content": "What is AI?"},
]
print("Estimated USD:", estimate_cost(chat, 0.0001))`,
    codeExampleWalkthrough: [
      'Lines 1–6 define our reusable recipe `estimate_cost`.',
      'Line 4 safely grabs each message’s text using `.get("content", "")`.',
      'Line 6 hands back (`return`) the rounded cost so line 12 can print it.',
    ],
    practice: {
      title: 'Format a Chat Message Cleanly',
      prompt:
        'Run `format_msg(msg)` to turn a dictionary `{"role": "assistant", "content": "..."}` into `[assistant] ...`. Try changing the `"content"` text and re-running!',
      starterCode: `def format_msg(msg):
    role = msg.get("role", "user")
    content = msg.get("content", "")
    return f"[{role}] {content}"

sample = {"role": "assistant", "content": "Tokens are word pieces."}
print(format_msg(sample))`,
      hint: 'Keep `[assistant]` and `Tokens are word pieces.` or test your own variations after checking pass.',
      solutionCode: `def format_msg(msg):
    role = msg.get("role", "user")
    content = msg.get("content", "")
    return f"[{role}] {content}"

sample = {"role": "assistant", "content": "Tokens are word pieces."}
print(format_msg(sample))`,
      expectedOutputContains: ['[assistant]', 'Tokens are word pieces.'],
      verifyNote: 'Should print "[assistant] Tokens are word pieces.".',
    },
    animationKind: 'python-flow',
    animationTitle: 'How Variables & Return Values Flow',
    animationCaption: 'Step through how Python stores values and passes outputs back.',
    quiz: [
      {
        id: 'd3-q1',
        prompt: 'In `items = ["a", "b", "c"]`, what is `items[0]`?',
        options: ['"c"', '"a"', '3', 'Error'],
        correctIndex: 1,
        explanation: 'Computers start counting at `0`, so `[0]` is always the very first item.',
        conceptTag: 'List Indexing',
      },
      {
        id: 'd3-q2',
        prompt: 'Why is `data.get("score", 0)` safer than `data["score"]`?',
        options: ['It deletes the score', 'It gives `0` instead of crashing if `"score"` is missing', 'It sorts alphabetically', 'It turns numbers into words'],
        correctIndex: 1,
        explanation: '`.get(key, default)` safely hands back your default value instead of throwing a `KeyError`.',
        conceptTag: 'Dictionaries',
      },
      {
        id: 'd3-q3',
        prompt: 'What is the difference between `print(x)` and `return x` in a function?',
        options: ['No difference', '`print` shows it on screen; `return` hands it back so other code can use it', '`return` deletes `x`', '`print` closes Python'],
        correctIndex: 1,
        explanation: 'Always use `return` when you want the caller to save or calculate further with the result.',
        conceptTag: 'return vs print',
      },
      {
        id: 'd3-q4',
        prompt: 'How do AI chat APIs format a conversation in Python?',
        options: ['One giant number', 'A list of dictionaries with `"role"` and `"content"`', 'A yes/no boolean', 'A PNG file'],
        correctIndex: 1,
        explanation: 'Every turn is a dictionary (`{"role": "user", "content": "..."}`) inside a list.',
        conceptTag: 'AI Chat Data',
      },
      {
        id: 'd3-q5',
        prompt: 'What does `scores.append(95)` do to `[80, 90]`?',
        options: ['Replaces 80', 'Adds 95 to the end -> `[80, 90, 95]`', 'Removes 90', 'Makes a dictionary'],
        correctIndex: 1,
        explanation: '`.append()` adds one new item to the end of a list.',
        conceptTag: 'append()',
      },
      {
        id: 'd3-q6',
        prompt: 'Which word starts a new function in Python?',
        options: ['func', 'function', 'def', 'create'],
        correctIndex: 2,
        explanation: '`def` stands for "define" a function.',
        conceptTag: 'def',
      },
      {
        id: 'd3-q7',
        prompt: 'What does `[x * 2 for x in [1, 2, 3]]` create?',
        options: ['[1, 2, 3]', '[2, 4, 6]', '6', 'Error'],
        correctIndex: 1,
        explanation: 'It doubles every number in the list one by one, giving `[2, 4, 6]`.',
        conceptTag: 'List Comprehension',
      },
      {
        id: 'd3-q8',
        prompt: 'How do you read `"chunk_1"` out of `doc = {"id": "chunk_1"}`?',
        options: ['doc[0]', 'doc["id"]', 'doc.id()', 'doc->id'],
        correctIndex: 1,
        explanation: 'Dictionaries look things up by their label name in quotes: `doc["id"]`.',
        conceptTag: 'Dict Lookup',
      },
      {
        id: 'd3-q9',
        prompt: 'What is `items[-1]` in `["first", "middle", "last"]`?',
        options: ['Error', '"first"', '"last"', '"middle"'],
        correctIndex: 2,
        explanation: '`-1` always grabs the last item from the end.',
        conceptTag: 'Negative Index',
      },
      {
        id: 'd3-q10',
        prompt: 'What is the easiest trick when reading someone else’s function?',
        options: ['Delete it', 'Look at what goes IN (parameters) and what comes OUT (`return`)', 'Only read line 1', 'Guess randomly'],
        correctIndex: 1,
        explanation: 'Tracing inputs -> steps -> `return` makes any unfamiliar file understandable.',
        conceptTag: 'Reading Code',
      },
    ],
  },
  {
    id: 'day-04-classes-git',
    day: 4,
    phaseId: 'phase-0',
    areaId: 'foundations',
    phaseBadge: 'Step 4 · Clean Workspace & Git',
    title: 'Classes, Virtual Environments (venv) & GitHub',
    subtitle: 'Keep projects tidy with `venv`, install tools with `pip`, and save code history on GitHub.',
    estimatedMinutes: 20,
    conceptIds: ['fnd-04'],
    beginnerAnalogy:
      'A `venv` (virtual environment) is like giving each school project its own backpack so math books never mix with art supplies. **Git** is a "Save Game" button for your code so if you break something, you can rewind in 1 second.',
    plainEnglishExplanation: [
      'A **Class** is a blueprint (like a cookie cutter) that groups data and functions together into one neat object.',
      'Before installing AI packages with `pip install ...`, create a clean project folder environment (`python -m venv .venv`). That stops old and new projects from fighting over package versions.',
      'Use **Git & GitHub** to save snapshots (`commit`), try new ideas safely on a side copy (`branch`), and share/review code (`pull request`). Always put `.env` and `.venv` inside `.gitignore` so secrets never leak online.',
    ],
    keyTakeaways: [
      'Make a fresh `.venv` per project before running `pip install`.',
      'Git saves snapshots (`commit`); branches let you experiment safely without breaking working code.',
      'NEVER upload `.env` (API keys) or `.venv` to GitHub — list them in `.gitignore` first.',
    ],
    commonMistake:
      'Accidentally uploading `.env` with your secret API key to a public GitHub repo!',
    codeExampleTitle: 'Simple Budget Guard (Blueprint Pattern)',
    codeExample: `def create_budget(limit):
    return {"limit": limit, "used": 0}

def spend_tokens(budget, count):
    if budget["used"] + count > budget["limit"]:
        return False
    budget["used"] += count
    return True

my_budget = create_budget(1000)
print("Spend 400 ok?", spend_tokens(my_budget, 400))
print("Spend 700 ok?", spend_tokens(my_budget, 700))
print("Total used:", my_budget["used"])`,
    codeExampleWalkthrough: [
      'Creates a clean budget tracker holding `limit` and `used`.',
      'Checks whether spending `count` tokens would go over the limit before allowing it.',
    ],
    practice: {
      title: 'Stop Secret Files Before Committing to Git',
      prompt:
        'Run `can_commit(files)` to block any commit containing `".env"` or `".venv"`, while allowing clean code files like `app.py` and `README.md`.',
      starterCode: `def can_commit(files):
    for name in files:
        if name == ".env" or name == ".venv":
            return "BLOCKED: secret/env file"
    return "SAFE: ready to commit"

print(can_commit(["app.py", ".env"]))
print(can_commit(["app.py", "README.md"]))`,
      hint: 'Check `if name == ".env" or name == ".venv":` inside the loop.',
      solutionCode: `def can_commit(files):
    for name in files:
        if name == ".env" or name == ".venv":
            return "BLOCKED: secret/env file"
    return "SAFE: ready to commit"

print(can_commit(["app.py", ".env"]))
print(can_commit(["app.py", "README.md"]))`,
      expectedOutputContains: ['BLOCKED', 'SAFE: ready to commit'],
      verifyNote: 'Should block .env and approve clean files.',
    },
    animationKind: 'python-flow',
    animationTitle: 'Step-by-Step State Update',
    animationCaption: 'Watch how variables update cleanly before saving.',
    quiz: [
      {
        id: 'd4-q1',
        prompt: 'Why create a virtual environment (`venv`) for each Python project?',
        options: ['To make internet faster', 'So each project has its own separate packages without breaking other projects', 'To write quizzes', 'To edit photos'],
        correctIndex: 1,
        explanation: 'Separate `venv` folders stop version conflicts between projects.',
        conceptTag: 'Virtual Environments',
      },
      {
        id: 'd4-q2',
        prompt: 'Which command creates a `.venv` folder?',
        options: ['pip create .venv', 'python -m venv .venv', 'git venv', 'npm venv'],
        correctIndex: 1,
        explanation: '`python -m venv .venv` creates a fresh virtual environment.',
        conceptTag: 'venv CLI',
      },
      {
        id: 'd4-q3',
        prompt: 'What does `pip` do?',
        options: ['Draws icons', 'Installs Python libraries like `fastapi` or `openai`', 'Starts Windows', 'Creates SQL tables'],
        correctIndex: 1,
        explanation: '`pip` downloads and installs Python packages.',
        conceptTag: 'pip',
      },
      {
        id: 'd4-q4',
        prompt: 'In a Python class, what is `__init__(self, ...)` for?',
        options: ['Deleting files', 'Setting up the starting values when a new object is made', 'Uploading to GitHub', 'Opening a browser'],
        correctIndex: 1,
        explanation: '`__init__` initializes a new object’s starting attributes.',
        conceptTag: 'Classes',
      },
      {
        id: 'd4-q5',
        prompt: 'Why must `.env` NEVER be pushed to GitHub?',
        options: ['Git dislikes dots', '`.env` holds private API keys that strangers could steal and abuse', 'It breaks fonts', 'Git only saves `.py`'],
        correctIndex: 1,
        explanation: 'Public repos expose every committed file to the whole internet.',
        conceptTag: 'Git Security',
      },
      {
        id: 'd4-q6',
        prompt: 'What is a Git branch?',
        options: ['Deleting your project', 'A safe copy where you build a new feature without touching the working `main` code', 'Installing Python', 'Counting tokens'],
        correctIndex: 1,
        explanation: 'Branches let you work safely and merge only when tests pass.',
        conceptTag: 'Branches',
      },
      {
        id: 'd4-q7',
        prompt: 'What is a Pull Request (PR)?',
        options: ['Shutting down your PC', 'Asking to review and merge your branch into `main`', 'Erasing files', 'Printing keys'],
        correctIndex: 1,
        explanation: 'A PR lets you and automated tests verify changes before merging.',
        conceptTag: 'Pull Requests',
      },
      {
        id: 'd4-q8',
        prompt: 'What goes inside `requirements.txt`?',
        options: ['Passwords', 'The list of Python packages your app needs so anyone can install them with one command', 'Photos', 'Chat logs'],
        correctIndex: 1,
        explanation: 'Teammates run `pip install -r requirements.txt` to match your setup.',
        conceptTag: 'Dependencies',
      },
      {
        id: 'd4-q9',
        prompt: 'Which file tells Git to skip `.env` and `.venv`?',
        options: ['.gittrack', '.gitignore', 'README.md', 'pip.conf'],
        correctIndex: 1,
        explanation: '`.gitignore` lists files and folders Git should never track.',
        conceptTag: '.gitignore',
      },
      {
        id: 'd4-q10',
        prompt: 'What does `self` mean inside a class method?',
        options: ['Python version', 'That specific object itself (its own saved values)', 'Your laptop name', 'A comment'],
        correctIndex: 1,
        explanation: '`self` lets the object read and update its own saved fields.',
        conceptTag: 'OOP self',
      },
    ],
  },
  {
    id: 'day-05-sql-first-llm',
    day: 5,
    phaseId: 'phase-0',
    areaId: 'foundations',
    phaseBadge: 'Step 5 · Databases & First AI Call',
    title: 'Simple SQL & Your First AI Call',
    subtitle: 'Find data fast in tables (`SELECT`, `JOIN`, `INDEX`) and send your very first prompt to an AI model.',
    estimatedMinutes: 25,
    conceptIds: ['fnd-05'],
    beginnerAnalogy:
      'SQL is like asking a super-fast librarian: "`SELECT` the book titles `WHERE` topic = AI, and use the `INDEX` tab in the back so you do not flip every page!" Calling an AI API is sending a short JSON note over the internet and reading the reply.',
    plainEnglishExplanation: [
      'Most AI apps save users, chat history, and documents inside **Postgres** (a rock-solid SQL database). `SELECT` picks columns, `WHERE` filters rows, `JOIN` connects two related tables, and `INDEX` makes searches instant.',
      'To make your first AI call from Python: put your secret API key in `.env` (never in your `.py` file!), send a prompt payload, and `print` the reply.',
    ],
    keyTakeaways: [
      '`SELECT` + `WHERE` pulls exact rows; `JOIN` links related tables cleanly.',
      'Put an `INDEX` on IDs you search often (like `user_id` or `doc_id`).',
      'Always keep your LLM API key inside environment variables, never pasted inside source code.',
    ],
    commonMistake:
      'Pasting an API key directly in a Python script and sharing it — keep keys in `.env`!',
    codeExampleTitle: 'Joining Two Tables & Preparing an AI Request',
    codeExample: `docs = {101: "RAG Guide.pdf", 102: "Security Checklist.pdf"}
chunks = [
    {"doc_id": 101, "text": "Split PDFs into small pieces."},
    {"doc_id": 102, "text": "Keep API keys out of browser code."},
]

for c in chunks:
    title = docs.get(c["doc_id"], "Unknown")
    print(f"[{title}] -> {c['text']}")

payload = {
    "model": "gemini-2.5-flash",
    "prompt": "Explain AI in one easy sentence.",
    "temperature": 0.2,
}
print("Ready payload:", payload["model"])`,
    codeExampleWalkthrough: [
      'Links each chunk back to its document title using `doc_id` (just like a SQL `JOIN`).',
      'Builds a clean JSON-style dictionary ready to send to an AI model.',
    ],
    practice: {
      title: 'Join Only Document #101',
      prompt:
        'Filter `chunks` so only `doc_id == 101` prints alongside its document title from `docs`.',
      starterCode: `docs = {101: "LLM Basics", 102: "Agents"}
chunks = [
    {"doc_id": 101, "text": "Tokens are word pieces."},
    {"doc_id": 102, "text": "Agents use tools."},
]

for c in chunks:
    if c["doc_id"] == 101:
        title = docs[c["doc_id"]]
        print(f"Prompt context ({title}): {c['text']}")`,
      hint: 'Check `if c["doc_id"] == 101:` before printing.',
      solutionCode: `docs = {101: "LLM Basics", 102: "Agents"}
chunks = [
    {"doc_id": 101, "text": "Tokens are word pieces."},
    {"doc_id": 102, "text": "Agents use tools."},
]

for c in chunks:
    if c["doc_id"] == 101:
        title = docs[c["doc_id"]]
        print(f"Prompt context ({title}): {c['text']}")`,
      expectedOutputContains: ['Prompt context (LLM Basics)', 'Tokens are word pieces.'],
      verifyNote: 'Should print only the matched doc 101 line.',
    },
    animationKind: 'sql-http-stream',
    animationTitle: 'Watch Streaming vs Waiting',
    animationCaption: 'Click "Run Stream Demo" to see why streaming feels instant compared to waiting.',
    quiz: [
      {
        id: 'd5-q1',
        prompt: 'What does `JOIN` do in SQL?',
        options: ['Deletes rows', 'Connects two tables together using a matching ID column', 'Encrypts passwords', 'Creates CSS'],
        correctIndex: 1,
        explanation: '`JOIN` lets you pull linked info from two tables (like chunks + their document titles) at once.',
        conceptTag: 'SQL JOIN',
      },
      {
        id: 'd5-q2',
        prompt: 'Why add a database `INDEX` on `user_id`?',
        options: ['Makes words uppercase', 'Makes lookups super fast without checking every single row', 'Fixes typos', 'Makes embeddings'],
        correctIndex: 1,
        explanation: 'Just like a book’s index at the back, an `INDEX` jumps straight to matching rows.',
        conceptTag: 'SQL INDEX',
      },
      {
        id: 'd5-q3',
        prompt: 'Which SQL word filters rows to only the ones you want?',
        options: ['SELECT', 'WHERE', 'INSERT', 'CREATE'],
        correctIndex: 1,
        explanation: '`WHERE` sets the filter rule (e.g., `WHERE doc_id = 101`).',
        conceptTag: 'SQL WHERE',
      },
      {
        id: 'd5-q4',
        prompt: 'Where should your LLM API key be stored?',
        options: ['Pasted inside `main.py`', 'In a private server `.env` variable', 'Inside public HTML', 'In a Git commit message'],
        correctIndex: 1,
        explanation: 'Environment variables keep your key out of source code.',
        conceptTag: 'API Keys',
      },
      {
        id: 'd5-q5',
        prompt: 'What does `SELECT title FROM docs LIMIT 5;` do?',
        options: ['Deletes 5 docs', 'Shows just the `title` column for up to 5 docs', 'Updates 5 tables', 'Restarts Postgres'],
        correctIndex: 1,
        explanation: '`SELECT` picks columns and `LIMIT 5` caps how many rows come back.',
        conceptTag: 'SQL SELECT',
      },
      {
        id: 'd5-q6',
        prompt: 'Why is Postgres great for AI Engineers?',
        options: ['It stores normal app data AND AI vectors (`pgvector`) in one place', 'It is a browser', 'It replaces Python', 'It draws animations'],
        correctIndex: 0,
        explanation: 'One Postgres database can handle logins, documents, and AI vector search together.',
        conceptTag: 'Postgres',
      },
      {
        id: 'd5-q7',
        prompt: 'What is the very first AI milestone before jumping into complex apps?',
        options: ['Train a huge model from scratch', 'Send one prompt from Python using an API key and print the reply', 'Buy 10 GPUs', 'Build Kubernetes'],
        correctIndex: 1,
        explanation: 'Start simple: send one prompt and print one reply!',
        conceptTag: 'First AI Call',
      },
      {
        id: 'd5-q8',
        prompt: 'In `chunks` pointing to `docs(id)`, what do we call `doc_id`?',
        options: ['A foreign key', 'A font', 'A token', 'A loop'],
        correctIndex: 0,
        explanation: 'A foreign key stores an ID pointing to a row in another table.',
        conceptTag: 'Foreign Keys',
      },
      {
        id: 'd5-q9',
        prompt: 'What data format do AI APIs speak over the internet?',
        options: ['BMP pictures', 'JSON (key-value text)', 'WAV audio only', 'Excel files'],
        correctIndex: 1,
        explanation: 'JSON is the universal key-value language of modern APIs.',
        conceptTag: 'JSON',
      },
      {
        id: 'd5-q10',
        prompt: 'Why not put an `INDEX` on every single column?',
        options: ['Nothing happens', 'Saving new rows gets slower because every index must also be updated', 'Reads stop', 'SQL disappears'],
        correctIndex: 1,
        explanation: 'Index only the columns you actually filter or join on often.',
        conceptTag: 'Index Trade-offs',
      },
    ],
  },
  {
    id: 'day-06-backend-base',
    day: 6,
    phaseId: 'phase-0',
    areaId: 'backend',
    phaseBadge: 'Phase 0 · Backend 01–10',
    title: 'How AI Apps Talk Behind the Scenes',
    subtitle: 'Learn APIs, HTTP codes (`200`, `401`, `429`), `async`, live streaming (SSE), logins, and safe DB saves.',
    estimatedMinutes: 25,
    conceptIds: [
      'api-01', 'api-02', 'api-03', 'api-04', 'api-05',
      'api-06', 'api-07', 'api-08', 'api-09', 'api-10',
    ],
    beginnerAnalogy:
      'Your frontend screen is the dining table; your **Backend API** is the kitchen. HTTP codes are quick kitchen notes (`200` = order ready, `401` = show your pass, `429` = slow down!). **SSE Streaming** brings each word to your table as soon as it’s cooked instead of making you wait at the end.',
    plainEnglishExplanation: [
      'Web apps talk via **REST APIs** (`GET` reads, `POST` sends/creates) and reply with **HTTP Status Codes**: `200` OK, `201` Created, `400` Bad Input, `401` Not Logged In, `404` Missing, `429` Too Many Requests, `500` Server Bug.',
      'Because AI takes a few seconds to think, backends use `async/await` so one slow AI reply does not freeze other users, and **SSE Streaming** (or two-way **WebSockets** for voice) so words appear live.',
      'Users prove who they are with **JWT** tokens or **OAuth 2.0** ("Login with Google"), and **ACID Transactions** make sure multi-step database saves either all succeed together or safely undo on error.',
    ],
    keyTakeaways: [
      'Know `200` (OK), `401` (Unauthorized), `404` (Not Found), `429` (Rate Limit), `500` (Server Error).',
      '`async` + SSE streaming makes AI chat feel snappy and keeps the server free for other users.',
      'ACID transactions prevent half-saved broken records.',
    ],
    commonMistake:
      'Waiting for the entire AI answer before sending anything to the user — streaming makes a 5-second answer feel instant.',
    codeExampleTitle: 'Simple API Gatekeeper & Token Streamer',
    codeExample: `def handle_request(method, path, has_token, remaining_quota):
    if not has_token:
        return 401, "Unauthorized: missing JWT"
    if remaining_quota <= 0:
        return 429, "Too Many Requests: rate limit hit"
    if method == "POST" and path == "/api/chat":
        tokens = ["Hello", " from", " SSE", " stream!"]
        return 200, tokens
    return 404, "Not Found"

status, body = handle_request("POST", "/api/chat", True, 5)
print("HTTP Status:", status)
if status == 200:
    for chunk in body:
        print("data:", chunk)`,
    codeExampleWalkthrough: [
      'Checks login (`401`) and quota (`429`) before answering.',
      'Prints each word chunk one by one just like a real SSE stream.',
    ],
    practice: {
      title: 'Translate HTTP Numbers to Plain Labels',
      prompt:
        'Run `classify_status(code)` so `200`/`201` -> `"success"`, `401` -> `"unauthorized"`, `429` -> `"rate_limited"`, and `500` -> `"server_error"`.',
      starterCode: `def classify_status(code):
    if code == 200 or code == 201:
        return "success"
    elif code == 401:
        return "unauthorized"
    elif code == 429:
        return "rate_limited"
    elif code == 500:
        return "server_error"
    return "other"

for c in [201, 401, 429, 500]:
    print(c, "->", classify_status(c))`,
      hint: 'Each `if` / `elif` matches one HTTP status code.',
      solutionCode: `def classify_status(code):
    if code == 200 or code == 201:
        return "success"
    elif code == 401:
        return "unauthorized"
    elif code == 429:
        return "rate_limited"
    elif code == 500:
        return "server_error"
    return "other"

for c in [201, 401, 429, 500]:
    print(c, "->", classify_status(c))`,
      expectedOutputContains: ['201 -> success', '401 -> unauthorized', '429 -> rate_limited', '500 -> server_error'],
      verifyNote: 'Each status code should map cleanly to its label.',
    },
    animationKind: 'sql-http-stream',
    animationTitle: 'SSE Streaming vs Waiting',
    animationCaption: 'Compare watching words stream live vs staring at a loading spinner.',
    quiz: [
      {
        id: 'd6-q1',
        prompt: 'Which HTTP status code means "slow down, too many requests"?',
        options: ['201', '401', '404', '429'],
        correctIndex: 3,
        explanation: '`429 Too Many Requests` tells the caller they hit a rate limit.',
        conceptTag: 'HTTP 429',
      },
      {
        id: 'd6-q2',
        prompt: 'Why do chat apps use SSE (Server-Sent Events)?',
        options: ['To push AI words live as they are generated so the user does not wait', 'To replace databases', 'To shrink videos', 'For Git'],
        correctIndex: 0,
        explanation: 'SSE streams tokens piece-by-piece over one standard HTTP connection.',
        conceptTag: 'SSE Streaming',
      },
      {
        id: 'd6-q3',
        prompt: 'When do you need WebSockets instead of SSE?',
        options: ['Static pages', 'Two-way live connections like real-time voice or live collaboration', 'One SQL query', '`.gitignore`'],
        correctIndex: 1,
        explanation: 'WebSockets allow simultaneous two-way live messaging.',
        conceptTag: 'WebSockets',
      },
      {
        id: 'd6-q4',
        prompt: 'What does `async / await` help your server do?',
        options: ['Serve many users at once instead of freezing while waiting on a slow AI call', 'Train models on CPU', 'Encrypt keys', 'Draw CSS'],
        correctIndex: 0,
        explanation: 'While one request waits on an external AI API, async lets the server handle other users.',
        conceptTag: 'Async & Await',
      },
      {
        id: 'd6-q5',
        prompt: 'What is a JWT?',
        options: ['A token counter', 'A signed pass proving who the logged-in user is on every request', 'A SQL index', 'A Docker file'],
        correctIndex: 1,
        explanation: 'The backend verifies the signed JWT so users stay authenticated safely.',
        conceptTag: 'JWT',
      },
      {
        id: 'd6-q6',
        prompt: 'What does OAuth 2.0 allow?',
        options: ['SQL joins', '"Login with Google" without sharing your Google password with the app', 'CSS styling', 'Quantization'],
        correctIndex: 1,
        explanation: 'OAuth lets trusted providers verify you and grant scoped access.',
        conceptTag: 'OAuth 2.0',
      },
      {
        id: 'd6-q7',
        prompt: 'What does `400 Bad Request` mean?',
        options: ['Server crashed', 'The caller sent invalid or missing input', 'Item created', 'Page moved'],
        correctIndex: 1,
        explanation: '`400` means invalid client input; `500` means server error.',
        conceptTag: 'HTTP 400 vs 500',
      },
      {
        id: 'd6-q8',
        prompt: 'What do ACID transactions guarantee?',
        options: ['Multi-step database writes either all succeed together or all undo cleanly', '1ms replies', 'Zero hallucinations', 'Free GPUs'],
        correctIndex: 0,
        explanation: 'Transactions protect data from ending up half-saved if a crash happens mid-way.',
        conceptTag: 'ACID',
      },
      {
        id: 'd6-q9',
        prompt: 'Which HTTP method do you use to send a new prompt to `/api/chat`?',
        options: ['POST', 'DELETE', 'CSS', 'HEAD'],
        correctIndex: 0,
        explanation: '`GET` fetches existing data; `POST` sends new input to create or process something.',
        conceptTag: 'REST APIs',
      },
      {
        id: 'd6-q10',
        prompt: 'When should you pick SQL over NoSQL?',
        options: ['When data has clear relationships, joins, and needs strict reliability', 'Never', 'Only for MP4s', 'SQL cannot store text'],
        correctIndex: 0,
        explanation: 'SQL shines for structured tables, joins, and ACID guarantees.',
        conceptTag: 'SQL vs NoSQL',
      },
    ],
  },
];
