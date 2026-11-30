# back-to-basics

Daily coding drills in your terminal, forged by Claude to fit you and graded by real tests.

AI made writing code fast and remembering how to write it optional. This is the gym: you solve by hand, every day. Claude is not the one solving; it is the coach that measures you, forges each exercise for where you are today and keeps you climbing a path built from the basics up to an onsite.

![Claire briefs a Bedrock exercise in Neovim](docs/images/btb_re_coach.png)

- **Nothing fixed.** There is no static exercise list. Claude forges each exercise for the next concept you need, sized by how you did on it last time and aimed at the tests that tripped you.
- **Trusted before you see it.** Every exercise Claude forges is run first: its reference must pass the tests, its starter must fail them, and 2 or 3 wrong solutions a learner would really write (forgetting the empty case, an off by one, mutating the input) must each fail at least one test. When one does not hold, Claude gets the failure and fixes it, or it is thrown away.
- **A path with clear limits.** Every bundled track is a hand written graph of concepts, designed backwards from an Amazon or Capital One onsite: the basics first, then what a working programmer uses every day, then the interview patterns. A placement test says where you start, and a level is passed once you own each of its concepts.
- **Every path ends at an onsite.** The last 2 levels of every track are interview levels: multi part problems like the ones in an Amazon, Zillow or Capital One loop, over realistic data, with edge cases and complexity limits the tests enforce.
- **Node, React, Python and LLM apps at the base, any language on top.** `btb learn rust` has Claude work out how to run Rust tests on your machine. You approve the commands before anything runs.
- **LLMs on Amazon Bedrock, by hand.** The `llm` track drills the Converse API with boto3, streaming, tool use, pydantic validated output, backoff, RAG, evals and agents. Bedrock is faked with botocore's `Stubber`, so it needs no AWS account and costs nothing. It opens once half of your Python path is done, so you get there with the language in hand.
- **Spaced review of concepts, with fresh exercises.** What comes back is the concept, never the exercise you already solved. Once you own a concept it returns 3, 7, 21 and then every 60 days as a new exercise Claude forges for it, solvable from memory, and a miss brings it back tomorrow a step smaller. `btb today` lists the concepts due with the last exercise you solved on each one, and in Neovim its lesson question is asked from memory before the fresh one opens. Only exercises you skipped and never solved come back as they are.
- **AI only after the fight.** `btb review` has Claude grade your solution once the tests pass.
- **Editor friendly.** Every command takes `--json`, progress goes to stderr.

## Getting started

You need Node 22+ and the [Claude Code](https://claude.com/claude-code) CLI signed in (`claude -p` must work). The `python` and `llm` tracks also need Python 3.10+ with `venv`.

```sh
git clone <this repo> back-to-basics
cd back-to-basics
npm link                  # puts `btb` on your PATH, or run `node bin/btb.js`
btb placement node        # Claude measures you and places you on your Node path
btb placement react       # same for React (installs its test packages once)
btb placement python      # Python (installs pytest, pydantic and boto3 in a venv once)
btb placement llm         # LLM apps on Bedrock, once half of the Python path is done
btb                       # today's plan
```

## A day of practice

```sh
btb               # the concepts due for review, then the new exercises per track
btb next          # opens the next one, Claude forges it if it does not exist yet
# edit ~/.local/share/btb/workspace/<track>/<exercise>/solution.js (or .jsx, .py) in your editor
btb test          # tries the tests, nothing is recorded
btb submit        # runs the tests and records the round
btb hint          # stuck? each hint costs XP, and it aims at your mistake when btb spots it
btb preview       # React: your component in the browser, it reloads on every save
btb skip          # not today: it returns tomorrow and unlocks the reference
btb reveal        # compare with the reference once solved or skipped
btb review        # Claude reviews your solution once solved
btb forge         # forge ahead of time so tomorrow's next opens instantly
```

The pass that ends the day brings its summary: how many you solved, how many clean, what you skipped, failed submits, hints and the concepts worth another look. A round is **clean** when you pass with no hints and at most one failed submit. A concept is **owned** once you solve it clean on 2 different days and your last round on it was clean, and a level is passed when every one of its concepts is owned. A passed level stays passed: when a concept of it slips later, that concept comes back in review instead of sending you back.

## Learning any language

```sh
btb learn go --goal="backend services at a big tech company"
# Claude proposes how to check and run Go tests on your machine, and shows the commands
btb setup go --yes        # you approve them, btb proves them with a tiny sample
btb placement go          # then the same loop as any track
```

If the toolchain is missing, `setup` tells you what to install. If the commands do not work, `btb learn go --again` has Claude rewrite them with the errors in hand.

## Commands

| Command | What it does |
|---|---|
| `btb today` | Today's queue, streak and XP. The default. |
| `btb next [--more]` | Opens the next pending exercise, forging it when needed. `--more` adds one. |
| `btb start <id>` | Opens a specific exercise (`node/group-by-key` or just `group-by-key`). |
| `btb test [id]` | Runs the tests without counting an attempt: the round, the clock and the schedule stay as they are. |
| `btb submit [id] [--active=s] [--edits=n]` | Runs the tests against your solution and records the round. An editor passes the seconds of real work and the edits it measured since its last run with `--active` and `--edits` (`test` and `skip` take them too), and they add up over the round. |
| `btb hint [id]` | Reveals the next hint. When your latest run failed exactly like one of the exercise's known mistakes, the hint points at that mistake first and the general hints wait for the next one. None during placement. |
| `btb preview [id] [--again] [--port=n] [--no-open]` | React only: serves the component you are building in the browser with the data of the statement's example, and reloads it every time you save. `--again` has Claude write the preview again. Runs until Ctrl+C. |
| `btb skip [id]` | Leaves it for tomorrow and unlocks its reference. |
| `btb pause [id]` / `btb resume` | Pauses the lesson: the clock stops and submit, test, hint and skip wait until you resume. The paused time never counts. |
| `btb reveal [id]` | Prints the reference solution, once solved or skipped. |
| `btb review [id] [--again]` | Claude reviews your solution, once solved. The review is kept, `--again` asks for a new one. |
| `btb greet [--again]` | The coach of the day greets you with how the last session went and what comes today, kept for the day. |
| `btb debrief` | The coach of the day closes the day naming each exercise and how it went. |
| `btb prepare` | Gets the coach's day ready ahead: her greeting and her lines for every exercise in today's queue. |
| `btb recall <id> [--answer="..."] [--closing]` | Your coach answers what you remembered of the question that closes the lesson: what you got right, what is missing and the key idea. A blank answer gets the answer back. `--closing` is for answering it right after the pass, the way the lesson card invites you to. |
| `btb placement [track] [--restart]` | Probes of rising difficulty, then you are placed on the path right after the hardest level you proved. |
| `btb path [track] [--redraw]` | The path, level by level, with where you stand on each concept (✓ owned, ~ learning, ! weak, · new). `--redraw` has Claude redraw a learned language's path. |
| `btb forge [track] [--count=n] [--lessons] [--rewrite]` | Forges exercises for the current level ahead of time. `--lessons` writes the lessons older exercises are missing. `--rewrite` has Claude rewrite the statement and hints of exercises forged before they had to explain the problem, leaving tests and reference untouched. |
| `btb learn <language> [--goal=...] [--again]` | A new track for any language. |
| `btb setup [track] --yes` | Approves a learned language and proves its toolchain. |
| `btb lessons [track]` | Every lesson forged so far, with your solution and Claude's review when they exist. |
| `btb lesson [id]` | The lesson behind an exercise. |
| `btb brief [id] [--again]` | The coach presents the lesson in their voice, kept for next time. |
| `btb redo <id> [--fresh]` | Solve it again from the starter. Your first solution and your schedule stay as they are. |
| `btb submit <id> --redo` | Grades the redo. |
| `btb status` | Levels per track, XP, streak, mastery. |
| `btb plan` | When each level lands at your pace, and how your goals look. |
| `btb list` | Everything forged and where you stand on it. |
| `btb persona [name]` | The coach in use, or another one. `list` shows them all. |
| `btb persona new <name> --from="..."` | Claude drafts a new coach from a description. |

## A path from zero to an onsite

Every bundled track lives in `tracks/<id>.json` as a graph of concepts: levels in order, and in each one 3 to 6 concepts with an id, a title in Spanish and English and a line on where it is used in real work. Node and Python climb 14 levels, from returning a value to an LRU cache with TTL, a rate limiter or an idempotent ledger. React climbs to machine coding rounds and LLM to a Bedrock gateway and guarded agents. The last 2 levels of every track are the onsite ones, and the final one is the boss: an editor that listens to `BtbFight` stages every exercise there as a fight.

Each new exercise teaches one concept, picked in this order: one you missed last time, then one you solved clean only once, then the next new one. How big the step is depends on where you stand on it. A first exercise is the gentlest version, a second one asks a little more in a new situation, and after a miss the next one comes back a step smaller and aimed straight at what tripped you. The exercise may lean on what you already met, never on what comes later.

Every test run, practice runs included, goes to `log/runs.jsonl` in the data folder with the tests that failed. Each exercise keeps its wrong solutions in `mutants.json` with the tests that catch them, so when a run of yours fails exactly what catches one of them, btb knows the mistake you most likely made. Each of those wrong solutions carries a nudge, a question that points at the case you missed without the fix: the failed submit tells you a hint for it is waiting, and `btb hint` shows it before any general hint. When you pass, the tests that tripped you, those likely mistakes and how many runs it took become part of the evidence Claude reads for your next exercises. `btb path` shows each level with a mark per concept, so you always know what is left and what comes next.

Two formats grow out of how you fail. When a concept went weak and your runs matched one of its known mistakes, the next exercise on it is a **bug hunt**: the starter is a complete solution carrying that very mistake, it passes some tests and fails others, and the statement shows the symptom without saying where the bug is. And on the last 4 levels, the ones that prepare the onsite, every solution declares its time complexity in a `COMPLEXITY` constant that a test checks, the way an interviewer asks for it.

Learned languages (`btb learn`) have no graph written by hand, so Claude draws one with the same shape: concept ids, titles and uses, designed backwards from the interview levels.

Upgrading from a version before the graph moves your old progress, forged exercises and workspace into `archive/` in the data folder the first time btb runs, and you start the new path fresh. Runtimes and summoned personas stay.

## Statements that explain, hints that stand alone

Every statement Claude forges walks you through the problem before you write a line: the story, what you will build with each input and output explained, how it behaves, an example worked step by step and the concept you will use, with a tiny example on other data. The worked example is never made up: its call and its result must appear word for word in one of the tests, and since the reference passes them, the example you read is true. An exercise whose example no test asserts goes back to Claude. Hints come in 3 steps, each one readable on its own: where to start, the tool and where it goes, and the shape of the solution with the key part left for you. The hint you just bought shows first and the earlier ones sit below it. `btb forge --rewrite` brings the exercises forged before this up to the same bar.

## See your React component

React exercises come with a `preview.jsx` that renders your component with the data of the statement's example. `btb preview` copies it beside your solution (tweak it to try other props) and serves both with the Vite that the React runtime already installs, so nothing new is downloaded. The browser reloads on every save, and when your component throws, the page says what broke instead of going blank. Exercises forged before previews existed get theirs from Claude the first time you ask.

## Lessons to come back to

Every exercise Claude forges comes with a `lesson.md` that teaches the theory before any code: what the concept is and why it exists, how it works underneath, 2 or 3 examples on other problems that build on each other with their results, the typical mistakes and a closing question. That question is answered in words, never by running or writing code, and it is the same one the concept's review asks later. It never solves the exercise. `btb lessons` is the library: what you fought, its lesson, your solution and Claude's review, which is kept the first time you ask for it. `btb redo <id>` puts a fresh starter in `<workspace>/<track>/<id>/redo/` for when you want to prove you still have it, without touching your first solution, your XP or the spaced review. Exercises forged before lessons existed get theirs with `btb forge --lessons`, which also writes the coach's lines for every exercise of her franchise that has none from her yet.

Every lesson closes the way a good class does. The pass that makes the tests green prints a card: lesson complete, the tests, clean or hard fought, the XP, the accuracy (how many of the round's submits passed), the hints bought, the streak and **what you learned**, the one idea worth keeping beyond that exercise. Claude forges it with the exercise as `takeaway` in `exercise.json`, and exercises forged before it existed take the opening paragraph of their lesson. `btb submit --json` carries it as `accuracy`, `hints`, `streak` and `takeaway`, and the Neovim notice of a pass shows it under the XP.

## A coach beside you

Set `"persona": "claire"` and Claire Redfield keeps you company: she greets you on `btb`, reacts to every submit, hint and skip, and Claude writes `btb review` in her voice. The scores stay as honest as without her. Malenia and Ada Wong come bundled too, and `--persona=malenia` (or `--persona=none`) switches for a single run. btb never picks the coach on its own: whoever calls it (your editor config, say) names the coach of the day, and btb gets everything ready with her in mind. Claire, Malenia and Ada carry `"partner": true`, the only coaches who share the soft romance with you. Any other character can coach a day too: `--persona=leon-s-kennedy --character="Leon S. Kennedy" --franchise="Resident Evil"` has Claude summon them the first time, true to the games and with no romance, borrowing the world of the partner who lives in the same franchise, and keeps them in `personas/` in the data folder for every day after. In Neovim, `persona` can return `{ id, character, franchise }` for that.

Who feels what about you is yours and stays out of git: `relations.json` in the data folder adds to a coach by id, a key ending in `*` reaching every id that starts with it (`elizabeth-*` covers each role a played coach takes). Its `voice` is appended to the coach's own, so her lines, briefs, reviews and the moments of every exercise forged with her carry it, and `guests` names characters from outside her world with what they bring (`{ "Ada Wong": "has a crush on you and flirts a little" }`): half her exercises bring one of them into a small moment and the coach reacts in her own voice, without leaving her role.

A persona is a JSON file in `personas/`: a `name`, a `voice` that the reviewer reads, an optional `portrait` and lines per language for each moment (`greet`, `ready`, `failed`, `failed_again`, `passed_clean`, `passed_struggled`, `hint`, `skip`, `level_up`, `debrief`). An optional `world` names the persona's franchise, its `supporting` characters, its `places` and its `lore`, the scenes of each character's own story keyed by name (Leon with the attache case and the merchant, Rebecca mixing herbs, Melina turning runes into levels). The persona is then your partner in every exercise and 3 supporting faces drawn from her world get a role, never from another franchise. One of them, or the persona herself, leads the exercise: the statement is told from a scene of that character's story and works the way it works in the games, and the soft romance stays a touch between the two of you. Each exercise forged with a persona also brings her line for every moment of it (opening it, failing, failing again, buying a hint, skipping, passing clean or with a fight), so she talks about that exercise instead of a generic line, and a level up or the end of the day add theirs after it. Each coach keeps her own lines per exercise. `btb greet` has the coach of the day greet you with how the last session went and what comes today, `btb debrief` closes the day naming each exercise and how it went, both written by Claude once per day and coach. `btb prepare` gets her day ready ahead: her greeting and her lines for every exercise already in today's queue. An optional `texts` per language says the CLI's and the editor's own messages in her voice (`goNext`, `allDone`, `working_next`, `stage_start`...), and `btb persona new` drafts them too. While a persona is set, the progress lines say she is the one forging, drawing and reviewing. Claire lives in Resident Evil and Malenia in Elden Ring, so an editor that passes the persona of the day keeps each day in one world, and new exercises forged for the other franchise wait until it comes back. Lines may use `{title}`, `{xp}`, `{time}`, `{level}` and `{hints}` (hints left, so a line that offers one is only said when there is one to give), filled from the round that just happened, and a line whose placeholders the round cannot fill is skipped. `btb persona new rennala --from="the Queen of the Full Moon, a patient teacher"` has Claude draft one into `personas/` in the data folder for you to read and tweak. With `--json` the line comes in `persona` (`id`, `name`, `portrait`, `moment`, `line`) so an editor can show it its own way.

## Configuration

`btb.config.json` at the repo root (or the file `$BTB_CONFIG` points to):

| Key | Default | Meaning |
|---|---|---|
| `language` | `"es"` | Language of the CLI and of everything Claude writes: `es` or `en`. |
| `flavor` | `"js"` | `"ts"` forges TypeScript exercises for Node and React. Node strips the types, no build step. |
| `tracks` | `["node", "react"]` | Bundled tracks, in path order: `node`, `react`, `python`, `llm`. Tracks from `btb learn` are added after them. |
| `dailyNew` | `2` | New exercises per day, shared by the tracks in turns. One per track (`4` with every bundled track) keeps each one moving daily. |
| `dailyReviews` | `3` | Reviews per day at most: skipped exercises first, then concepts due, taking turns across tracks. |
| `daysPerWeek` | `6` | Practice days a week, used by `btb plan`. |
| `dailyGoalXp` | `40` | The XP you aim for each day. |
| `cleanMaxFailures` | `1` | Failed submits that still count as a clean round. |
| `placementSize` | `5` | Probes in a placement test. |
| `forgeBatch` | `2` | Exercises forged per call, the extra ones wait for the next day. |
| `forgeRetries` | `2` | Times Claude may fix an exercise that failed validation. |
| `theme` | `""` | What test data should be about, passed to Claude as is. |
| `fromBasics` | `false` | Rebuild from the very basics: every new path starts at level 1, the placement goes from returning a value to a loop with an if, and the first two levels are a guided warm up (one idea per exercise, the steps written in the starter, 3 or 4 tests, the warm up example as the quality bar). |
| `cast` | `null` | `{ "leads": [...], "supporting": [...] }`: the leads appear in every exercise, and 3 supporting characters drawn at random get a role in each statement and its test data. Only used when the persona has no `world`. |
| `persona` | `""` | The coach that reacts to your rounds and voices `btb review`, `claire` or `malenia` for example. Empty for none. |
| `testTimeoutMs` | `15000` | Kills a run that takes longer, an infinite loop for example. |
| `workspace` | `~/.local/share/btb/workspace` | Where your solutions live. A relative path is read from the repo. |
| `dataDir` | `~/.local/share/btb/data` | Progress, paths, forged exercises and runtimes. A relative path is read from the repo. |
| `sandbox` | `"off"` | Where the tests run: `"off"` on this machine, `"auto"` in Podman when it answers and here when it does not, `"podman"` always in Podman. |
| `claude.command` | `["claude", "-p"]` | Any command that reads a prompt on stdin and prints the answer. |
| `claude.timeoutMs` | `300000` | How long one Claude call may take. |
| `goals` | `[]` | `{ "title", "track", "level", "by": "YYYY-MM-DD" }`, checked by `btb plan`. |

### Where your data lives

Progress and solutions live outside the repo, in `$XDG_DATA_HOME/btb` (`~/.local/share/btb` when it is not set): `data/` holds the progress, forged exercises, personas and runtimes, `workspace/` your solutions. A fresh clone or a `git clean` never touches them, and backing up your progress is copying that folder. Older versions kept them in `.btb/` and `workspace/` inside the repo: the first btb run moves them over and says so. Installed runtimes stay behind and install again when needed, a Python venv breaks when it moves. Naming `dataDir` or `workspace` in the config keeps them wherever you say.

### Tests in a Podman sandbox

The tests Claude writes, and your solution, run code on your machine. With `"sandbox": "auto"` (or `"podman"`) they run in a Podman container instead: no network, no capabilities, 1 GB of memory, 512 processes at most and nothing of your machine but the run's two files. Each language profile names its base image in `sandbox.image` (`node:24-slim` for JavaScript and React, `python:3.12-slim` for Python), and the first run builds `localhost/btb-<language>` with its runtime baked in, rebuilt only when the profile changes. Forging, profile checks and every submit and practice run go through it. A language without an image, like one Claude learned, runs on this machine under `"auto"` and is refused under `"podman"`. On macOS Podman lives in a VM, so `podman machine start` before practicing, `"auto"` falls back to this machine while it is down. The React preview in the browser still runs on this machine. `BTB_PODMAN_TESTS=1 npm test` runs the sandbox's own tests against the real Podman.

## Neovim

This repo is also a Neovim plugin (0.10 or newer). Point lazy.nvim at your clone:

```lua
{
  dir = "~/code/back-to-basics",
  name = "back-to-basics",
  event = "VeryLazy",
  opts = {},
}
```

`<leader>kk` starts the lesson: the coach takes the stage with today's plan, briefs the next exercise in their voice (Claude writes the briefing ahead of time, so it opens instantly) and opens it with its statement on the right. Saving the solution runs the tests. A failure opens with the coach's line on top of it. A pass shows a notification with the XP it paid, what the lesson taught and the coach's comment on how it went. Then the question that closes the lesson opens in a float: answer it in your own words and the coach replies on the stage with what the lesson leaves you (`<Esc>` skips it, `close_lesson = false` turns it off). A pass that levels up gets its own moment on the stage right after, with the coach's line for it (`persona.levelLine` in `--json`), instead of a line lost under the pass. After that it takes you straight to the next exercise: the coach briefs it on the stage, or sums up the day when it was the last one (that last comment goes on the stage, the notification keeps the XP). `auto_advance = false` keeps you where you are, `advance_ms` is how long the pass stays on screen before the stage opens and `notice_ms` how long its notification lasts. One message per moment: the statement opens on the right with no summary on top, and the coach speaks either on the stage, inside a report, in a notification or in the corner, never twice. Completion is off in solution buffers, AI suggestions included, because you are here to fight by hand. When the next new exercise is not forged yet, the plugin has Claude forge it and brief it in the background, off the screen so the statement stays readable. Only a failure shows up.

![A Bedrock exercise beside its statement](docs/images/btb_re_exercise.png)

Pass the persona of the day (a function in `persona`) and each day stays in one world. Here Malenia briefs a Python exercise from the Lands Between.

![Malenia briefs a Python exercise](docs/images/btb_coach.png)

![The Python exercise beside its statement](docs/images/btb_exercise.png)

The screenshots come from [Eldentree](https://github.com/thecristopher/nvim-config), recorded with vhs over a made up world that `node scripts/demo-sandbox.mjs <dir> <persona> <track> <example>` builds: its own config, a drawn path, one forged exercise and the coach's briefing, with the fake Claude from the tests, so no real progress shows up and nothing calls Claude.

`<leader>kb` opens the library (with [snacks.nvim](https://github.com/folke/snacks.nvim) the lesson reads in the preview and every action is one key: Enter the coach, `l` lesson, `o` open, `s` your solution, `R` review, `v` reference, `r` redo): pick a lesson and read it, have the coach walk you through it again, open your solution, see the review or the reference, or solve it again in a redo buffer that saves into `btb submit --redo`.

| Key | Does |
|---|---|
| `<leader>kk` | The lesson with the coach |
| `<leader>kn` / `kN` | Next exercise without the stage / one more new one |
| `<leader>ks` | Submit, the round is recorded |
| `<leader>kT` | Try the tests without counting an attempt (also on every save) |
| `<leader>kh` / `kx` | Hint / skip for today |
| `<leader>kz` | Pause the lesson, the solution goes read only and the winbar clock stands still. Again to resume |
| `<leader>kv` / `kr` | Reveal the reference / Claude reviews your solution |
| `<leader>kd` | Your solution beside the reference as a diff, with the remarks of Claude's review on the lines they name |
| `<leader>ko` | React: your component in the browser, reloading on every save. One preview at a time, it stops with Neovim |
| `<leader>kL` / `kb` | The coach explains this lesson again / the lesson library |
| `<leader>kc` | Show or hide the coach |
| `<leader>kt` `kp` `kS` `kP` `kl` | Today, path, status, plan, list |
| `<leader>kf` | Forge ahead |

The plugin keeps an active clock per exercise: the time between signs of life in the solution buffer (moving, typing, editing) counts, gaps over 90 seconds and time with the editor out of focus do not. Each submit, practice run and skip sends what it counted since the last one, so btb and Claude can tell 20 minutes of real work from a solution left open over lunch. `before_hint` also learns when a hint aimed at your mistake is waiting.

Every test run puts the failing tests on your solution as warnings, on the line the failure broke at when its stack or traceback reaches the solution, and on the first line when it never did. A pass clears them. A redo's winbar races its ghost, the best time of your first solve, green while you are ahead of it. When some reviews of the day left a question at the end of their lesson, `<leader>kk` asks each one first, sends each answer to your coach while you type the next, and shows what you answered from memory with her feedback above the recap. The lesson opens with the coach's greeting from `btb greet`, the last pass of the day ends on her goodbye from `btb debrief`, and the plugin's own messages come in her voice when her persona has `texts`.

`:Btb <command> [args]` runs any btb command, `:Btb placement react` for example. `:checkhealth back-to-basics` checks Node, Claude and the coach.

| Option | Default | Meaning |
|---|---|---|
| `root` | this repo | The back-to-basics clone. |
| `node` | `"node"` | Node to run btb with. |
| `keys` | `"<leader>k"` | Prefix of the keymaps, `false` for none. |
| `on_save` | `"test"` | What saving a solution does: `"test"` tries the tests without counting an attempt, `"submit"` records the round, `false` nothing. `submit_on_save = true` still means `"submit"`. |
| `winbar` | `true` | The solution's winbar: title, level, clock, hints left, the last test run and the keys. |
| `forge_ahead` | `true` | Forge and brief the next new exercise in the background, and have the coach of the day prepare her greeting as Neovim starts. |
| `completion` | `false` | `false` turns completion off in solution buffers (sets `b:completion` and `b:copilot_enabled`). |
| `persona` | `nil` | The coach, a name or a function that returns one each time (to follow a theme, say). `nil` uses `persona` in btb.config.json. |
| `coach` | `{ enabled = true, speed = 12, toast_ms = 4500 }` | Whether the coach shows, how fast it types (ms per tick) and how long a reaction stays. |
| `portrait` | `nil` | `fun(buf, win, persona)` that draws the coach on the left of the stage. Without it the stage is text only. |
| `sound` | `nil` | `fun(event)` called with `"coach_open"` or the moment the coach reacts to, once per moment whether its line shows in a toast, a float or a notice. |
| `speak` | `nil` | `fun(name, line)` that shows the coach's quick reactions in the config's own place instead of the toast, the pass notice included, which then keeps only the XP. An error in it falls back to the toast. The stage is still btb's. |
| `before_hint` | `nil` | `fun(info, buy)` asked before a hint is revealed, with `info` as `{ id, hints_left, cost, nudge_ready }`. Calling `buy()` reveals it, not calling it leaves it. `nil` reveals it right away. |

Six `User` events let the rest of your config join in:

```lua
vim.api.nvim_create_autocmd("User", {
  pattern = "BtbResult",
  callback = function(event)
    -- event.data: { id, title, ok, outcome = "clean" | "struggled", xp, level_up, mastered, placement_finished, redo, day }
    -- day is the day's summary on the pass that ends it: solved, clean, struggled, skipped, failures, hints, xp, goal
    if event.data.ok then
      vim.notify("Solved " .. event.data.id)
    end
  end,
})

vim.api.nvim_create_autocmd("User", {
  pattern = "BtbMoment",
  -- event.data: { id, name, portrait, moment, line }, every time the coach reacts
  callback = function(event) end,
})

vim.api.nvim_create_autocmd("User", {
  pattern = "BtbFocus",
  -- event.data.buf is a solution buffer: switch off anything else that would help too much
  callback = function(event) end,
})

vim.api.nvim_create_autocmd("User", {
  pattern = "BtbAhead",
  -- event.data: { step = "forge" | "brief" | "done" | "failed", label, error }, the work getting
  -- the next exercise ready in the background, for a statusline piece instead of a notification
  callback = function(event) end,
})

vim.api.nvim_create_autocmd("User", {
  pattern = "BtbFight",
  -- event.data: { id, remaining, total, ok } after every run of an exercise from the final level
  -- of its path, the boss, to stage it as a fight that loses one test at a time
  callback = function(event) end,
})

vim.api.nvim_create_autocmd("User", {
  pattern = "BtbHint",
  -- event.data: { id, hints, total, cost, nudge? }, every hint revealed (nudge when it aimed at your mistake), cost is the XP it took (0 when
  -- it was one already bought)
  callback = function(event) end,
})
```

## How it fits together

```
personas/     the bundled coaches: voice, portrait, lines per moment and the world of their franchise
tracks/       seeds of the bundled tracks: focus, suggested stages, the example to show and what they wait for, Claude adapts them
profiles/     how to run tests per language: files, command, report format, runtime (python/ holds the pytest plugin)
contracts/    JSON Schemas of the --json answers editors read, and a sample of each
evals/        the learners the prompt evals play
examples/     hand written exercises with their lessons, the quality bar Claude is shown and the engine's fixtures
src/actions/  pure logic: scheduling, the concept graph, mastery, levels, placement, run log entries, prompts, validation
src/lib/      disk, processes and Claude: runner, forge, architect
src/commands/ one file per group of commands
lua/          the Neovim plugin, pure logic in lua/back-to-basics/actions
```

A track seed may wait for another one with `"after": { "track": "python", "share": 0.5 }`: it takes no placement and no new exercises until that share of the other path is done, and a placement or exercise it left open is let go. Once it has its own path it stays open.

A language profile names the solution and test files, the test command (with `{test}`, `{dir}`, `{node}`, `{runtime}`, `{report}` placeholders) and how to read its verdict: `node-test`, `vitest-json`, `btb-json`, `tap` or `exit-code`. React's profile installs Vitest, jsdom and Testing Library once, under `runtimes/react` in the data folder. Python's creates a venv with pytest, pydantic and boto3 under `runtimes/python`, and a small pytest plugin writes the `btb-json` verdict, with each test's docstring as its name. Profiles Claude writes for other languages may only use `tap` or `exit-code`, and stay unapproved until `btb setup --yes`.

Tests always run in a fresh folder holding only the solution and the test, and the whole process tree is killed at the timeout. They still run code Claude wrote on your machine, which is the point of the tool, so read what `btb setup` shows you before approving a language.

## Contracts with the editors

`contracts/` holds a JSON Schema for each `--json` answer an editor reads: `open` (next and start), `submit-failed`, `submit-passed`, `hint`, `today` and `status`, plus a sample of each from a real run in `contracts/samples/`. The tests check that btb's live answers keep their contract, and the Neovim specs, here and in an editor config, feed the samples to their own views through `require("back-to-basics.contract")`. A contract only names what editors rely on, so btb can add fields freely. `node scripts/contract-samples.mjs` writes the samples again after a change to the answers.

## Prompt evals

`npm run eval` plays every scenario in `evals/scenarios.json` with the real Claude: each one seeds a learner in a throwaway sandbox (a total beginner, a concept solved clean once, a weak concept with a known mistake, a spaced review, the onsite levels in Node and Python, React state), lets btb forge what that learner needs next and grades it with deterministic checks: it survived validation, on the first try or not, its statement has the 5 sections, 3 hints, minutes that fit the level, a worked example a test asserts, mutants caught with their nudges, and what the scenario expects on top (the concept, a bug hunt, a declared Big O, a small enough reference). `--only=<name>` plays one, and the report lands in `evals/` in the data folder with the rate of every check, so a prompt change shows what it improved or broke. Your real progress is never touched.

## Development

```sh
npm test                          # unit and end to end tests, with a fake Claude
npm run eval                      # prompt evals with the real Claude, see above
BTB_TEST_RUNTIMES=1 npm test      # also installs the React and Python runtimes and runs their examples
./scripts/test-nvim.sh            # the Neovim plugin specs (plenary.nvim, or PLENARY_DIR)
```
