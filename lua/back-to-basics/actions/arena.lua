-- Pure pieces of the fight around a solution: failing tests on their lines, the boss fight the
-- config can stage and Claude's review beside the reference.
local M = {}

local function first_line(text)
  for line in tostring(text or ""):gmatch("[^\n]+") do
    local trimmed = vim.trim(line)
    if trimmed ~= "" then
      return trimmed
    end
  end
  return nil
end

---The solution's line a stack trace or a traceback points at, the test file never counts.
---@param text string|nil
---@return integer|nil
function M.solution_line(text)
  text = tostring(text or "")
  local from = 1
  while true do
    local start, finish, line = text:find("solution%.%a+:(%d+)", from)
    if not start then
      return nil
    end
    local before = start > 1 and text:sub(start - 1, start - 1) or ""
    if not before:match("[%w_%.]") then
      return tonumber(line)
    end
    from = finish + 1
  end
end

local function clamp(line, line_count)
  return math.max(0, math.min((line or 1) - 1, math.max(0, line_count - 1)))
end

local function crash_diagnostics(data, line_count, messages)
  if data.timedOut then
    return { { lnum = 0, col = 0, message = messages.failure_timed_out } }
  end
  local message = first_line(data.stderr) or messages.failure_crashed
  return { { lnum = clamp(M.solution_line(data.stderr), line_count), col = 0, message = message } }
end

---Turns a failed test run into diagnostics on the solution: each failing test on the line it
---broke at, or on the first line when the failure never reached the solution.
---@param data table a btb test or submit --json answer
---@param line_count integer lines in the solution buffer
---@param messages table<string, string>
---@return { lnum: integer, col: integer, message: string }[]
function M.failure_diagnostics(data, line_count, messages)
  if not data or data.ok or data.error then
    return {}
  end
  if data.timedOut or data.crashed then
    return crash_diagnostics(data, line_count, messages)
  end
  local diagnostics = {}
  for _, failure in ipairs(data.failures or {}) do
    local why = first_line(failure.message)
    table.insert(diagnostics, {
      lnum = clamp(failure.line, line_count),
      col = 0,
      message = why and (failure.name .. ": " .. why) or failure.name,
    })
  end
  return diagnostics
end

---What the config needs to stage a run as a fight: the tests still standing, the exercise's title,
---whether it is the boss of a path's final level, whether it only tried the tests and the first test
---that fell. nil when the run counted no tests.
---@param data table a btb test or submit --json answer
---@return { id: string, remaining: integer, total: integer, ok: boolean, onsite: boolean, title?: string, practice: boolean, fallen?: string }|nil
function M.fight(data)
  if not data or not data.id or not data.total or data.total == 0 then
    return nil
  end
  local passed = data.passed or 0
  local first = type(data.failures) == "table" and data.failures[1] or nil
  return {
    id = data.id,
    remaining = data.total - passed,
    total = data.total,
    ok = data.ok == true,
    onsite = data.onsite == true,
    title = data.title,
    practice = data.practice == true,
    fallen = type(first) == "table" and first.name or nil,
  }
end

---What the stage says for a level up: the banner and the coach's own line for it, when she has one.
---@param passed table btb submit --json of a pass that leveled up
---@param messages table<string, string>
---@return string
function M.level_up_text(passed, messages)
  local banner = messages.level_up:format(passed.levelUp)
  local line = passed.persona and passed.persona.levelLine
  if type(line) ~= "string" or line == "" then
    return banner
  end
  return banner .. "\n\n" .. line
end

local LINE_MENTIONS =
  { "[Ll]ínea%s+(%d+)", "[Ll]ineas?%s+(%d+)", "[Ll]ines?%s+(%d+)", "%f[%w]L(%d+)" }

local function mentioned_line(text)
  for _, pattern in ipairs(LINE_MENTIONS) do
    local line = text:match(pattern)
    if line then
      return tonumber(line)
    end
  end
  return nil
end

---The review's remarks that name a line of the solution, ready to sit on that line.
---@param review string|nil Claude's review in markdown
---@return { line: integer, text: string }[]
function M.review_anchors(review)
  local anchors = {}
  for raw in tostring(review or ""):gmatch("[^\n]+") do
    local line = mentioned_line(raw)
    local text = vim.trim((raw:gsub("^%s*[-*]%s+", "")))
    if line and text ~= "" then
      table.insert(anchors, { line = line, text = text })
    end
  end
  return anchors
end

return M
