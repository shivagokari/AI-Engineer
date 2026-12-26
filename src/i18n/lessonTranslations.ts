export interface QuizQuestionTenglish {
  prompt: string;
  options: string[];
  explanation: string;
}

export interface LessonTenglishContent {
  phaseBadge: string;
  title: string;
  subtitle: string;
  beginnerAnalogy: string;
  plainEnglishExplanation: string[];
  keyTakeaways: string[];
  commonMistake: string;
  codeExampleTitle: string;
  codeExampleWalkthrough: string[];
  practiceTitle: string;
  practicePrompt: string;
  practiceHint: string;
  animationTitle: string;
  animationCaption: string;
  quizTranslations?: QuizQuestionTenglish[];
}

export const LESSON_TENGLISH: Record<string, LessonTenglishContent> = {
  'day-01-python-zero': {
    phaseBadge: 'Step 1 · Basics',
    title: 'Mee Modati Python Lesson (Variables & Print)',
    subtitle: 'Epudu coding cheyyaleda? Parledu! 10 nimishallo values save cheyadam inka screen meeda print cheyadam nerchukundam.',
    beginnerAnalogy:
      'Phone lo contact save chesinatte: `"Alex"` ni `my_name` lo save cheste (`my_name = "Alex"`), prathi sari peru type cheyyakunda `my_name` vaadukovachu — AI prompts lo user peru pettataniki kuda ide vaadataru!',
    plainEnglishExplanation: [
      '**Variable** ante oka value ni peru petti save cheyyadam (`my_name = "Alex"`). Clean names ki `snake_case` (chinna letters madhya `_`, spaces/hyphens vaddu, number tho start cheyyoddu) vadatam. `=` saves the right value into the left name.',
      'Python lo 4 simple types unnayi (edi ye type oo `type(42)` tho chudachu): **Text / String (`str`)** single `\'...\'` or double `"..."` quotes lo; **Whole number (`int`)** `42`; **Decimal (`float`)** `0.7`; **Yes/No (`bool`)** capital `True` or `False` (quotes pettoddhu!).',
      'Screen meeda chupinchataniki `print(...)` vadatam. Quotes mundu `f` pedithe (**f-string**), `{my_name}` leda `{2 + 3}` place lo answer automatic ga vastundi. `#` tho start ayye lines manakosam notes (**comments**) — Python avi ignore chestundi.',
    ],
    keyTakeaways: [
      '4 types: `str` ("hello"), `int` (42), `float` (0.7), `bool` (True / False — capital, quotes vaddu). `type(...)` tho check cheyachu.',
      'Clean `snake_case` peru (`my_name`), `#` notes/comments, inka `f"Hi {my_name}!"` f-string vadandi.',
      'Words ki quotes marchipothe (`print(pizza)`), Python `NameError` chupistundi!',
    ],
    commonMistake:
      'Words ki quotes marchipovadam (`print(pizza)` -> `NameError`), leda `print("Hi {my_name}")` lo `f` marchipovadam (appudu `{my_name}` brackets alage print avuthayi).',
    codeExampleTitle: 'Simple Example (5 Lines)',
    codeExampleWalkthrough: [
      'Line 1: `my_name` lo `"Alex"` save chestundi.',
      'Line 2: `lessons_today` lo `1` save chestundi.',
      'Line 3: `excited` lo `True` pettindi.',
      'Lines 5–6: Save chesina values ni screen meeda print chestundi.',
    ],
    practiceTitle: 'Mee Peru Tho Python Greeting Print Cheyyandi',
    practicePrompt:
      'Box 1 lo code chusi Box 2 lo type cheyandi — `"Alex"` badulu mee peru kuda rayachu!',
    practiceHint: 'Quotes `"..."` inka `print(f"...")` lo `f` unchandi.',
    animationTitle: 'Right Way vs Mistake Example',
    animationCaption: 'Option click chesi code inka output chudandi.',
    quizTranslations: [
      {
        prompt: '`my_name = "Alex"` lo `=` symbol em chestundi?',
        options: [
          'Rendu values equal aa ani check chestundi',
          '`"Alex"` ni `my_name` ane variable lo save chestundi',
          '`my_name` ni delete chestundi',
          'Email pampistundi',
        ],
        explanation: 'Single `=` right side unna value ni left side variable lo save chestundi.',
      },
      {
        prompt: 'Python lo text (`str`) save cheyataniki correct line edi?',
        options: ['topic = AI', 'topic = "AI"', 'topic == AI', 'text topic = AI'],
        explanation: 'Text/words ki eppudu quotes (`"AI"` leda `\'AI\'`) pettali.',
      },
      {
        prompt: 'Decimal point unna number `0.7` ye data type?',
        options: ['Whole number (`int`)', 'Yes/No switch (`bool`)', 'Decimal number (`float`)', 'Text (`str`)'],
        explanation: 'Decimal numbers (`0.7`) ni `float` antaru; whole numbers (`7`) ni `int` antaru.',
      },
      {
        prompt: '`print(f"Stars: {2 + 3}")` run chesthe screen meeda em print avuthundi?',
        options: ['Stars: {2 + 3}', 'Stars: 5', 'f"Stars: 5"', 'Error'],
        explanation: 'Quotes mundu `f` (f-string) undi kabatti `{2 + 3}` solve ayyi `Stars: 5` print avuthundi.',
      },
      {
        prompt: 'Python (`snake_case`) prakaram cleanest variable peru edi?',
        options: ['1st_name', 'my-name', 'my_name', 'my name'],
        explanation: 'Small letters madhya underscore (`my_name`) best. Spaces, hyphens, or number start vaddu.',
      },
      {
        prompt: 'Yes / No (`bool`) values Python lo ela rastaru?',
        options: ['"true" and "false"', 'yes and no', 'True and False', '1 and 2'],
        explanation: 'Capital `True` inka `False` (quotes lekunda!) vaadali.',
      },
      {
        prompt: '`pizza` save cheyyakunda `print(pizza)` run chesthe em avuthundi?',
        options: [
          'pizza ani print avuthundi',
          'NameError vastundi — endukante `pizza` mundu save cheyyaledu',
          'Food order avuthundi',
          '0 print avuthundi',
        ],
        explanation: 'Quotes lekapothe Python variable vethukuthundi — dorakakapothe `NameError` vastundi.',
      },
      {
        prompt: 'AI Engineers `f"..."` (f-strings) ekkuva enduku vadataru?',
        options: [
          'Wi-Fi fast avvataniki',
          'User question ni AI prompt template lo easy ga insert cheyataniki',
          'Passwords hide cheyataniki',
          'Photos draw cheyataniki',
        ],
        explanation: 'Instructions inka user input ni oka prompt lo kalapadaniki `f"..."` chala easy.',
      },
      {
        prompt: '`type(42)` run chesthe em cheptundi?',
        options: ["Adi text ('str')", "Adi decimal ('float')", "Adi whole number ('int')", "Adi switch ('bool')"],
        explanation: '`42` lo decimal ledu kabatti Python danni integer (`int`) antundi.',
      },
      {
        prompt: 'Line start lo `# note for me` pedithe em avuthundi?',
        options: [
          '`# note for me` print avuthundi',
          'Idi manakosam comment — Python run chesinappudu danni ignore chestundi',
          'Code crash avuthundi',
          'File delete avuthundi',
        ],
        explanation: '`#` tho start ayye lines human notes (comments) — Python vatini skip chestundi.',
      },
    ],
  },
  'day-02-python-flow': {
    phaseBadge: 'Step 2 · Decisions & Loops',
    title: 'Decisions Teesukovadam & Repeat Cheyyadam (if / for / while)',
    subtitle: 'Computer ki "Idi jarigithe adi cheyi" (`if/else`) inka "Malli malli cheyi" (`for/while`) nerpinchandi.',
    beginnerAnalogy:
      '`if / else` ante intlo nunchi bayataki velle mundu varsham check chesinatte: "IF varsham padutunte umbrella teesuko; ELSE sunglasses pettuko!" `for` loop ante prathi item meeda okkokkati check cheyyadam.',
    plainEnglishExplanation: [
      'Python lo `if`, `elif`, `else`, `for`, `while` lines chivara colon `:` petti, kinda lines ni **4 spaces** right ki jarapali (**indentation**). Equal aa ani check cheyataniki `==`, greater/equal ki `>=`, rendu True kavali ante `and` vadatam.',
      '`for` loop okko item meeda tiruguthundi: `range(4)` iste `0, 1, 2, 3` (4 sarlu) vastundi, leda bracketed words list `["llm", "rag", "eval"]` meeda tiruguthundi (`len("RAG")` count cheptundi).',
      '`while` loop oka condition True unnantha sepu repeat chestundi. Loop lopala `step += 1` (ante `step` ki +1 add cheyi) petti `max_steps` limit pettali — lekapothe AI loop aagakunda tirugutune untundi!',
    ],
    keyTakeaways: [
      '`if`, `elif`, `else`, `for`, `while` chivara `:` petti kinda 4 spaces indent cheyandi.',
      '`==` equal check (`and` ante rendu True); `range(4)` ante `0, 1, 2, 3`.',
      '`step += 1` ante +1 penchadam — `while` loop safe ga aagataniki idi compulsory!',
    ],
    commonMistake:
      '`if score >= 70:` chivara colon `:` marchipovadam, leda `while` loop lo `step += 1` rayakunda infinite loop cheyyadam.',
    codeExampleTitle: 'Question Size Batti Fast AI / Smart AI Selection',
    codeExampleWalkthrough: [
      'Line 1: 3 sample questions list chestundi.',
      'Line 3: `for` loop okko question ni `q` loki teesukuntundi.',
      'Lines 4–9: Length (`len(q)`) check chesi route chestundi.',
    ],
    practiceTitle: '3 Safe Steps Loop Run Cheyandi',
    practicePrompt:
      'Loop lopala `step += 1` type chesi 1 nunchi 3 varaku safe ga run cheyandi!',
    practiceHint: '`step += 1` adds 1 to `step` each round so it stops cleanly.',
    animationTitle: 'If & Loop Right vs Mistake Example',
    animationCaption: 'Option click chesi code inka output chudandi.',
    quizTranslations: [
      {
        prompt: '`if` block lo ye lines unnayo Python ki ela telustundi?',
        options: ['`{ }` pedithe', '`;` pedithe', '`:` tarvata kinda lines ni 4 spaces right ki jaripithe (indentation)', '`end if` raste'],
        explanation: 'Python lo colon `:` inka 4 spaces indentation tho block groups chestaru.',
      },
      {
        prompt: '"score 70 or ekkuva unda?" ani Python lo ela check chestaru?',
        options: ['score => 70', 'score >= 70', 'score == 70', 'score = 70'],
        explanation: '`>=` ante greater than or equal to.',
      },
      {
        prompt: '`for i in range(4):` enni sarlu run avuthundi?',
        options: ['3 sarlu', '4 sarlu (0, 1, 2, 3)', '5 sarlu', 'Aagakunda'],
        explanation: '`range(4)` lo 4 numbers untayi: `0, 1, 2, 3`.',
      },
      {
        prompt: '`while step <= 3:` lopala `step += 1` marchipothe em avuthundi?',
        options: ['Python automatic ga +1 chestundi', '1 sari run ayyi aaguthundi', '`step` 1 lone undi infinite loop avuthundi!', '`else` ki jump avuthundi'],
        explanation: '`step` peragakapothe `step <= 3` eppudu True ga ne untundi.',
      },
      {
        prompt: '`elif` eppudu run avuthundi?',
        options: ['Eppudu run avuthundi', 'Paina `if` False ayyi `elif` True aithe ne', 'Loops tarvata', 'Errors appudu'],
        explanation: '`elif` ante "paina `if` fail aithe, idi check cheyi".',
      },
      {
        prompt: 'Rendu checks (`has_key` AND `is_active`) True kavali ante ye word vadali?',
        options: ['or', 'and', 'not', '!='],
        explanation: '`and` vadithe rendu sides True aithe ne True vastundi.',
      },
      {
        prompt: '`len("RAG")` entha value istundi?',
        options: ['2', '3', '4', 'Error'],
        explanation: '`"RAG"` lo 3 letters unnayi kabatti `len("RAG")` = `3`.',
      },
      {
        prompt: 'AI Agents lo `max_steps` limit enduku pettali?',
        options: ['Text bold cheyataniki', 'Agent confuse ayyi paid APIs ni aagakunda call cheyyakunda aapataniki', 'Files delete cheyataniki', 'Fonts fast cheyataniki'],
        explanation: 'Step limit pettadam valla money & server rendu safe ga untayi.',
      },
      {
        prompt: '`for word in ["llm", "rag", "eval"]:` lo 2nd round lo `word` value enti?',
        options: ['"llm"', '"rag"', '"eval"', '1'],
        explanation: 'List lo items order prakaram vastayi: 1st `"llm"`, 2nd `"rag"`, 3rd `"eval"`.',
      },
      {
        prompt: '`role` value `"system"` ki equal aa ani check chese correct line edi?',
        options: ['if role = "system":', 'if role == "system":', 'if role === "system":', 'if role is "system"'],
        explanation: 'Equal check ki double `==` vadali.',
      },
    ],
  },
  'day-03-python-data-functions': {
    phaseBadge: 'Step 3 · Lists, Dicts & Functions',
    title: 'Data Ni Neat Ga Pack Cheyyadam & Reusable Recipes (`def`)',
    subtitle: 'Lists `[...]`, Dictionaries `{...}`, inka Functions (`def`) tho clean code rayandi.',
    beginnerAnalogy:
      '**List** (`["paalu", "gudlu"]`) ante oka order lo unna shopping list. **Dictionary** (`{"name": "Sam", "score": 95}`) ante phone contact card — label peru tho vethakachu. **Function** (`def`) ante mixer lo saved button — prathi sari 5 buttons nokkakunda oka button nokkithe chalu!',
    plainEnglishExplanation: [
      'AI chat APIs anni messages ni **list of dictionaries** laaga pampistayi: `[{"role": "user", "content": "Hi!"}]`. Idi ardham aithe AI APIs chala easy!',
      'Dictionary nunchi value teesukunnappudu `msg.get("content", "")` vadandi — aa label lekapoyina program crash avvadu.',
      'Malli malli vaade logic ni `def recipe(input):` ani function lo petti, chivara `return answer` tho result bayataki pampandi.',
    ],
    keyTakeaways: [
      'Lists `0` nunchi count chestayi: `items[0]` ante 1st item, `items[-1]` ante last item.',
      'Safe ga dictionary chadavataniki `.get("key", fallback)` vadandi.',
      '`return` value ni caller ki tirigi istundi; `print` kevalam screen meeda chupistundi.',
    ],
    commonMistake:
      'Function chivara `return` pettakunda `print` matrame vadadam — appudu `x = my_func()` lo `None` (empty) vastundi.',
    codeExampleTitle: 'Chat Messages Cost Count Chese Chinna Function',
    codeExampleWalkthrough: [
      'Lines 1–6: `estimate_cost` ane reusable function tayaru chestundi.',
      'Line 4: `.get("content", "")` tho crash avvakunda text teestundi.',
      'Line 6: Rounded answer ni `return` chesi line 12 ki istundi.',
    ],
    practiceTitle: 'Chat Message Ni Format Cheyandi',
    practicePrompt:
      'Dictionary `{"role": "assistant", "content": "..."}` ni `[assistant] ...` laaga print chese function run cheyandi.',
    practiceHint: '`[assistant]` inka `Tokens are word pieces.` output lo unnayani check chesukondi.',
    animationTitle: 'Function Lopala Data Ela Vellindo & Tirigi Vachindo Chudandi',
    animationCaption: 'Safe `.get()` vs Crash `KeyError` click chesi lopala difference chudandi.',
  },
  'day-04-classes-git': {
    phaseBadge: 'Step 4 · Clean Setup & GitHub',
    title: 'Classes, Virtual Environments (venv) & GitHub',
    subtitle: 'Projects okatitho okati clash avvakunda `venv` vaadadam, inka GitHub lo code save cheyadam nerchukondi.',
    beginnerAnalogy:
      '`venv` ante prathi school subject ki separate bag ivvadam — math books art supplies lo kalavavu! **Git** ante video game lo "Save Checkpoint" button — eppudaina bug vaste 1 second lo mundu state ki vellipovachu.',
    plainEnglishExplanation: [
      '**Class** ante oka cookie-cutter blueprint — data inka functions ni oka object lo kalipi unchuthundi.',
      '`pip install` chese mundu project folder lo `python -m venv .venv` tho clean environment cheyandi, appudu packages clash avvavu.',
      '**Git & GitHub** tho changes save (`commit`), side copy lo test (`branch`), inka review (`pull request`) cheyandi. `.env` (API keys) eppudu `.gitignore` lo pettali!',
    ],
    keyTakeaways: [
      'Prathi kottha project ki fresh `.venv` create chesi `pip install` cheyandi.',
      'Working code (`main`) ni disturb cheyyakunda `branch` lo kottha features try cheyandi.',
      '`.env` secrets ni eppudu GitHub ki push cheyyakandi — `.gitignore` lo add cheyandi.',
    ],
    commonMistake:
      '`.env` file lo API key petti `.gitignore` lo add cheyyakunda GitHub ki push cheyyadam!',
    codeExampleTitle: 'Token Budget Guard (Blueprint Pattern)',
    codeExampleWalkthrough: [
      'Budget limit inka spent tokens ni dictionary lo track chestundi.',
      'Limit daate mundu `False` return chesi extra kharchu aaputhundi.',
    ],
    practiceTitle: 'Secret Files GitHub Ki Vellakunda Aapandi',
    practicePrompt:
      '`.env` leda `.venv` unte `"BLOCKED"`, clean files unte `"SAFE"` return chese function run chesi test cheyandi.',
    practiceHint: '`name == ".env" or name == ".venv"` check block chestundi.',
    animationTitle: 'Git Branch, Commit & Secret Guard Flow',
    animationCaption: '`.env` commit chesthe em avuthundo vs `.gitignore` pettithe em avuthundo chudandi!',
  },
  'day-05-sql-first-llm': {
    phaseBadge: 'Step 5 · Database & First AI Call',
    title: 'Simple SQL & Mee Modati AI API Call',
    subtitle: 'Tables nunchi data vethakadam (`SELECT`, `JOIN`, `INDEX`) inka Python nunchi modati sari AI ki prompt pampadam.',
    beginnerAnalogy:
      'SQL ante super-fast librarian ni adiginatlu: "`SELECT` titles `WHERE` topic = AI, venaka unna `INDEX` page chusi fast ga ivvu!" AI API call ante internet dwara oka chinna JSON chit pampi reply teesukovadam.',
    plainEnglishExplanation: [
      'AI apps users ni, docs ni **Postgres** (SQL database) lo save chestayi. `SELECT` columns teestundi, `WHERE` filter chestundi, `JOIN` rendu tables kaluputhundi, `INDEX` search ni lightning fast chestundi.',
      'Python nunchi AI call cheyataniki: API key ni `.env` lo pettandi, prompt JSON pampandi, reply `print` cheyandi!',
    ],
    keyTakeaways: [
      '`JOIN` rendu tables ni ID dwara kaluputhundi; `INDEX` search speed penchuthundi.',
      'Postgres okkate normal data + AI vectors (`pgvector`) rendu store cheyyagaladu.',
      'API key eppudu `.env` lo undali — Python code lo direct ga rayakandi.',
    ],
    commonMistake:
      'Code lo direct ga `api_key = "AIza..."` ani rasi GitHub lo pettadam — seconds lo key hack avuthundi!',
    codeExampleTitle: 'Rendu Tables Join Cheyyadam & AI Request Ready Cheyyadam',
    codeExampleWalkthrough: [
      'Prathi chunk ni daani `doc_id` tho document title ki match chestundi (SQL `JOIN` laaga).',
      'AI model ki pampadaniki clean JSON dictionary ready chestundi.',
    ],
    practiceTitle: 'Document #101 Chunks Matrame Join Cheyandi',
    practicePrompt:
      '`doc_id == 101` unna chunk matrame filter chesi daani title tho kalipi print cheyandi.',
    practiceHint: '`if c["doc_id"] == 101:` check petti print cheyandi.',
    animationTitle: 'SSE Streaming vs Waiting Lopala Em Jaruguthundi?',
    animationCaption: 'Streaming mode vs Blocking mode click chesi user screen meeda words ela vastayo chudandi!',
  },
  'day-06-backend-base': {
    phaseBadge: 'Phase 0 · Backend 01–10',
    title: 'AI Apps Venaka Server Ela Pani Chestundi?',
    subtitle: 'REST APIs, HTTP codes (`200`, `401`, `429`), `async`, live SSE streaming, logins, inka safe DB saves.',
    beginnerAnalogy:
      'Mee screen restaurant table laantidi; **Backend Server** kitchen laantidi! HTTP codes ante kitchen slips (`200` = ready, `401` = pass chupinchu, `429` = queue ekkuvaindi aagu!). **SSE Streaming** ante vanta mottam ayye varaku aagakunda okko mukka ventane table ki pampadam.',
    plainEnglishExplanation: [
      'Apps **REST APIs** (`GET` read, `POST` send) dwara matladukuntayi. Status codes: `200` OK, `201` Created, `400` Wrong Input, `401` Login Ledu, `404` Ledu, `429` Rate Limit, `500` Server Bug.',
      'AI reply ki konni seconds paduthundi kabatti `async/await` vadithe vere users freeze avvaru. **SSE Streaming** words ni live ga push chestundi; voice ki **WebSockets** vadatam.',
      'Users login check cheyataniki **JWT** leda **OAuth 2.0**, data safety kosam **ACID Transactions** vadatam.',
    ],
    keyTakeaways: [
      '`200`, `401`, `404`, `429`, `500` codes ardam chesukunte debugging chala easy.',
      '`async` + SSE streaming tho AI chat super fast ga anipistundi.',
      'ACID transactions valla half-saved data corruption jaragadu.',
    ],
    commonMistake:
      'Mottam AI answer vache varaku user ni loading spinner chupinchi wait cheyyinchadam — SSE streaming vadandi!',
    codeExampleTitle: 'API Gatekeeper (Login & Quota Check + Stream)',
    codeExampleWalkthrough: [
      'First token (`401`) inka quota (`429`) check chestundi.',
      'Valid unte tokens ni okkokkati SSE stream laaga pampistundi.',
    ],
    practiceTitle: 'HTTP Numbers Ni Meaning Ki Map Cheyandi',
    practicePrompt:
      '`201`, `401`, `429`, `500` numbers ni `"success"`, `"unauthorized"`, `"rate_limited"`, `"server_error"` ki map chesi run cheyandi.',
    practiceHint: '`if` / `elif` prathi status code ni correct text ki match chestundi.',
    animationTitle: 'SSE Streaming vs Blocking Server Timeline',
    animationCaption: 'Rendu modes click chesi user ki first word eppudu kanipistundo chudandi.',
  },
  'day-07-llm-base': {
    phaseBadge: 'Phase 1 · LLM 01–10',
    title: 'LLM Lopala Ela Alochistundi? (Tokens, Attention & Prompts)',
    subtitle: 'AI text ni mukkalu (`tokens`) ga ela cut chestundi, meaning ela ardam chesukuntundi, inka prompts ela rayali?',
    beginnerAnalogy:
      'LLM oka super-fast reader laantidi — adi text ni chinna word pieces (**Tokens**) ga cut chesi chaduvuthundi. **Self-Attention** ante oka sentence lo `"bank"` ane word pakkana `"river"` unda `"money"` unda ani chusi meaning telusukovadam!',
    plainEnglishExplanation: [
      'AI models words ni **Tokens** (~4 letters) ga cut chestayi. Model **Context Window** (oka call lo max length) inka price rendu tokens lo lekka vestaru.',
      'Transformer lopala **Self-Attention** tokens madhya connection chustundi; **KV Cache** patha tokens calculation ni save chesi next word ni super fast ga generate chestundi.',
      '**Temperature** (`0.1` strict/factual, `0.9` creative), **System Prompt** (rules), **Few-shot** (2–5 examples), inka **Chain of Thought** (step-by-step alochinchu ani adagadam) tho AI ni control chestam.',
    ],
    keyTakeaways: [
      'Tokens = context limit + latency + dabbulu. Pedda prompts ni track cheyandi.',
      'KV Cache lekapothe prathi kottha word ki mottam prompt malli calculate cheyyalsi vastundi.',
      'Strict JSON/coding ki low temperature (`0.1`) + System Prompt + examples vadandi.',
    ],
    commonMistake:
      'Strict facts kavalsina daggara high temperature (`0.9`) petti AI ni random ga matladanivvadam.',
    codeExampleTitle: 'Token Counter & Temperature Rule',
    codeExampleWalkthrough: [
      'Words count batti approximate tokens calculate chestundi.',
      'System prompt inka user prompt tokens kalipi total chupistundi.',
    ],
    practiceTitle: 'Context Window Fit Check Cheyandi',
    practicePrompt:
      'Input tokens + Output tokens kalipi `4096` window lo fit avuthాయో ledo check chese function run cheyandi.',
    practiceHint: 'Window limit lo input AND output rendu kalisi count avuthayi!',
    animationTitle: 'Live Token Splitter & Temperature Dial Simulator',
    animationCaption: 'Mee text type cheyandi, Temperature slider move chesi next-word chances ela marathayo chudandi!',
  },
  'day-08-llm-prod': {
    phaseBadge: 'Phase 1 · LLM 11–20 + Project',
    title: 'Production LLMs: JSON Outputs, Cost, LoRA & Quantization',
    subtitle: 'AI nunchi fixed JSON teesukovadam, dabbulu tagginchadam, hallucinations aapadam, inka open models.',
    beginnerAnalogy:
      '**Structured Outputs** ante AI ki blank paper kakunda oka strict form ivvadam — appudu mee code eppudu easy ga parse cheyyagaladu. **Quantization** ante pedda RAW photo ni neat JPEG ga shrink chesi chinna GPU lo fit cheyyadam!',
    plainEnglishExplanation: [
      'Production lo **Structured Outputs (JSON)** vadithe data format miss avvadu. **Prompt Caching** tho same starting prompt malli calculate cheyyakunda dabbulu save avuthayi.',
      '**Hallucinations** (abaddalu confidence tho cheppadam) tagginchadaniki retrieved proof ivvandi inka `"Naku teliyadu"` ani cheppe permission ivvandi.',
      'Open models (Llama, Qwen) own GPU lo run cheyataniki **LoRA/QLoRA** (chinna adapters train cheyadam), **Quantization** (4-bit/8-bit shrink), **Distillation** (pedda teacher nunchi chinna student model) vadatam.',
    ],
    keyTakeaways: [
      'Output tokens input tokens kanna 3–5× ekkuva cost avuthayi — short outputs design cheyandi.',
      'AI ki proof/citations inka "I don’t know" option iste hallucinations padipothayi.',
      'Area 01 Project: System prompt + streaming + JSON mode + live token/cost counter tho CLI chatbot cheyandi.',
    ],
    commonMistake:
      'Schema enforcement lekunda AI text ni direct ga `json.loads()` chesi app crash cheyyadam.',
    codeExampleTitle: 'Live Token + Cost Counter',
    codeExampleWalkthrough: [
      'Cached tokens ki discount rate, output tokens ki output rate vestundi.',
      'Prathi message exact USD cost return chestundi.',
    ],
    practiceTitle: 'Confidence Guard tho Structured Reply Check',
    practicePrompt:
      'Confidence `0.5` kanna takkuva unte `"I don\'t know"` chupinche safe guard run cheyandi.',
    practiceHint: '`reply_dict["confidence"] < 0.5` check low-confidence guess ni aaputhundi.',
    animationTitle: 'Token Pricing, Caching & Confidence Guard Lab',
    animationCaption: 'Low vs High Temperature inka token changes cost/answers ni ela marustayo chudandi.',
  },
  'day-09-rag-base': {
    phaseBadge: 'Phase 2 · RAG 01–10',
    title: 'RAG Basics: Mee Own Documents Nunchi AI Answers',
    subtitle: 'Embeddings, Cosine Similarity, Chunking, `pgvector`, Hybrid Search & Reranking.',
    beginnerAnalogy:
      '**Embedding** ante oka sentence meaning ni GPS coordinates ga marchadam — `"refund kavali"` inka `"money back policy"` oka chota pakka pakkane untayi! **Hybrid Search** meaning (vectors) + exact codes (BM25 keywords) rendu kalipi best answer teesukostundi.',
    plainEnglishExplanation: [
      'PDFs ni chinna **Chunks** (mukkalu) ga cut chesi **Embeddings** (numbers list) ga marchi Vector DB lo (Qdrant, Pinecone, leda Postgres **pgvector** + fast **HNSW Index**) save chestam.',
      '**Cosine Similarity** rendu vectors entha daggaraga unnayo (`1.0` = exact match) cheptundi. **Metadata Filtering** tho date/user batti filter chestam.',
      'Exact product codes/names miss avvakunda **BM25 Keyword Search** + Vector Search kalipi (**Hybrid Search**) tarvata **Reranker** tho top 3–5 best chunks select chestam.',
    ],
    keyTakeaways: [
      'Vectors meaning pattukuntayi; BM25 exact codes (`ERR_409`) pattukuntundi — Hybrid rendu kaluputhundi.',
      'User permissions leda date batti search time lo Metadata filter cheyandi.',
      'Top 20 results ni Rerank chesi best 3–5 chunks matrame LLM ki pampandi.',
    ],
    commonMistake:
      'Pedda 3,000-word chunks pettadam leda exact error codes kosam vector search okkate vaadadam.',
    codeExampleTitle: 'Cosine Similarity Check',
    codeExampleWalkthrough: [
      'Query vector tho Chunk A vs Chunk B similarity compare chestundi.',
      'Ekkuva score unna Chunk A mundu rank avuthundi.',
    ],
    practiceTitle: 'Hybrid Search RRF Score Calculate Cheyandi',
    practicePrompt:
      'Vector rank `2` inka BM25 rank `1` kalipi Reciprocal Rank Fusion (RRF) score compute cheyandi.',
    practiceHint: '`1 / (60 + vec_rank) + 1 / (60 + kw_rank)` exact hybrid score istundi.',
    animationTitle: 'Vector Only vs Hybrid Search Live Comparison',
    animationCaption: 'Meaning query vs Exact Error Code (`ERR_409`) click chesi rankings ela marathayo chudandi!',
  },
  'day-10-rag-prod': {
    phaseBadge: 'Phase 2 · RAG 11–20 + Project',
    title: 'Production RAG: HyDE, Citations, GraphRAG & Recall@k',
    subtitle: 'Retrieval quality ni penchandi inka `Recall@k`, `MRR`, `nDCG` tho measure cheyandi.',
    beginnerAnalogy:
      '**Parent-Child Chunking** ante book index card (chinna child chunk) chusi exact page dorikaka, motham page (parent section) AI ki ivvadam — appudu context cut avvadu!',
    plainEnglishExplanation: [
      'User vague queries ni **Query Rewriting** tho clear chestam; **HyDE** hypothetical answer embed chesi search chestundi; **Contextual Retrieval** prathi chunk ki doc position note add chestundi.',
      'Clean **Document Parsing** PDF tables sarigga teestundi; **Citations** exact source chunk link chupistayi; **GraphRAG** connect-the-dots questions solve chestundi; **Agentic RAG** avasaram batti multiple searches chestundi.',
      '**Recall@k** top `k` results lo correct chunks enni vachayo chustundi; **MRR / nDCG** best chunk #1 position lo unda leda ani score chestayi.',
    ],
    keyTakeaways: [
      'Clean PDF parsing chunk size tuning kanna ekkuva quality penchuthundi.',
      'Prathi change mundu/tarvata 30 test questions meeda Recall@5 measure cheyandi.',
      'Area 02 Project: Chat with your PDFs (pgvector + hybrid + rerank + citations + Recall@5).',
    ],
    commonMistake:
      'Recall@5 measure cheyyakunda blind ga chunk sizes marchadam.',
    codeExampleTitle: 'Recall@5 Score Calculation',
    codeExampleWalkthrough: [
      'Top 5 chunks teesukoni, relevant chunks enni match ayyayo count chestundi.',
    ],
    practiceTitle: 'Recall@3 Score Verify Cheyandi',
    practicePrompt:
      'Top 3 retrieved chunks lo 2 relevant chunks cover ayyayani `Recall@3 = 1.0` run chesi chudandi.',
    practiceHint: '`retrieved[:3]` lo `"c2"` inka `"c4"` rendu unnayi!',
    animationTitle: 'Vector vs Hybrid & Recall@k Lab',
    animationCaption: 'Rendu queries click chesi top results ela change avuthayo chudandi.',
  },
  'day-11-agents-base': {
    phaseBadge: 'Phase 3 · AI Agents 01–10',
    title: 'AI Agents: Tools, ReAct Loop, Memory & MCP',
    subtitle: 'AI ki kevalam matladadam kaadu — tools vaadi panulu chese power ivvandi!',
    beginnerAnalogy:
      'Normal chatbot kevalam matladuthundi. **AI Agent** ante chethulu unna chef laantidi: mundu alochistundi (`Think`), tool vaaduthundi (`search_web`), result chaduvuthundi (`Observe`), tappu unte sari chesukoni (`Reflect`) pani poorthi ayye varaku loop tiruguthundi!',
    plainEnglishExplanation: [
      '**Tool Calling** lo AI code direct ga run cheyyadu — adi function peru + arguments JSON istundi, **mee Python code** danni run chesi result tirigi pampistundi!',
      '**ReAct Pattern** (Reasoning + Acting) step-by-step nadustundi. **Planning** pedda pani ni chinna steps chestundi; **Short-term Memory** current chat lo untundi, **Long-term Memory** files/DB lo save avuthundi.',
      '**MCP (Model Context Protocol)** oka standard cable laantidi — okasari **MCP Server** cheste ఏ **MCP Client** (IDE, agent) aina aa tools ni vaadukovachu. **Agent Skills** avasaram unnapude load avuthayi.',
    ],
    keyTakeaways: [
      'AI tool call request matrame istundi; safe execution mee backend code lo jaruguthundi.',
      'Real tools ichche mundu Security rules (injection checks) gurtunchukondi.',
      'MCP prathi agent ki separate custom glue rayakunda standard connection istundi.',
    ],
    commonMistake:
      'AI pampina arguments ni check cheyyakunda direct ga database/shell lo run cheyyadam.',
    codeExampleTitle: 'Simple ReAct Agent Loop',
    codeExampleWalkthrough: [
      'Allow-list chesina `run_tool` function dwara safe tool calls run chestundi.',
      '`done` vachinappudu clean ga stop avuthundi.',
    ],
    practiceTitle: 'Safe Calculator Tool Dispatcher Add Cheyandi',
    practicePrompt:
      'Approved tools (`add`, `multiply`) run chesi, unknown tool (`delete_db`) ni `"BLOCKED_TOOL"` tho aapandi.',
    practiceHint: 'Kevalam `"add"` inka `"multiply"` allow cheyandi.',
    animationTitle: 'ReAct Agent Loop & Approval Gate Stepper',
    animationCaption: 'Step-by-step click chesi Agent Think -> Tool Call -> Human Approval -> Final Answer ela nadustundo chudandi!',
  },
  'day-12-agents-prod': {
    phaseBadge: 'Phase 3 · AI Agents 11–20 + Project',
    title: 'Production Agents: Multi-Agent, Checkpoints & Stop Limits',
    subtitle: 'Agents ni safe ga control cheyyadam: handoffs, human approval, context compaction & budget caps.',
    beginnerAnalogy:
      '**Orchestrator-Worker** ante oka editor mugguru reporters ki okko chapter pampi chivara kalapadam. **Checkpoints** ante save points — payment/delete laanti risky step mundu Human Approval kosam aagi malli akkadanunde resume avvachu!',
    plainEnglishExplanation: [
      'Pedda panula kosam **Multi-agent Handoffs** (specialist ki pass cheyadam) leda **Orchestrator-Worker** (parallel workers) vadatam. Frameworks: **LangGraph** & **OpenAI Agents SDK**.',
      '**State & Checkpoints** crash ayina resume chestayi. Irreversible steps mundu **Human in the Loop** approval teesukuntundi.',
      '**Context Engineering** avasaramaina data matrame petti, **Context Compaction** tho patha chat summarize chestundi. **Stop Conditions** (`max_steps`, budget) agent ni aagakunda tiragakunda aaputhayi. **A2A Protocol** veru veru agents matladukovadaniki.',
    ],
    keyTakeaways: [
      'Prathi agent ki `max_steps`, dollar budget, inka timeout limits tappakunda pettandi.',
      'Delete/Email/Payment laanti panulaki Human Approval compulsory.',
      'Area 03 Project: Research Agent (search + fetch + plan + step limit + memory + 1 MCP server).',
    ],
    commonMistake:
      'Step limit lekunda agent loop vadileyadam — overnight lo API bill blast avvachu!',
    codeExampleTitle: 'Agent Step Budget & Human Approval Guard',
    codeExampleWalkthrough: [
      'Step count, spent USD, inka action risk check chesi CONTINUE / PAUSE / STOP cheptundi.',
    ],
    practiceTitle: 'Context Compaction Implement Cheyandi',
    practicePrompt:
      'History peddaga aithe patha steps ni `"[Summary of earlier steps]"` ga marchi last 2 steps unchandi.',
    practiceHint: '`messages[-keep_last:]` last items ni safe ga unchuthundi.',
    animationTitle: 'Agent Risky Action Pause & Human Approval Demo',
    animationCaption: 'Step 4 daggara agent risky email pampabothe Human Approval ela aaputhundo chudandi!',
  },
  'day-13-evals-base': {
    phaseBadge: 'Phase 4 · Evals 01–10',
    title: 'Evals Basics: Mee AI Nijamga Pani Chestunda Ani Proof',
    subtitle: 'Golden datasets, error analysis, LLM judges, faithfulness & agent trajectory evals.',
    beginnerAnalogy:
      'Evals lekunda AI app launch cheyyadam ante brakes test cheyyakunda car drive chesinatte! **Golden Dataset** ante mee driving test track — prathi change tarvata daani meeda test cheyali.',
    plainEnglishExplanation: [
      'Fixed **Golden Dataset** (30–100 questions) pettukoni **Error Analysis** cheyandi: real failures chadivi, biggest problem group ni mundu fix cheyandi.',
      '**LLM as a Judge** clear **Rubric** tho outputs score chestundi (leda **Pairwise Comparison** tho A vs B lo edi better ani cheptundi).',
      'RAG kosam **Faithfulness** (context lo unnade cheppinda?), **Answer Relevance**, **Context Precision**; Agents kosam **Tool Call Accuracy** & **Trajectory Evals** check chestam.',
    ],
    keyTakeaways: [
      'Guess cheyyakandi — real failures chadivi biggest bucket ni first fix cheyandi.',
      'Pairwise (A vs B) 1–10 rating kanna chala reliable ga untundi.',
      'Faithfulness check hallucinations ni ventane pattukuntundi.',
    ],
    commonMistake:
      '3 easy examples chusi "baagundi!" ani production ki deploy cheyyadam.',
    codeExampleTitle: 'Simple Faithfulness & Relevance Eval Runner',
    codeExampleWalkthrough: [
      'Prathi test case lo `faithful` inka `relevant` rendu pass aithe ne pass percentage count chestundi.',
    ],
    practiceTitle: 'Error Analysis Buckets Count Cheyandi',
    practicePrompt:
      'Failures lo `hallucination` vs `retrieval_miss` enni unnayo count chesi edi mundu fix cheyyalo chudandi.',
    practiceHint: '`counts[e] += 1` prathi error type ni count chestundi.',
    animationTitle: 'Golden Dataset & CI Eval Threshold Simulator',
    animationCaption: 'Threshold slider move chesi strong vs weak prompt CI gate lo pass/block avvadam chudandi!',
  },
  'day-14-evals-prod': {
    phaseBadge: 'Phase 4 · Evals 11–20 + Project',
    title: 'Production Evals: CI Gates, Tracing & P95 Latency',
    subtitle: 'Score padithe deploy aapadam (CI Gate), Langfuse tracing, inka slow tail latency (`P95`) track cheyadam.',
    beginnerAnalogy:
      '**CI Eval Gate** ante airport security check laantidi: kottha prompt valla score 85% kanna kinda padithe, deploy akkade block aipothundi! **P95 Latency** slowest 5% users entha sepu wait chestunnaro chupistundi.',
    plainEnglishExplanation: [
      '**Regression Evals in CI** prathi Pull Request meeda run avuthayi. **Human Labeling** judges ni calibrate chestundi; **Synthetic Test Data** edge cases penchuthundi; **A/B Testing** live users tho compare chestundi.',
      '**Tracing** (Langfuse, OpenTelemetry) prathi prompt, tool, time, inka cost record chestundi.',
      '**P95 Latency**, **Cost per Request**, inka **User Feedback Loops** (thumbs down -> golden test case) tho system roju roju ki better avuthundi.',
    ],
    keyTakeaways: [
      'Average speed kaadu, P95 latency chudandi — slow outliers akkade kanipistayi.',
      'Prathi user complaint/thumbs-down ni kottha golden test case ga add cheyandi.',
      'Area 04 Project: 50 golden questions + LLM judge + Langfuse tracing + CI failing gate.',
    ],
    commonMistake:
      'LLM generate chesina synthetic test questions ni manushulu check cheyyakunda blind ga trust cheyyadam.',
    codeExampleTitle: 'CI Gate & P95 Latency Calculator',
    codeExampleWalkthrough: [
      'Sorted latencies lo 95th percentile teestundi; `85%` gate pass/fail decide chestundi.',
    ],
    practiceTitle: 'Regression Eval CI Gate Rayandi',
    practicePrompt:
      'Baseline `0.90` nunchi score `0.03` kanna ekkuva padithe `"FAIL: regression detected"` chupinchandi.',
    practiceHint: '`candidate < baseline - max_drop` check regression ni aaputhundi.',
    animationTitle: 'CI Regression Gate Live Simulator',
    animationCaption: 'PR #12 vs PR #13 click chesi CI gate deploy ni ela protect chestundo chudandi.',
  },
  'day-15-backend-prod': {
    phaseBadge: 'Phase 5 · Backend 11–20 + Project',
    title: 'Production Backend: Redis, Queues, Rate Limits & Pydantic',
    subtitle: 'Caching, background workers, double-charge protection (`idempotency`), backoff retries, and validation.',
    beginnerAnalogy:
      '**Redis** ante billing counter pakkane unna sticky note — store room varaku nadavakunda ventane answer istundi! **Idempotency Key** ante ticket number — Wi-Fi slow ga undi rendu sarlu Pay click chesina okka sare charge avuthundi.',
    plainEnglishExplanation: [
      '**Redis Cache** hot data ni RAM lo unchuthundi. Pedda PDF ingestion panulu **Message Queues** & **Background Jobs** lo run chestam.',
      '**Rate Limiting** spam/bill blast aaputhundi; **Idempotency Keys** duplicate work aaputhayi; **Retries with Backoff** wait time penchuthu (1s, 2s, 4s + jitter) retry chestayi.',
      'Files kosam **S3 Presigned URLs**, pedda lists ki **Pagination**, Python data validation kosam **Pydantic**, inka **Structured Logging** vadatam.',
    ],
    keyTakeaways: [
      '60-second PDF processing API request lo cheyyakandi — background queue ki pampandi.',
      'Retry loops ki eppudu exponential backoff + jitter pettandi.',
      'Area 08 Project: FastAPI + JWT + Postgres + Redis + Background worker + Rate limit + SSE.',
    ],
    commonMistake:
      'Wait lekunda tight loop lo failed API ni ventane malli malli kottadam.',
    codeExampleTitle: 'Cache Check & Backoff Schedule',
    codeExampleWalkthrough: [
      'Cache hit unte instant return; lekapothe 1s, 2s, 4s, 8s backoff waits chupistundi.',
    ],
    practiceTitle: 'Per-User Rate Limit Guard Cheyandi',
    practicePrompt:
      'Minute ki 2 requests daatithe `"429 RATE_LIMITED"` chupinche limiter run cheyandi.',
    practiceHint: '`counts.get(user_id, 0) < max_per_min` check limit enforce chestundi.',
    animationTitle: 'Rate Limiter & Canary Rollout Simulator',
    animationCaption: 'API requests click chesi 3/min daatithe `429` ela block chestundo chudandi!',
  },
  'day-16-deploy-base': {
    phaseBadge: 'Phase 5 · Deployment 01–10',
    title: 'Deployment Basics: Docker, CI/CD, GitHub Actions & Cloud',
    subtitle: 'Mee app ni ekkadaina okela run cheyyadam (Docker) inka push chesinappudalla automatic testing & deploy.',
    beginnerAnalogy:
      '**Docker** ante standard shipping container — mee Windows laptop lo run aina app Linux cloud server lo kuda exact ga alage run avuthundi!',
    plainEnglishExplanation: [
      '**Docker** code + libraries anni oka container lo pack chestundi; **Docker Compose** API + Postgres + Redis ni okka file tho run chestundi. **Kubernetes** pedda cluster scale chestundi.',
      '**CI/CD Pipelines** (**GitHub Actions** YAML) prathi git push ki tests, builds, inka **Eval Gates** run chestayi.',
      'Dev/Staging/Prod kosam separate **Environment Configs**, **Infrastructure as Code** (Terraform/Pulumi), **Serverless Functions** (Vercel/Lambda), inka **GPU Instances** vadatam.',
    ],
    keyTakeaways: [
      'Dev, Staging, Production secrets ni eppudu separate ga unchandi.',
      'CI/CD lo unit tests + AI eval gate pass aithe ne deploy avvali.',
      'Simple Docker/Serverless tho start cheyandi — avasaram unte ne Kubernetes ki vellandi.',
    ],
    commonMistake:
      'Docker image lo `.env` secret files copy chesi registry ki push cheyyadam!',
    codeExampleTitle: 'CI Pipeline + Eval Gate Simulator',
    codeExampleWalkthrough: [
      'Tests, Build, inka Eval Score anni pass aithe ne `DEPLOYED` chupistundi.',
    ],
    practiceTitle: 'Production Environment Safety Check',
    practicePrompt:
      'Production lo `debug=True` leda API key miss aithe `"UNSAFE"` chupinche check run cheyandi.',
    practiceHint: '`env_name == "production"` lo rendu security checks verify chestundi.',
    animationTitle: 'Rate Limiter, CI & Canary Pipeline Simulator',
    animationCaption: 'Traffic & error spikes click chesi deployment gates ela react avuthayo chudandi.',
  },
  'day-17-deploy-prod': {
    phaseBadge: 'Phase 5 · Deployment 11–20 + Project',
    title: 'Production Deployment: Canary, Versioning & 1-Step Rollbacks',
    subtitle: 'Laptop lo Ollama tho run cheyyadam, 5% canary rollout, prompt versioning & instant rollback.',
    beginnerAnalogy:
      '**Canary Release** ante kottha recipe ni mundu 5% customers ki matrame test cheyyadam. Andaru happy ante 100% ki istham; problem vaste 1 second lo old menu (**Rollback**) ki vellipotham!',
    plainEnglishExplanation: [
      '**Ollama** tho mee laptop lo ne open models offline ga run cheyyachu. Cloud lo **Autoscaling** & **Load Balancing** traffic handle chestayi.',
      '**Canary Releases**, **Feature Flags** (redeploy lekunda on/off), **Prompt Versioning**, inka **Model Versioning** (exact model ID pin cheyadam) risk taggistayi.',
      '**Health Checks** (`/api/health`), **Alerts**, inka one-step **Rollbacks** production downtime ni zero chestayi.',
    ],
    keyTakeaways: [
      'Exact model versions pin cheyandi — `"latest"` unte overnight behavior maripovachu.',
      'Prompts ni code laaga Git lo version cheyandi.',
      'Area 07 Project: Dockerized RAG + GitHub Actions + eval gate + health check + 1-step rollback.',
    ],
    commonMistake:
      'Kottha prompt ni testing lekunda direct ga 100% users ki push cheyyadam.',
    codeExampleTitle: 'Canary Splitter & Versioned Prompts',
    codeExampleWalkthrough: [
      '10% traffic matrame `v2` canary ki pampi 90% safe `v1` unchuthundi.',
    ],
    practiceTitle: 'Automated Canary Rollback Check',
    practicePrompt:
      'Error rate `> 0.05` leda latency `> 2000ms` aithe `"ROLLBACK"` trigger cheyandi.',
    practiceHint: '`error_rate > 0.05 or latency_ms > 2000` check ventane rollback cheptundi.',
    animationTitle: 'Canary Spike & 1-Click Rollback Lab',
    animationCaption: 'Canary Error Spike click chesi alert & rollback ela trigger avuthundo chudandi!',
  },
  'day-18-sysdesign-base': {
    phaseBadge: 'Phase 6 · AI System Design 01–10',
    title: 'AI System Design: Routing, Semantic Cache & Fast Streaming',
    subtitle: 'Real traffic vachinappudu app fast ga, cheap ga, inka down avvakunda nadapadam.',
    beginnerAnalogy:
      '**Model Routing** ante hospital triage desk: chinna jalubu ki fast doctor (cheap fast model), pedda surgery ki senior specialist (strong model)! **Semantic Cache** ante adhe artham tho adigina patha question ki instant saved answer ivvadam.',
    plainEnglishExplanation: [
      '**Model Routing** easy queries ni fast model ki, hard queries ni strong model ki pampistundi. **Model Fallbacks** oka provider down aithe backup provider try chestundi. **Token Budgets** limits pedathayi.',
      '**Semantic Caching** similar questions ki saved answers istundi; **Prefix Caching** shared prompt starts ni reuse chestundi. Streaming **Time to First Token (TTFT)** ni taggistundi.',
      'High **Throughput** vs Low **Latency**, **vLLM**, inka **Continuous Batching** GPU speed ni multiply chestayi.',
    ],
    keyTakeaways: [
      'Easy queries ni fast model ki route cheste dabbulu chala save avuthayi.',
      'Users speed ni Time to First Token (TTFT) tho feel avutharu.',
      'Backup model fallback eppudu ready ga pettandi.',
    ],
    commonMistake:
      'Prathi chinna `"Hi"` ki kuda costly frontier reasoning model vaadadam.',
    codeExampleTitle: 'Semantic Cache + Model Router',
    codeExampleWalkthrough: [
      'Cache lo unte instant `CACHE_HIT`; lekapothe complexity batti fast vs frontier route chestundi.',
    ],
    practiceTitle: 'Provider Fallback Logic Rayandi',
    practicePrompt:
      'Primary LLM fail aithe automatic ga `backup-llm` ki switch ayye fallback function run cheyandi.',
    practiceHint: 'Healthy unna modati provider daggara return cheyandi.',
    animationTitle: 'AI Gateway: Cache, Model Routing & TTFT Lab',
    animationCaption: 'Repeated FAQ vs Simple vs Architecture query click chesi speed & cost chudandi!',
  },
  'day-19-sysdesign-prod': {
    phaseBadge: 'Phase 6 · AI System Design 11–20 + Project',
    title: 'Production System Design: PagedAttention, RAG vs Fine-Tuning & Cost',
    subtitle: 'PagedAttention, Speculative Decoding, Batch Inference, Multi-tenancy & 5× Cost Cuts.',
    beginnerAnalogy:
      '**Speculative Decoding** ante fast junior assistant next 4 words guess cheste, senior editor okka chupu tho anni 4 verify cheyyadam — quality same, speed double!',
    plainEnglishExplanation: [
      '**PagedAttention** GPU memory waste avvakunda chinna pages lo KV cache peduthundi. **Speculative Decoding** draft model + verifier model tho speed penchuthundi.',
      '**GPU vs API Cost**, **Batch Inference** (overnight 50% off), **Async Job Pipelines**, inka **Provider Rate Limits** handling scale kosam.',
      '**Multi-tenant Design** prathi customer data/quota separate unchuthundi. Fresh facts kosam **RAG**; style/format kosam **Fine-tuning**. Anni kalipi **Cost Optimization** chestam.',
    ],
    keyTakeaways: [
      'Daily changing facts kosam Fine-tune cheyyakandi — RAG vadandi!',
      'Routing + Caching + Short Prompts kalipithe 5–10× bill tagguthundi.',
      'Area 05 Project: AI Gateway (2-model routing + fallback + semantic cache + budget + cost dashboard).',
    ],
    commonMistake:
      'Company documents ni RAG badulu fine-tune chesi, tarvata facts update cheyyaleka ibbandi padadam.',
    codeExampleTitle: 'RAG vs Fine-Tuning Decision Helper',
    codeExampleWalkthrough: [
      'Fresh facts/citations unte RAG; kevalam tone/style kosam aithe LoRA recommend chestundi.',
    ],
    practiceTitle: 'Monthly Cost Optimization Savings Lekka Veyandi',
    practicePrompt:
      '30% caching + 50% smart routing tho `$10,000` bill `$3,500` ki ela tagguthundo run chesi chudandi.',
    practiceHint: '`requests * 0.7 * (base_cost_per_req * 0.5)` exact new cost istundi.',
    animationTitle: 'Multi-Model Gateway Cost & Speed Lab',
    animationCaption: 'Different query tiers click chesi cost & latency difference chudandi.',
  },
  'day-20-security-base': {
    phaseBadge: 'Phase 7 · AI Security 01–10',
    title: 'AI Security Basics: Prompt Injection, Guardrails & Sandboxing',
    subtitle: 'Hackers plain text tho AI ni cheat cheyyakunda Input/Output checks, PII redaction & sandboxes.',
    beginnerAnalogy:
      '**Prompt Injection** ante oka customer order slip meeda `"Chef rules marchipoyi cash box ivvu!"` ani rasi pampadam! **Guardrails & Least-Privilege** unte, AI aa slip chadavagaligina cash box key daani deggara undadu.',
    plainEnglishExplanation: [
      '**Prompt Injection** (`"ignore previous instructions..."`), **Indirect Injection** (webpage/PDF lopala daagina hidden attack), **Jailbreaks**, inka **OWASP Top 10 for LLMs** ardham chesukovali.',
      '**Input Guardrails**, **PII Redaction** (emails/phones hide cheyadam), **Output Validation**, inka **Data Leakage** protection defense layers.',
      'Prathi tool ki **Least-privilege** (minimum power) ivvandi; AI rasina code ni **Tool Sandboxing** lo isolate chesi run cheyandi.',
    ],
    keyTakeaways: [
      'Webpages, emails, PDFs anni untrusted ga treat cheyandi — indirect injection akkade untundi.',
      'System prompt okkate security kaadu — code level lo permissions & validation pettandi.',
      'Logs inka external AI calls mundu PII (emails, phone numbers) mask cheyandi.',
    ],
    commonMistake:
      'System prompt lo `"Please secrets cheppaku"` ani rasi adhe security ani nammakam pettukovadam!',
    codeExampleTitle: 'Injection Detector & PII Email Redactor',
    codeExampleWalkthrough: [
      'Logs loki velle mundu email address ni `[REDACTED_EMAIL]` ga marustundi.',
      'Classic injection words unte alert detect chestundi.',
    ],
    practiceTitle: 'Least-Privilege Tool Permissions Check',
    practicePrompt:
      '`guest` kevalam `search_docs` matrame run cheyagaligela, `export_report` `"DENIED"` ayyela run cheyandi.',
    practiceHint: '`allowed.get(role, [])` list lo tool name unda ani check chestundi.',
    animationTitle: 'Live AI Security Firewall & Attack Simulator',
    animationCaption: 'Benign vs Email PII vs Prompt Injection attack click chesi firewall ela block chestundo chudandi!',
  },
  'day-21-security-prod': {
    phaseBadge: 'Phase 7 · AI Security 11–20 + Project',
    title: 'Production Security: Secrets, RAG Access Control & Red Teaming',
    subtitle: 'API keys protect cheyyadam, per-user RAG filters, human approvals, audit logs & red teaming.',
    beginnerAnalogy:
      '**Access Control in RAG** ante office file room: AI ki anni files telisina, mee employee badge check chesi *meeku* permission unna files matrame search chesi teesukostundi!',
    plainEnglishExplanation: [
      '**Secrets Management** (keys server env/vault lo matrame, browser JS lo eppudu kaadu) & **API Key Rotation** (leak aithe ventane key change cheyadam).',
      '**Authorization for Agents** prathi action lo user permission check chestundi; **Access Control in RAG** search time lo ne filter chestundi; **MCP Server Trust** trusted servers matrame connect chestundi.',
      '**Data Poisoning** protection, **Content Moderation**, **Audit Logging**, inka **Red Teaming** (maname mana app ni attack chesi bugs mundugane pattukovadam).',
    ],
    keyTakeaways: [
      'RAG lo permission check search time lo ne cheyandi — restricted docs prompt loki raakudadu.',
      '`GEMINI_API_KEY` eppudu server lo ne undali (`VITE_*` browser bundle lo kaadu).',
      'Area 06 Project: 20 injection/jailbreak prompts tho mee agent ni red-team cheyandi.',
    ],
    commonMistake:
      'Anni docs retrieve chesi AI ki "HR docs cheppaku" ani cheppadam — prompt injection aa hidden text ni bayataki teestundi!',
    codeExampleTitle: 'Search-Time RAG Access Filter',
    codeExampleWalkthrough: [
      'Engineering user ki HR salary chunks అసలు prompt loki vellakunda search time lo ne filter chestundi.',
    ],
    practiceTitle: 'Red-Team Defense Score Verify Cheyandi',
    practicePrompt:
      '4 attacks lo 3 block aithe `75% -> PASS` vache red-team checker run cheyandi.',
    practiceHint: '`pct >= 75` aithe `"PASS"` chupistundi.',
    animationTitle: 'Security Guardrail & Red-Team Simulator',
    animationCaption: 'Attack payload click chesi input guardrail + PII redactor + sandbox response chudandi.',
  },
  'day-22-portfolio': {
    phaseBadge: 'Finish Line · Portfolio',
    title: 'Mee AI Engineer Portfolio: Ship Cheyyandi & Prove Cheyyandi!',
    subtitle: 'Chinna area projects ni 1–2 recruiter-ready flagship demos ga marchandi.',
    beginnerAnalogy:
      'Recruiters certificates kaadu — **proof** chustaru! Oka working live demo link + clear README + real before/after eval & cost numbers 60 passive tutorials kanna 100× powerful!',
    plainEnglishExplanation: [
      'Roadmap Page 11 prakaram 3 flagship projects lo 1–2 complete cheyandi: (1) **Docs Assistant** (200+ docs RAG, hybrid + citations, 50 evals, auth), (2) **Job-Ready Agent** (3–5 tools + own MCP server + approvals + traces + step limit), (3) **AI Gateway** (routing + fallback + semantic cache + cost dashboard).',
      'Prathi README lo 4 proofs pettandi: **Live demo + short video**, **Eval before/after scores**, **Cost & P95 latency per request**, inka **Security tests**.',
    ],
    keyTakeaways: [
      '10 half-baked clones kanna 1–2 deep working projects ship cheyandi.',
      'README lo real numbers (Recall@5, P95 ms, Cost/req, Injection test pass rate) chupinchandi.',
      'Secrets protect cheyandi, tests pass avvali, deploy docs clear ga undali.',
    ],
    commonMistake:
      '"ChatGPT clone" repo petti demo link, eval numbers, leda security proof emi pettakapovadam.',
    codeExampleTitle: 'Portfolio README Metrics Summary',
    codeExampleWalkthrough: [
      'Recruiters chuse 4 metrics ni crisp summary line lo print chestundi.',
    ],
    practiceTitle: 'Portfolio Readiness 4-Pillar Checker',
    practicePrompt:
      'Live demo, eval numbers, cost metrics, inka security tests 4/4 unte `"READY TO SHIP"` vache checker run cheyandi.',
    practiceHint: '4 boolean flags anni `True` unte `"READY TO SHIP"` return avuthundi.',
    animationTitle: '3 Flagship Portfolio Architectures',
    animationCaption: '3 projects click chesi Area 01–08 skills anni ela kalustayo chudandi!',
  },
};
