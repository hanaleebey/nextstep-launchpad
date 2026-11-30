// Public, static project reference. No account data, credentials or live queries.
export const documentationSections = [
  { id: "overview", title: "Project overview", group: "Start here" },
  { id: "about", title: "About the Project", group: "Start here" },
  { id: "setup", title: "Get the source & set up", group: "Start here" },
  { id: "requirements", title: "Design & requirements", group: "Technical reference" },
  { id: "system", title: "System architecture", group: "Technical reference" },
  { id: "data", title: "Data dictionary & model", group: "Technical reference" },
  { id: "modules", title: "Program modules", group: "Technical reference" },
  { id: "testing", title: "Testing & evidence", group: "Quality & operations" },
  { id: "acceptance", title: "Acceptance & changeover", group: "Quality & operations" },
  { id: "operations", title: "Operating the app", group: "Quality & operations" },
  { id: "help", title: "User guide & help", group: "Using NextStep" },
  { id: "library", title: "Document library", group: "Using NextStep" },
] as const;

export const githubRepositoryUrl = "https://github.com/hanaleebey/nextstep-launchpad";

export const requirements = [
  ["FR-01", "Decision offloading", "Present one next action with an explanation; students should not have to choose from a long work queue.", "Execute, buffer and re-plan engines"],
  ["FR-02", "Read-only coursework ingestion", "Validate a service-bound student Moodle token, read available courses/work and keep cached plans readable during outages.", "Connect → LMS provider → Moodle functions"],
  ["FR-03", "Explainable estimation", "Use measurable signals first, show confidence, preserve manual overrides and retain deterministic minutes if AI is unavailable.", "estimate.ts; process-sync.ts"],
  ["FR-04", "Weekly capacity", "Reserve time for bounded work; divide remaining weekly minutes among open-ended items. No fixed study window.", "allocate.ts; weekly_allocations"],
  ["FR-05", "Assignment-specific steps", "Use the assignment's instructions and completion criteria. A simple video is one Watch action, not a generic template.", "decompose.ts; ai-steps-persist.ts"],
  ["FR-06", "Timeboxed execution", "Show a countdown and Done / Blocked / Stopped at timebox controls; save real-assignment progress without duplicate completion.", "Execute; completeStep repository RPC"],
  ["FR-07", "Risk and recovery", "Label exhausted buffers No room to be behind; recommend a re-plan and explain its deadline impact.", "buffer.ts; replan.ts; activity_log"],
  ["FR-08", "Calibration", "Learn a per-type multiplier from usable actual-time samples; exclude untimed or suspect samples.", "calibrate.ts; estimate_events"],
  ["NFR-01", "Privacy and security", "Owner-scoped RLS, server-side external calls, encrypted Moodle token, no credential logging and no secrets in VITE_ variables.", "Migrations; function authentication; Connect"],
  ["NFR-02", "Accessibility", "Status labels plus icons, visible keyboard focus, readable contrast, reduced-motion support and no decorative Execute animation.", "Shared tokens and UI controls"],
  ["NFR-03", "Maintainability", "Typed domain objects, repository-only database access, replaceable LMS providers and small explainable planning functions.", "src/types; src/lib/db; src/lib/lms; src/lib/agent"],
  ["NFR-04", "Reproducibility", "Document independent configuration, ordered migrations, stable fixture seeds and evidence boundaries for local checks.", "README; seed.sql; check:local"],
];

export const dictionary = [
  ["users_settings", "user_id → Auth user", "weekly_available_hours: number; timezone: IANA string; display_name: nullable text; default_timebox_minutes: number; auto_plan_new_items: boolean", "Planning capacity and preferences; timestamps record creation/updates."],
  ["lms_connections", "id; user_id → Auth user", "provider: moodle | canvas | mock; site_url: nullable URL; token_encrypted: nullable ciphertext; connected_at: timestamp", "Saved connection. Canvas is reserved, not a current integration. Never display or log ciphertext/token."],
  ["courses", "id; user_id → Auth user", "lms_course_id: nullable text; name: text; code: nullable text", "Course identity. Unique per owner and LMS course ID."],
  ["assignments", "id; user_id; course_id → courses (nullable)", "lms_assignment_id; title; due_at: nullable timestamp; status: todo | in_progress | done; estimated_minutes: nullable number; estimate_source: signal | allocated | manual (nullable); estimated_is_manual: boolean; actual_minutes; progress_pct; buffer_state: green | amber | red", "Central work record. Unique per owner/LMS assignment ID; deadlines can be unknown."],
  ["steps", "id; assignment_id → assignments", "order_index: integer; title: text; timebox_minutes: number; done_criteria: string[] JSON; status: todo | done | blocked | stopped; scheduled_date: nullable ISO date", "Ordered next actions. Ownership inherited through the assignment, not a user_id field."],
  ["detected_items", "id; user_id; assignment_id → assignments (nullable)", "item_type: video | read | quiz | paper | post; title; source_course; signal_value; details: nullable text; estimated_minutes; confidence: high | medium | low; confirmed; estimated_is_manual", "Reviewable ingestion results. Explicit assignment references preserve manual edits."],
  ["weekly_allocations", "id; user_id; assignment_id → assignments", "week_start: Monday ISO date; allocated_minutes: number", "This week's per-item capacity slice, not a whole-project duration promise."],
  ["estimate_events", "id; assignment_id → assignments", "item_type; estimated_minutes; actual_minutes: nullable number; confidence; calibration_used: nullable boolean; excluded_reason: nullable text; ai_refined: boolean", "Calibration evidence; child ownership inherited through assignment."],
  ["calibration_multipliers", "user_id + item_type", "multiplier: number; sample_count: integer", "Per-owner learned pace by item type. See generated schema for complete keys/defaults."],
  ["activity_log", "id; user_id → Auth user", "kind: sync | estimate | replan | calibrate | complete; message: text; created_at: timestamp", "Plain-language record of what the system did."],
];

export const modules = [
  ["Views & routing", "src/components/; src/routes/", "Session, selected tab, provider/repository results, student actions", "Map, Execute, Running behind, Connect, Settings and public documentation", "Render the shared shell; route account-only screens through the authentication guard. Documentation is standalone and public."],
  ["Repository", "src/lib/db/index.ts", "Typed record IDs, inserts, edits and the signed-in Supabase session", "Domain rows or propagated database errors; saved progress", "Centralise table access. RLS enforces ownership; completeStep calls the completion RPC rather than recording the same completion twice."],
  ["LMS abstraction", "src/lib/lms/types.ts; index.ts; mockProvider.ts; moodleProvider.ts", "Connection state, demo preference, course/assignment IDs", "SiteInfo, Course[], Assignment[], CourseModule[]", "getLmsProvider chooses mock/live data. MoodleProvider uses saved UUIDs and bounded, deduplicated sync; cached data survives failures."],
  ["Sync processing", "src/lib/lms/moodle-sync.ts; process-sync.ts", "Authenticated sync response: items, signals, summary and warnings", "Persisted assignments and detected items with estimates", "Keep external access out of views; map signals to estimate inputs, retain manual estimates and link detections to assignments."],
  ["Estimation & refinement", "src/lib/agent/estimate.ts; persist-estimate.ts; agent-estimate-client.ts", "Duration, word count, quiz time limit/questions, target words, description/rubric", "{ minutes, confidence, signals[] }; optional sanitised AI steps", "Compute deterministic minutes first. Refinement failures keep them; stored results distinguish signal/manual/allocated origins."],
  ["Capacity allocation", "src/lib/agent/allocate.ts; allocate-persist.ts", "Weekly hours, selected week, deadlines, fixed/open-ended items", "Per-assignment minutes, remaining capacity and over-capacity flag; weekly rows", "Subtract bounded work then distribute the remainder by urgency under floor/deadline caps; normalise to fit and persist weekly slices."],
  ["Due-date inference", "src/lib/agent/infer-due.ts", "Ordered course items with known/unknown deadlines and effort", "Inferred deadlines and explanation", "Scan across sections; chain preceding work before later assessments with a default 120-minute lead. Trailing undated work stays undated."],
  ["Decomposition & planning", "src/lib/agent/decompose.ts; ai-steps.ts; ai-steps-persist.ts; connect-plan.ts", "Assignment instructions, estimated minutes, manual overrides and optional model output", "Ordered steps with timeboxes and good-enough criteria; confirmation summary", "Sanitise plans and preserve finished steps on rebuild. Simple videos have a local Watch plan. Ordinary tailored AI-only rebuild may stay unplanned when AI is absent."],
  ["Buffers", "src/lib/agent/buffer.ts", "Deadline, progress, estimate or weekly slice, weekly hours", "Slack in days, green/amber/red, why-this-now explanation", "Convert hours to daily minutes; subtract required workdays from days remaining; persist changed states. No deadline means infinite slack."],
  ["Re-planning", "src/lib/agent/replan.ts", "Remaining/blocked steps, risk item, weekly capacity, trigger", "Recommended simulation, placements, deadline impact and activity entry", "Compare triage/compress/partial simulations; runReplan is the persistence entry point. No claim that impossible workloads can always fit."],
  ["Session execution", "src/lib/session/; execute-view.tsx", "Next step, timebox, elapsed time, checklist and outcome", "Countdown, outcome, actual minutes and refreshed progress", "Track a timed session; persist real-row outcomes, refresh Map data and trigger recovery/calibration paths."],
  ["Calibration", "src/lib/agent/calibrate.ts; calibrate-flow.ts; calibrate-persist.ts", "Estimated/actual timed samples and current type multiplier", "Updated multiplier, inclusion/exclusion evidence and activity message", "Require three usable samples; blend toward the median ratio, clamp 0.6–1.8; check suspected forgotten timers before using them."],
  ["moodle-connect function", "supabase/functions/moodle-connect/", "Authenticated { siteUrl, token }; MOODLE_TOKEN_KEY server secret", "Site/user identity or typed { ok: false, error }", "Validate public HTTPS destination/token, call Moodle site info and store AES-GCM encrypted token. Malformed encryption-key exceptions remain a known gap."],
  ["moodle-sync function", "supabase/functions/moodle-sync/", "Authenticated {}; stored connection; optional YOUTUBE_API_KEY", "{ ok, partial, summary, warnings, items } or typed failure", "Decrypt token, call read-only Moodle APIs and resolve public video durations in batches up to 50. Partial failures do not erase cached coursework."],
  ["agent-estimate function", "supabase/functions/agent-estimate/", "Authenticated { mode: plan | refine, assignment }; optional model secrets", "{ minutes, confidence, steps } or { error: { code, message } }", "Call an OpenAI-compatible provider server-side. Model failures use typed HTTP 200 responses; missing/invalid authentication returns 401."],
  ["Quality & packaging tools", "src/security/; scripts/; src/test/", "Fixtures, committed migrations/seed, authorised test environment", "Vitest output, security JSON/PDF and Docker checkpoints", "Keep AI/live Moodle outside fixture/security runs. Clean-clone checks use only a disposable local stack exported from committed HEAD."],
];

export const testGroups = [
  ["Estimate, allocation & inference", "estimate.test.ts; allocate.test.ts; infer-due.test.ts; empty-announcement.test.ts", "Signal formulas, unknown inputs, quiz limits, short videos, budget caps, week slices and dependency lead times."],
  ["Planning, buffers & calibration", "decompose.test.ts; ai-steps.test.ts; buffer.test.ts; replan.test.ts; calibrate*.test.ts; estimate-refine.test.ts", "Plan sanitisation, specific/local paths, risk boundaries, re-plan simulations, sample exclusions and deterministic refinement fallback."],
  ["LMS & onboarding", "moodleProvider.test.ts; moodle-sync.test.ts; process-sync.test.ts; nextstep-shell.test.tsx", "Mock/live selection, sync deduplication, cached data, manual edits and detected-item persistence using fixtures."],
  ["Views, session & public access", "nextstep-shell.test.tsx; settings-view.test.ts; session tests; app-routing.test.tsx; documentation-access.test.ts", "Navigation/preferences, execution state, account guard and public documentation outside the authenticated shell."],
  ["Schema & packaging", "src/test/reproducibility.test.ts; function-packaging.test.ts; local-setup-contract.test.ts", "PGlite migration replay, RLS/grants, stable seeds, function authentication/missing-key contracts and safe Docker snapshot boundaries."],
  ["Security evidence", "src/security/; scripts/security-run.mjs", "S1–S6: anonymous access, cross-account reads, stored XSS, unsafe Connect inputs, sign-in abuse and resilience."],
];

// Curated public narrative, not the raw evidence object's owner/session metadata.
export const securityCases = [
  ["S1", "Anonymous function access", "HTTP 401 without a user session; no Moodle request.", "No product fix required."],
  ["S2", "Cross-account data reads", "Authorised second-account probe returned HTTP 200 with zero assignments, steps and courses from the other account.", "Owner-scoped RLS held."],
  ["S3", "Stored script injection", "Malicious name/title fixtures stayed escaped text, not executable HTML.", "Corrected a false-positive test assertion; React escaping already worked."],
  ["S4", "Unsafe Moodle destinations", "Non-HTTPS, local/private destinations and oversized tokens rejected before external fetch.", "Added destination and token validation. DNS rebinding still depends on egress controls."],
  ["S5", "Sign-in guessing/rate limits", "Historical authorised run: 35 invalid sign-ins → 30 HTTP 400 and 5 HTTP 429; no 5xx.", "Managed Supabase rate limit observed; not a new app-owned limiter."],
  ["S6", "Resilience & repeated completion", "Fixtures exercised extreme input and repeated Done actions.", "Made completion idempotent so repeated presses do not count a step twice."],
];

export const screens = [
  ["Map", "Overview + assignment list | 7-day timeline + activity", "Read deadlines, progress and labelled buffers. Open an assignment to inspect its steps and criteria."],
  ["Execute", "Assignment context → one next action → checklist + countdown → outcomes", "Done finishes the step; Blocked records a barrier; Stopped records ending at the timebox. Why this now explains the choice."],
  ["Running behind", "Risk alert → recommended re-plan → deadline impact → activity", "Review the system's proposed recovery, then accept it when appropriate."],
  ["Connect", "Connect your LMS → Auto-detect work → Confirm plan", "Enter the student token once, review signals/estimates, edit if needed and build the plan."],
  ["Settings", "Weekly hours + timezone → allocations → calibration → connection + documentation", "Change capacity/preferences, inspect weekly slices or use demo data. No fixed study window."],
];

export const troubleshooting = [
  ["Email link opens localhost or cannot connect", "Keep Vite running and open the email on the same computer. Match Supabase Site URL/Redirect URLs to Vite's exact origin (including port); request a fresh email. Leave VITE_PUBLIC_APP_URL blank for normal local testing."],
  ["Missing configuration / blank startup", "Fill VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY in .env, then restart Vite. Do not use a service-role/secret key or the unused VITE_SUPABASE_ANON_KEY name."],
  ["No rows after sign-up", "Confirm the session and ownership. SQL fixtures belong to a separate fixture UUID; new accounts cannot read them. Do not disable RLS to expose the seed."],
  ["Moodle access error or empty courses", "Check student enrolment, visible activities, service permissions, authorised-user rules and token expiry/IP restrictions with the Moodle administrator."],
  ["Moodle cannot connect", "Use a publicly reachable HTTPS site root. HTTP, localhost, private IPs and local hosts are intentionally blocked. Saved plans can still be read during outages."],
  ["Function returns 401", "Sign in to the same Supabase project used by the function. Check session expiry and gateway signing-key compatibility; keep handler authentication enabled."],
  ["No steps planned / AI unavailable", "Deterministic minutes survive, but ordinary tailored AI-only rebuild needs a configured, reachable model. Existing finished steps are preserved; generic templates are not silently substituted."],
  ["Unknown video duration", "Check public video availability, YouTube key/quota and exposed video ID. A usable stated length is honoured; otherwise the fallback is 20 minutes at low confidence."],
  ["Fresh demo calibration is empty", "Expected: MockProvider does not create persisted calibration samples. The SQL seed is a separate database fixture, not an automatic demo account."],
];

// Acceptance script: one row per check, with the result a reviewer should see.
export const acceptanceTests = [
  ["A-01", "Account and confirmation link", "Sign up, open the confirmation email, then reload the app.", "The link returns to the running app's own address (not an unreachable host), the session survives the reload and a default settings row exists."],
  ["A-02", "Capacity and timezone", "Set weekly available hours and timezone in Settings, then reload.", "Both values persist and the weekly allocation panel recomputes from the new hours."],
  ["A-03", "Demo coursework", "Enable demo data and open Map.", "Mock coursework appears with estimates, buffers and a timeline; no Moodle, model or YouTube credential is required."],
  ["A-04", "Live connection validation", "Submit an authorised HTTPS Moodle site with a service-bound student token, then repeat with an HTTP or local address.", "The valid pair returns site and user identity; unsafe or unreachable destinations are rejected before any external request."],
  ["A-05", "Auto-detect coursework", "Run sync twice in one session.", "Courses, sections, assignments, quizzes and calendar deadlines appear once as detected items with signal and confidence; the second run adds no duplicates."],
  ["A-06", "Estimate review and override", "Change one estimate, then run sync again.", "The edited value persists as a manual estimate and survives the later sync instead of being recalculated away."],
  ["A-07", "Plan confirmation", "Build the plan from detected work.", "Ordered steps with timeboxes and good-enough criteria are created and Map opens; work that cannot be planned stays visibly unplanned rather than receiving a generic template."],
  ["A-08", "One next action", "Open Execute.", "Exactly one step is shown with its checklist, countdown and a why-this-now explanation."],
  ["A-09", "Outcome recording", "Record Done on one step, Blocked on another and Stopped at timebox on a third.", "Only Done raises saved progress; Blocked triggers a re-plan; Stopped keeps its timed minutes as pace evidence. Repeated presses do not double-record anything."],
  ["A-10", "Risk and recovery", "Lower weekly hours or move a deadline closer until a buffer is exhausted.", "The assignment is labelled red with the text No room to be behind, one recommended re-plan is shown with its deadline impact, and activity records what the system did."],
  ["A-11", "Calibration", "Complete at least three usable timed steps.", "The per-type multiplier moves toward the observed ratio within 0.6–1.8 and an activity message explains the change; untimed samples are excluded."],
  ["A-12", "Owner isolation", "Sign in as a second authorised test account.", "The second account sees none of the first account's courses, assignments, steps or settings."],
  ["A-13", "Outage behaviour", "Make Moodle unreachable, then open Map and Execute.", "Saved coursework and plans remain readable; no demo rows are substituted silently and failures are reported rather than hidden."],
  ["A-14", "Accessibility", "Navigate Map and Execute using only the keyboard.", "Every control is reachable with a visible focus ring, status carries a label and icon rather than colour alone, and reduced-motion settings are respected."],
  ["A-15", "Public documentation", "Open /documentation while signed out.", "The full guide loads with navigation, diagrams and downloads, without any account data query."],
];

// Changeover methods for replacing the current way of tracking work.
export const cutoverMethods = [
  ["Parallel", "Keep the existing planner, syllabus or spreadsheet and run NextStep beside it for a period, comparing both each day.", "Lowest risk, highest effort: the student records work twice while trusting the new output.", "Best for the first week of use, when estimates and buffers are still unproven for this student."],
  ["Direct", "Retire the existing system at one moment; NextStep becomes the only source of what to do next.", "Fastest and cheapest, highest risk: a bad estimate or a missed assignment has no fallback.", "Only after parallel or pilot use has shown the plan is dependable, and never the night before a deadline."],
  ["Phased", "Change over in stages — by capability (ingestion, then estimates, then execution, then recovery) or by course.", "Moderate risk, longer calendar; each stage is checked before the next begins.", "Good when the semester is already running and one course at a time can be moved across."],
  ["Pilot", "Try the system on a small, bounded slice first — one course, one week, or one student — then extend it to the rest.", "Low risk and low cost; the result may not generalise to the full semester load.", "Natural fit here, because the primary user is also the developer and sole tester."],
];

// Extract → convert → load → verify for moving coursework into NextStep.
export const conversionStages = [
  ["Extract", "Read the existing sources without changing them: Moodle site information, enrolled courses, section/module contents, assignment and quiz metadata, calendar deadlines and completion status; public video durations in batches of up to 50.", "moodle-sync function using the stored encrypted connection", "Compare the extracted set against the student's own course list before loading anything."],
  ["Convert", "Turn raw records into domain rows: map to courses/assignments, derive minutes from measurable signals, infer suitable deadlines for undated work, and apply manual estimate overrides.", "process-sync plus the estimation, due-date inference and allocation modules", "Check the detected-item review: signals, confidence and estimates are shown for a person to confirm or correct."],
  ["Load", "Write the converted rows so the owner can read them, with duplicate protection on repeat runs.", "Repository writes to courses, assignments, steps, detected items and weekly allocations under owner-scoped RLS", "Run the load twice and confirm row counts do not grow; confirm unique owner/LMS IDs prevented duplicates."],
  ["Verify", "Prove the loaded data matches the source and the plan is usable.", "Saved-plan reads in Map/Execute; local seed fixture counts of 4 courses, 11 assignments and 31 steps", "Spot-check several estimates and deadlines against the original Moodle item, and confirm every manual edit survived."],
];

// The three Execute outcomes, as recorded by the current implementation.
export const executeOutcomes = [
  ["Done", "The step meets its good-enough criteria, or you judge the result sufficient and are closing it on purpose.", "The step is saved as done. Its timed minutes are kept as a pace sample. Saved assignment progress rises, because only Done steps are counted; the last Done step completes the assignment at 100%.", "Execute moves to the next open step. Nothing is re-planned."],
  ["Blocked", "Something outside the step stops you: missing access, unclear instructions, a file you do not have, or a question for the instructor.", "The step is saved as blocked. Its elapsed time is not treated as pace evidence, because the minutes were spent stuck rather than working. Saved progress does not rise.", "A re-plan runs immediately: buffers recompute, the blocked step moves to the back of its queue and returns to to-do, and Running behind plus the activity feed explain the change."],
  ["Stopped at timebox", "The timebox ended, or you chose to stop with it, before the step was finished — you are closing the burst honestly rather than calling the work complete.", "The step is saved as stopped. The timed minutes are kept as a pace sample, because that time was real work. Saved progress does not rise.", "No re-plan is triggered. The step keeps its stopped status, so Execute moves to the next open step; bring it back by reopening the assignment or accepting a re-plan."],
];