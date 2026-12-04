# Web Development Using AI — Experiments 1 to 5

Simple standalone setup for Experiments 1–5.

## 1. Clone

```bash
git clone https://github.com/Shagarwal07/Resources.git
cd Resources
```

## 2. Clean *(Optional — destructive)*

> [!WARNING]
> **Skip this step if you want to keep all 5 experiments.**
> Running `node clean.mjs --exp1` permanently deletes `exp2`–`exp5` and all other prompt folders, leaving **only** `exp1` and its prompts.

```bash
node clean.mjs --exp1
```

## 3. Install Dependencies

```bash
node setup.mjs --exp1
```

Replace `--exp1` with `--exp2`, `--exp3`, `--exp4`, `--exp5`, or `--all` (`setup.mjs` only).

## 4. Run

| Experiment | Folder | Start Command | URL |
| --- | --- | --- | --- |
| Exp 1 — Portfolio | `exp1/` | `cd exp1`<br>`npm run dev` | `http://localhost:3001` |
| Exp 2 — Nebula (Bootstrap 5) | `exp2/` | `cd exp2`<br>`npm run dev` | `http://localhost:3002` |
| Exp 3 — Interactive DOM Lab | `exp3/` | `cd exp3`<br>`npm run dev` | `http://localhost:3003` |
| Exp 4 — Bluepeak Studio | `exp4/` | `cd exp4`<br>`npm run dev` | `http://localhost:3004` |
| Exp 5 — CRUD Task Manager | `exp5/` | Terminal 1: `cd exp5` → `npm run server`<br>Terminal 2: `cd exp5` → `npm run dev` | `http://localhost:3005` / `4005` |

## 5. Prompts & Antigravity Chat Workflow

- **Lab-record prompts:** `File_WRITTERN_Prompt/exp1`–`File_WRITTERN_Prompt/exp5` and `File_WRITTERN_Prompt/PROMPTS_ALL.txt`
- **Antigravity chat prompts:** `Antigravity_Prompt/prompt 1`–`prompt 5` (includes an explicit rule not to modify existing working files)

### After Setup — Creating Chat History & Cleaning Up
1. Open a new Antigravity chat inside your workspace.
2. Copy the entire contents of `Antigravity_Prompt/prompt N/PROMPT.txt` (matching your experiment `1`–`5`) and paste it into the chat.
3. Once your chat history is ready and you want a clean project directory for submission, delete the helper folders/files:
   - Delete `Antigravity_Prompt/`
   - Delete `File_WRITTERN_Prompt/`
   - *(Optional)* Delete `setup.mjs` and `clean.mjs` so only your runnable `expN/` folder remains.
