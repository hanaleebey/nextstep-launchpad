// Static, converted author reflection. Render as text; never inject document HTML.
export type ReflectionRun = { text: string; bold: boolean; italic: boolean };
export type ReflectionBlock =
  | { type: "heading"; text: string; id: string }
  | { type: "paragraph"; runs: ReflectionRun[] }
  | { type: "ordered" | "unordered"; items: ReflectionRun[][] }
  | { type: "table"; headers: string[]; rows: string[][] };
export const reflectionBlocks: ReflectionBlock[] = [
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "NextStep — An Adaptive Executive-Function Support System for College Students with ADHD",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Documentation section · Audrie Hana Lee Bey · IST 440W · November 2026",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "This section explains why NextStep exists, what research it rests on, who it was designed for, and what it set out to achieve. It is placed before the results because a result only means something against a stated problem: the evidence in Section 2 is evidence that particular claims in Section 1 were met, or were not.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "heading",
    "text": "1. Literature Review, Problem, User Design and Goals",
    "id": "about-1"
  },
  {
    "type": "heading",
    "text": "1.1 Literature review",
    "id": "about-1-1"
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "This survey is directly related to the project subject: it examines the research and the existing classes of solution that bear on executive-function support for college students with ADHD, and it evaluates each against the specific requirements of NextStep rather than summarizing them in the abstract. The literature spans five areas that rarely appear together: the neuropsychology of adult ADHD and executive function, the psychology of procrastination and time estimation, self-regulated learning and academic support technology, timeboxing as a study technique, and the more recent technical literature on learning analytics and tool-using language-model agents. Read separately, each area suggests a partial solution. Read together, they define the gap this project addresses.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "The problem is executive function, not ability. ",
        "bold": true,
        "italic": false
      },
      {
        "text": "The first finding is that the academic difficulty experienced by college students with ADHD is not primarily a difficulty with content. Rabin et al. (2011) connect academic procrastination to self-reported executive-function deficits — planning, organization, self-monitoring and inhibition — rather than to ability. Gray et al. (2016) find procrastination to be a salient impairment among college students with ADHD specifically, and Bolden and Fillauer (2020) show that executive functions mediate the relationship between procrastination and attention problems. Stevens et al. (2022), reviewing interventions associated with academic success for students with ADHD and learning disabilities, identify motivation and reduced procrastination as targets. The practical implication for design is that a support system should intervene at the point of starting and deciding, not at the point of explaining material.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Procrastination is a self-regulation problem, and it is treatable. ",
        "bold": true,
        "italic": false
      },
      {
        "text": "Procrastination is best understood here as a failure of self-regulation rather than a failure of character. Steel's (2007) meta-analysis frames it as quintessential self-regulatory failure, and Sirois et al. (2017) link it to maladaptive perfectionism — the tendency to delay finishing because a perfect version feels required. This matters because it explains a behaviour that looks like laziness but is closer to the opposite: the student is not avoiding the work, but avoiding an unacceptable version of it. Encouragingly, procrastination is responsive to structured intervention (Van Eerde & Klingsieck, 2018), which supports the premise that the executive-function layer can be scaffolded rather than merely described.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Existing planners presuppose the skill that is missing. ",
        "bold": true,
        "italic": false
      },
      {
        "text": "The second finding is that mainstream planning tools assume the very capacity their users lack. Calendars, to-do lists and task managers are mature and flexible, but in self-regulated learning terms they support the forethought and performance phases only if the learner already possesses the metacognitive skill to plan (Azevedo, 2005; Johnson & Davies, 2014). They also require manual entry of every task and every duration — a demand that is least sustainable for the population that most needs help. A planner does not decide what to do next; it presents the decision back to the user, which is precisely where the target user stalls.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Assistive technology targets the right construct but stays siloed. ",
        "bold": true,
        "italic": false
      },
      {
        "text": "ADHD-specific assistive technology moves closer to the right construct. Black and Hattingh's (2020) systematic review maps assistive technology for ADHD across mobile, application-based and computer-based modalities, with emphasis on time management and planning; Oliveira et al. (2025) propose a personalized digital solution for task organization and time management; and coaching that targets executive function has been associated with improved academic outcomes for university students with ADHD (Parker et al., 2011). These systems target executive function directly, but they tend to be standalone silos: they do not ingest the student's real coursework, they require upfront configuration, and their evidence base is often preliminary. The student is asked to maintain the tool on top of the course load the tool is supposed to manage.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Analytics and AI assistants inform, but do not act. ",
        "bold": true,
        "italic": false
      },
      {
        "text": "Learning analytics demonstrates that the data needed for this kind of support already exists. LMS telemetry is rich and predictive of performance (Dietz-Uhler & Hurn, 2013; Chen & Cui, 2020; Ranjeeth et al., 2020; Hasan et al., 2020). But these systems are typically oriented toward instructors or institutions, and they surface information without orchestrating action: a dashboard can tell a student they are behind, but not what to do in the next fifteen minutes. The same gap appears in AI study assistants. LLM-based tools reduce content friction, but research on generative-AI study environments finds that metacognitive support must be deliberately designed in for learning benefits to appear (Wang et al., 2025; Xu et al., 2025). Most existing assistants remain conversational responders rather than proactive agents: they answer when asked, but do not monitor deadlines, decompose work unprompted, or model progress over time.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Timeboxing works, but only as a technique. ",
        "bold": true,
        "italic": false
      },
      {
        "text": "Timeboxing supplies a mechanism the other approaches lack. The Pomodoro Technique (Cirillo, 2018) divides work into fixed intervals, and Ogut's (2025) scoping review examines its effects on attention and time management during study; Rejón-Guardia et al. (2018) link time-management competence to student effectiveness. A bounded interval lowers the activation energy for starting, and a fixed budget prevents open-ended drift. But timeboxing is a technique, not a system: it does not decide what to work on, does not know the deadline, and does not adapt when the student falls behind. The user must remember to apply it, which returns the burden to the person least able to carry it.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Estimation is where the design can intervene. ",
        "bold": true,
        "italic": false
      },
      {
        "text": "The third finding concerns time estimation itself. Individuals reliably underestimate their own task completion times — the planning fallacy (Buehler et al., 1994). Crucially, the bias shrinks when tasks are explicitly unpacked into their components (Kruger & Evans, 2004). This turns decomposition from a convenience feature into an intervention: breaking an assignment into concrete steps is not merely easier to start, it produces a better estimate. That estimate can also be automated from signals already present in the coursework — reading rate applied to word counts, exact video duration from the YouTube Data API, per-question heuristics for quizzes, and word- or page-target heuristics for writing — so the student is not asked to supply the number that the planning fallacy makes them worst at producing.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Agents are an implementation choice, not the contribution. ",
        "bold": true,
        "italic": false
      },
      {
        "text": "Finally, the technical literature suggests how these pieces might be held together. Recent surveys formalize the architecture of language-model agents — a model coupled with tool invocation, memory and iterative control (Luo et al., 2025; Plaat et al., 2025) — and tool-learning work catalogs how models select and invoke external functions (Qu et al., 2025). Such an agent is not the only way to deliver these capabilities; estimation, scheduling and buffer computation can be implemented with conventional algorithms. It is relevant because one adaptive mechanism can interpret unstructured content, decompose tasks and revise a plan, where separate bespoke components would otherwise be required. The risks — mis-selected tools, hallucination, cost, and an unbounded loop — are engineering problems to mitigate, not reasons to avoid the approach.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "The review also examined concrete examples of each approach, not only the research literature, because the project's contribution is defined as much by what existing products do not do as by what the studies recommend:",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "unordered",
    "items": [
      [
        {
          "text": "Mainstream planners and task managers (calendar applications, Todoist, Notion-style databases). These are the closest everyday comparison and the reason the problem is often misdiagnosed: they schedule reliably, but every task and duration is typed by the user, and the choice of what to do next is handed back to the student (Azevedo, 2005; Johnson & Davies, 2014).",
          "bold": false,
          "italic": false
        }
      ],
      [
        {
          "text": "ADHD-specific organizer and coaching applications, as mapped in Black and Hattingh's (2020) review and exemplified by Oliveira et al.'s (2025) personalized task-organization prototype. These target the correct construct and demonstrate that executive-function support is a viable product category, but they are standalone: the student configures and maintains them separately from actual coursework, and the evidence for them is often preliminary.",
          "bold": false,
          "italic": false
        }
      ],
      [
        {
          "text": "Pomodoro and focus timers (Cirillo, 2018; Ogut, 2025). These are the clearest working example of the mechanism this project adopts — a fixed interval that lowers the cost of starting — and equally clear evidence of its limit: the timer does not know what is due, which assignment matters, or whether the student is falling behind.",
          "bold": false,
          "italic": false
        }
      ],
      [
        {
          "text": "Open-source AI study assistants such as studyield and elyaitra, reviewed in Section 2.4 of the literature review. Both are syllabus-bound: they help a student study material they already have, but neither ingests the live course shell, decomposes an assignment into steps, or tracks a deadline. They are useful examples of the conversational pattern this project deliberately does not repeat.",
          "bold": false,
          "italic": false
        }
      ],
      [
        {
          "text": "LMS learning-analytics dashboards of the kind evaluated by Dietz-Uhler and Hurn (2013) and Chen and Cui (2020). These show that the required data is available and predictive, and they are the strongest evidence that an LMS can be read programmatically — while also showing the orientation problem: the dashboard reports to an instructor or administrator, not to the student at 9 p.m. with an assignment due at midnight.",
          "bold": false,
          "italic": false
        }
      ],
      [
        {
          "text": "Tool-using agent frameworks such as the Vercel AI SDK and LangGraph, together with the agent surveys of Luo et al. (2025), Plaat et al. (2025) and Qu et al. (2025). These are implementation examples rather than competing products; they demonstrate that one bounded agent loop can perform extraction, decomposition and re-planning, which is why this project adopts that architecture instead of building a separate module for each.",
          "bold": false,
          "italic": false
        }
      ]
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "The gap. ",
        "bold": true,
        "italic": false
      },
      {
        "text": "Taken together, the literature reveals a gap rather than a missing feature. Assistive technology targets executive function but is siloed and configuration-heavy; AI assistants are conversational but not proactive; planners schedule but do not scaffold execution; learning analytics observe but do not act; timeboxing bounds effort but does not decide or adapt; and automated estimation makes zero-input durations possible but is rarely connected to any of the above. No reviewed solution combines autonomous LMS ingestion, zero-input time estimation, task unpacking into timeboxes with explicit done-criteria, a buffer/slack model, and personal calibration for this population. That combination — not the use of any particular technology — is the project's contribution.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "table",
    "headers": [
      "Approach",
      "What it contributes",
      "What it leaves unresolved"
    ],
    "rows": [
      [
        "Traditional planners (calendars, to-do lists)",
        "Familiar, mature scheduling; low cost.",
        "Assume planning ability; require manual entry; no executive-function support."
      ],
      [
        "ADHD-specific assistive technology",
        "Targets executive function directly; behavioural grounding.",
        "Standalone silos; configuration-heavy; no real coursework; often preliminary evidence."
      ],
      [
        "Timeboxing / Pomodoro",
        "Lowers activation energy; bounds effort; counters drift.",
        "A technique, not a system; no prioritization, deadlines or adaptation."
      ],
      [
        "AI study assistants / chatbots",
        "Reduces content friction; flexible interface.",
        "Reactive, not proactive; no deadline awareness; weak workload integration."
      ],
      [
        "Learning analytics / LMS dashboards",
        "Rich, predictive LMS data.",
        "Instructor-facing; informs rather than acts; not moment-to-moment."
      ],
      [
        "Tool-using language-model agents",
        "Autonomous, multi-step, adaptive; integrates tools and memory.",
        "Reliability and hallucination risk; cost; requires bounded loop engineering."
      ],
      [
        "Automated time estimation",
        "Enables zero-input estimates; corrects for the planning fallacy.",
        "Uncertain for inaccessible material; needs calibration; heuristic rates vary."
      ]
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Table 1. What each reviewed approach contributes, and the gap it leaves for this project.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "heading",
    "text": "1.2 Problem statement",
    "id": "about-1-2"
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "The literature describes a population whose difficulty begins after they know what is due. College students with ADHD face impairments in task initiation, prioritization, time estimation and follow-through (Rabin et al., 2011; Gray et al., 2016). The tools available to them either assume those capacities already exist (Azevedo, 2005; Johnson & Davies, 2014) or require the student to maintain a second system on top of the course load. The result is not ignorance about deadlines. It is a repeated failure to convert a known deadline into a started task, followed by late submission, avoidable stress, and a self-narrative of laziness that the evidence does not support.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Three gaps follow. ",
        "bold": true,
        "italic": false
      },
      {
        "text": "Three specific gaps follow from the review. First, the decision burden: the student is handed a list and must choose, at the exact moment when choosing is hardest. Second, the entry burden: every existing tool depends on manual data entry, which is least sustainable for the population that most needs the data. Third, the estimation burden: the student is asked to predict durations for work they have not yet unpacked, in a population prone to the planning fallacy (Buehler et al., 1994) and to perfectionist delay (Sirois et al., 2017).",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Problem statement. ",
        "bold": true,
        "italic": false
      },
      {
        "text": "College students with ADHD do not need another place to record what is due. They need a system that decides what to do next, defines a bounded and good-enough version of it, estimates how long it will take without asking, and tells them honestly when there is no longer room to be behind.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "heading",
    "text": "1.3 User design",
    "id": "about-1-3"
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Who the design is for. ",
        "bold": true,
        "italic": false
      },
      {
        "text": "The primary user is a full-time college student with ADHD carrying four or five courses, working in short and unpredictable windows, who opens a laptop in a moment of avoidance rather than in a moment of planning. The design moment is not the start of the semester. It is the first ten minutes of an assignment, when the student has enough time to begin and not enough executive capacity to decide where. A secondary user is any student with executive-function difficulty who does not have a diagnosis; the design does not depend on one. Instructors and accessibility staff are stakeholders but not users of the version described here.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "A designer inside the population. ",
        "bold": true,
        "italic": false
      },
      {
        "text": "The builder is a member of the target population, which is both the project's main design advantage and its main evidentiary limitation. It gave direct access to the failure mode being designed against and made it possible to reject features that looked reasonable but added decisions. It also means the pilot is a sample of one, a limitation returned to in Section 2.4.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Eight design principles follow from the literature. They are stated as commitments because each one rules out a feature that would otherwise seem sensible:",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "ordered",
    "items": [
      [
        {
          "text": "Decide, do not present a menu. The system chooses the order and surfaces exactly one action, offloading the prioritization decision that the literature identifies as the point of failure (Rabin et al., 2011; Steel, 2007).",
          "bold": false,
          "italic": false
        }
      ],
      [
        {
          "text": "Bound every action in time. Every step carries a fixed timebox, and the student is told to stop at the boundary whether or not the step is finished. This operationalizes Cirillo (2018) and directly counters Parkinson's law and perfectionist expansion (Sirois et al., 2017).",
          "bold": false,
          "italic": false
        }
      ],
      [
        {
          "text": "Define “done” before starting. Each step has an explicit good-enough criterion, so the standard is settled before perfectionism can raise it, consistent with the unpacking effect (Kruger & Evans, 2004).",
          "bold": false,
          "italic": false
        }
      ],
      [
        {
          "text": "Ask for nothing the system can measure. Durations are derived from word counts, video length, question counts and rubric targets; manual entry is a fallback, not the default. This answers the sustainability problem in existing planners and assistive tools (Black & Hattingh, 2020).",
          "bold": false,
          "italic": false
        }
      ],
      [
        {
          "text": "Make time visible and honest. A buffer value — days to deadline minus remaining estimated effort divided by daily free time — produces Green, Yellow and Red states, including an explicit “no room to be behind” warning. The planning fallacy becomes a displayed quantity rather than advice.",
          "bold": false,
          "italic": false
        }
      ],
      [
        {
          "text": "Design for the overwhelmed moment. Starting must take no more than two interactions; the screen is low-distraction; status is conveyed by label and icon as well as colour; the interface is keyboard-navigable (NFR-1, NFR-5).",
          "bold": false,
          "italic": false
        }
      ],
      [
        {
          "text": "Learn from what actually happened. Recorded actual times calibrate future estimates per person and per activity type, so the system's model of the student improves with use.",
          "bold": false,
          "italic": false
        }
      ],
      [
        {
          "text": "Keep the reasoning inspectable. Estimation, buffer and re-planning decisions are logged and explainable, so the student can see why an action was chosen and the builder can defend every part of the system.",
          "bold": false,
          "italic": false
        }
      ]
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Two views, one agent. ",
        "bold": true,
        "italic": false
      },
      {
        "text": "The interface expresses these principles in two views rather than one. The Map view shows the whole semester — assignments, deadlines, decomposed steps, progress and a buffer indicator per assignment — for the user who needs to see that the situation is finite and bounded. The Execute view shows a single card: what to do now, a countdown, and three responses — Done, Blocked, and Stopped at timebox. The two views serve different cognitive modes, planning and doing, and neither replaces the other. The Execute view is the design's central claim: it removes the choice instead of presenting it.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "How the design was developed. ",
        "bold": true,
        "italic": false
      },
      {
        "text": "The design process adapted the Double Diamond model used in IST 440W. Discovery combined the literature review with first-person observation and a comparable-product review of existing study planners. Definition produced the problem statement above together with the functional and non-functional specifications (FR-1 to FR-11, NFR-1 to NFR-8). Development produced low-fidelity sketches of the Map view, the Execute view, and the connect-and-estimate flow, followed by a high-fidelity interactive mockup that was used to settle layout and interaction questions before implementation. Delivery moved the design into a working application, then into security testing and documentation. The sketches and mockups are retained as design evidence; they are the record of what was rejected as well as what was built.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "heading",
    "text": "1.4 Goals and success criteria",
    "id": "about-1-4"
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "The project goal was to build and demonstrate a single-user web application that removes the executive-function layer of coursework from the student: it ingests real coursework, estimates effort automatically, decomposes assignments into timeboxed next actions with explicit done-criteria, quantifies remaining room to be behind, and re-plans when the student falls behind. The goals below translate that statement into checkable claims, each tied to a gap identified in Section 1.2.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "table",
    "headers": [
      "Goal",
      "Problem addressed",
      "Success criterion"
    ],
    "rows": [
      [
        "G1. Ingest coursework without manual entry",
        "Entry burden",
        "Courses, assignments and module items retrieved from the LMS; no student-typed task list required."
      ],
      [
        "G2. Estimate duration from measurable signals",
        "Estimation burden",
        "Automatic estimates for at least 90% of detected items, each with a confidence level (NFR-4)."
      ],
      [
        "G3. Decompose into timeboxed steps with done-criteria",
        "Perfectionism and open-ended drift",
        "Every step has a timebox and a written good-enough criterion before it is shown."
      ],
      [
        "G4. Surface one next action",
        "Decision burden",
        "An action is startable in no more than two interactions; no task list is the primary interaction (NFR-1)."
      ],
      [
        "G5. Quantify buffer and warn when it is gone",
        "Planning fallacy and late submission",
        "Green / Yellow / Red state per assignment, including an explicit “no room to be behind” state."
      ],
      [
        "G6. Re-plan when behind",
        "Rigid plans that collapse",
        "A Blocked or behind report produces one revised plan and recomputed buffers."
      ],
      [
        "G7. Calibrate to the individual",
        "Estimates that ignore the person",
        "Actual-versus-estimated time recorded; estimates within ±25% after calibration (target, not yet demonstrated)."
      ],
      [
        "G8. Keep student data safe and the system explainable",
        "Trust and adoption",
        "Row-level security on all tables; adversarial checks blocked; every component documented (NFR-6, NFR-7)."
      ]
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Table 2. Project goals, the problem gap each addresses, and how each was to be judged.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Non-goals. ",
        "bold": true,
        "italic": false
      },
      {
        "text": "The project was explicitly not intended to be a general-purpose chatbot, a clinical or therapeutic intervention, a multi-user commercial product, a replacement for course material, or a grading tool. It was also not intended, in this version, to serve students at institutions that do not grant API access — a constraint that became central to the results.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Section 2 reports which of these goals were met, which were met only at the level of design, and which could not be evaluated at all.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "heading",
    "text": "2. Results, Conclusions, and Future Work",
    "id": "about-2"
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "This section reports what was built, what the evidence supports, and what remains. Each result is read against the problem statement in Section 1.2: the question is not only whether the application runs, but whether it addresses the decision, entry and estimation burdens that motivated it.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "heading",
    "text": "2.1 What the project produced",
    "id": "about-2-1"
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "The product. ",
        "bold": true,
        "italic": false
      },
      {
        "text": "At the end of the semester NextStep is a working single-user web application. It reads coursework from a Moodle site, estimates how long each item will take, breaks assignments into timeboxed steps with explicit good-enough criteria, computes how much room to be behind remains on each assignment, and presents a single next action with a countdown. The loop closes: Done, Blocked and Stopped are recorded, buffers recompute, and the re-planner produces one revised plan. The Canvas integration described in Section 1 became a Moodle integration after a student token could not be obtained, and the build platform moved from Base44 to Lovable, with the backend on an owned Supabase project.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "The evidence is specific rather than asserted:",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "unordered",
    "items": [
      [
        {
          "text": "148 AI prompts logged with purpose, outcome and artefact, covering the build from the first application shell to the last security fix.",
          "bold": false,
          "italic": false
        }
      ],
      [
        {
          "text": "129 hours of recorded effort, 92 of them after the tooling stabilised.",
          "bold": false,
          "italic": false
        }
      ],
      [
        {
          "text": "Three Edge Functions deployed to a Supabase project owned by the author, with row-level security on all nine tables.",
          "bold": false,
          "italic": false
        }
      ],
      [
        {
          "text": "Six adversarial security checks — unauthenticated function calls, cross-tenant reads, stored XSS, hostile connection input, authentication abuse and resource exhaustion. All six were blocked, and every fix was verified by re-running the attack that found it.",
          "bold": false,
          "italic": false
        }
      ],
      [
        {
          "text": "A 17-page security report and a live /test-report page that regenerates its own evidence from the last run.",
          "bold": false,
          "italic": false
        }
      ]
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "What that evidence is, and is not. ",
        "bold": true,
        "italic": false
      },
      {
        "text": "What exists at the end of the semester is therefore a product that can be inspected, attacked and demonstrated — not one that has been lived with. That distinction runs through everything below.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "heading",
    "text": "2.2 What worked, and why it matters to the problem",
    "id": "about-2-2"
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "The estimation bet. ",
        "bold": true,
        "italic": false
      },
      {
        "text": "The two central design bets from Section 1.3 paid off. Autonomous estimation — measuring video length, word counts and question counts rather than asking the student to type durations — is the feature that makes the product usable by the person it targets. It removes the entry burden that makes planners and assistive tools unsustainable (Black & Hattingh, 2020; Johnson & Davies, 2014), and it produces the unpacked estimate that reduces the planning fallacy (Buehler et al., 1994; Kruger & Evans, 2004).",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "The decision-offloading bet. ",
        "bold": true,
        "italic": false
      },
      {
        "text": "Decision offloading also survived contact with the build. The one-action card does something a to-do list cannot, because it removes the choice instead of presenting it. This is the most direct answer the project offers to the decision burden in Section 1.2, and it is the part of the interface that is hardest to evaluate without real users: it behaves as designed, but whether it changes what a student does in the first ten minutes is exactly what was not measured.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "The scaffolding features. ",
        "bold": true,
        "italic": false
      },
      {
        "text": "Timeboxing and done-criteria were straightforward to implement and are visible in every step: a fixed budget, a stop rule, and a written standard of good enough. The buffer engine turns the planning fallacy into a displayed quantity — a Green, Yellow or Red state with an explicit “no room to be behind” warning — rather than advice the student must apply in the moment. These features are design arguments grounded in the literature (Cirillo, 2018; Kruger & Evans, 2004), not measured interventions, and Section 2.4 treats them accordingly.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "The build approach. ",
        "bold": true,
        "italic": false
      },
      {
        "text": "The AI-assisted build also worked better than expected as an engineering approach. Moving the model call into an owned Edge Function and making the provider a configuration value meant that a rate-limit failure became a three-secret change rather than a rewrite. That decision came from pressure rather than foresight, but it is the one that kept the project moving when the first provider's free tier proved unusable.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "heading",
    "text": "2.3 The challenges",
    "id": "about-2-3"
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Time management. ",
        "bold": true,
        "italic": false
      },
      {
        "text": "The plan assumed a weekly capacity of five to ten hours; the work did not fit that shape. Long build sessions were followed by weeks in which nothing moved, and the testing phase finished 25 days after its baseline. The tracker records that slip rather than smoothing it, because a project about honest time estimation should not misreport its own.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Planning under constant pivots. ",
        "bold": true,
        "italic": false
      },
      {
        "text": "Much of the planning difficulty was not estimating effort but absorbing change. Canvas was abandoned for Moodle when a student token could not be obtained; Base44 was abandoned for Lovable for GitHub portability; the backend moved to an owned Supabase project; the model provider changed twice; scope was cut and then partially restored. Each pivot invalidated part of the plan, and rebuilding the plan after each one cost more time than the pivot itself.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Recording the work log by hand. ",
        "bold": true,
        "italic": false
      },
      {
        "text": "Hours were reconstructed after the fact from memory and timestamps, which produced a log that drifted from reality — at one point a single day recorded 29 hours of work, and the whole log had to be re-timed against measured session spans. The lesson is not that logging is tedious. It is that retrospective logging is unreliable in exactly the dimension this project cares about, which is time.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "The trial that expired. ",
        "bold": true,
        "italic": false
      },
      {
        "text": "The Moodle site used for the integration was a 30-day trial, and it ended before the project did. Every demonstration since has run on cached rows or demo data. For the final demonstration a new Moodle had to be rebuilt by hand — one course with several assignments seeded manually — which is a day of work that produces no new functionality.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "heading",
    "text": "2.4 What did not work: the limits of the evidence",
    "id": "about-2-4"
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "The central limitation. ",
        "bold": true,
        "italic": false
      },
      {
        "text": "The evaluation is thin, and that is the project's central weakness. NextStep was built, tested for security and demonstrated, but it was never used on a real assignment. Not once, for a live deadline, with a mark attached. Every claim about executive-function support is therefore a design argument, not a measured result.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "ordered",
    "items": [
      [
        {
          "text": "Estimate accuracy was never measured. The calibration loop exists, records actual time and refuses untrustworthy samples, but with no sustained use there are almost no samples to learn from. The ±25% accuracy target in Table 2 remains unmet — not because the mechanism failed, but because the data never accumulated.",
          "bold": false,
          "italic": false
        }
      ],
      [
        {
          "text": "Usability testing was descoped. The plan called for three to five participants; what happened was a pilot by the builder. No external student has touched the application.",
          "bold": false,
          "italic": false
        }
      ],
      [
        {
          "text": "The integration does not generalise. Token-based connection works only on a Moodle site where the user is an administrator. A real student at a university cannot use it without institutional approval — the same wall that stopped Canvas at the start, and the reason LTI 1.3 appears in Section 2.6.",
          "bold": false,
          "italic": false
        }
      ]
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Reading the limits against the problem. ",
        "bold": true,
        "italic": false
      },
      {
        "text": "Two of the three burdens identified in Section 1.2 were addressed at the level of implementation: the entry burden, through autonomous estimation, and the decision burden, through the one-action card. The third — whether either change alters behaviour under a real deadline — was not tested. The gap between those statements is the honest summary of this project.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "heading",
    "text": "2.5 Conclusions",
    "id": "about-2-5"
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "The concept is buildable. ",
        "bold": true,
        "italic": false
      },
      {
        "text": "The project supports three conclusions. First, the executive-function layer is a legitimate target for software. The literature says the difficulty is initiation, prioritization and estimation rather than content (Rabin et al., 2011; Gray et al., 2016; Bolden & Fillauer, 2020), and the build shows that each of those can be instrumented: coursework can be ingested, effort can be estimated from signals, work can be decomposed, slack can be computed, and a single action can be presented.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "The system can be trusted with the data it needs. ",
        "bold": true,
        "italic": false
      },
      {
        "text": "Second, the safety properties hold under deliberate attack. Six adversarial checks were run, all six were blocked, and each fix was verified by repeating the attack. Row-level security covers all nine tables. For a system that reads a student's coursework and holds an access token, this is not a secondary result; it is the condition under which the product could be used at all.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "The contribution is a design argument, not yet a measured effect. ",
        "bold": true,
        "italic": false
      },
      {
        "text": "Third, the design bets are the part worth keeping. Autonomous estimation and decision offloading are the two features that distinguish NextStep from the planners, dashboards and assistants reviewed in Section 1.1, and both survived the build. What the project does not show is that they help anyone concentrate, start earlier or submit on time. A working application and a demonstrated benefit are different claims, and this project establishes the first, not the second.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "The project as its own case. ",
        "bold": true,
        "italic": false
      },
      {
        "text": "There is an irony worth recording. A project about honest time estimation misjudged its own schedule, and a project about removing manual logging reconstructed its work log by hand. Those are not incidental embarrassments; they are field evidence for the thesis. The executive-function layer is difficult even when the person building the tool understands it, which is precisely why a tool that carries part of it is worth pursuing.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "heading",
    "text": "2.6 Future work",
    "id": "about-2-6"
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Priority one: evidence. ",
        "bold": true,
        "italic": false
      },
      {
        "text": "The work that matters most now is not more features. It is evidence.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "ordered",
    "items": [
      [
        {
          "text": "Use it for one real course for four weeks. Ten assignments, timed honestly, no demo data — the first real calibration samples, and the only way to know whether the estimates are within tolerance.",
          "bold": false,
          "italic": false
        }
      ],
      [
        {
          "text": "Run the accuracy study the earlier phase promised. Compare every estimate to its actual, report the error distribution, and tune the allocation floor and cap against real weeks rather than assumed ones.",
          "bold": false,
          "italic": false
        }
      ],
      [
        {
          "text": "Recruit three students for a week each. Not a laboratory study — three people, their own coursework, and a diary recording whether the one-action card was ever opened.",
          "bold": false,
          "italic": false
        }
      ],
      [
        {
          "text": "Replace token connection with LTI 1.3, the change that turns a demonstration into something a university could enable for its students.",
          "bold": false,
          "italic": false
        }
      ],
      [
        {
          "text": "Add a syllabus-PDF import path, so the application is useful the moment a student has no API access — which is most of them.",
          "bold": false,
          "italic": false
        }
      ]
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Funding and running costs. ",
        "bold": true,
        "italic": false
      },
      {
        "text": "Development was entirely out of pocket, and the total ran into the hundreds of dollars across the semester: the app-builder subscription, the Supabase project, model credits and Moodle hosting. That constraint shaped technical decisions in ways that were not always good. The first provider's free tier allowed ten requests a minute, which is less than a single sync needs, so the provider changed mid-build under pressure rather than by choice. With a small budget the correct sequence would have been to buy capacity first and design second, because free-tier limits arrived as interruptions at the worst possible moments.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "What I would do differently. ",
        "bold": true,
        "italic": false
      },
      {
        "text": "The retrospective is short and specific:",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "unordered",
    "items": [
      [
        {
          "text": "Treat LMS access as the long pole and solve it in week two. The Canvas token problem was foreseeable and cost weeks; self-hosting Moodle was the right workaround, but it should have been the first decision, not the fourth.",
          "bold": false,
          "italic": false
        }
      ],
      [
        {
          "text": "Instrument before building. Actual-versus-estimated logging should have existed in the first version, so every later week produced data instead of only features.",
          "bold": false,
          "italic": false
        }
      ],
      [
        {
          "text": "Automate the work log. Sessions should record themselves — start time, end time, task, prompt count — instead of being reconstructed afterwards. A log written by hand at midnight is a fiction with good intentions.",
          "bold": false,
          "italic": false
        }
      ],
      [
        {
          "text": "Separate proving the connection from testing the product. A disposable mock Moodle should hold test coursework, kept apart from the site used to show the connector works. Conflating “does the integration function” with “does this help with real coursework” made both harder to test, and meant one expired site broke both at once.",
          "bold": false,
          "italic": false
        }
      ],
      [
        {
          "text": "Recruit testers early. Three people in October would have changed the interface more than three more features did.",
          "bold": false,
          "italic": false
        }
      ],
      [
        {
          "text": "Build one vertical slice to completion — one course, five assignments, connect through to re-plan — before widening.",
          "bold": false,
          "italic": false
        }
      ]
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "A narrower question next time. ",
        "bold": true,
        "italic": false
      },
      {
        "text": "The project would be worth repeating, but with a narrower question. The subject was right: executive function, not study content, is the problem the builder actually has and can test first-hand, and it is the part of student life that off-the-shelf planners ignore. The scope of the question, not the subject, is what should change. A question that fits in one semester and produces a result rather than a demonstration would be: does a single next action with a fixed timebox increase task initiation, compared with an equivalent task list, for a student with ADHD? That study needs no institutional access. The platform built here is its apparatus; the study itself is the contribution this project did not get to make.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "heading",
    "text": "2.7 Closing",
    "id": "about-2-7"
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "NextStep answers the problem in Section 1.2 at the level of design: it demonstrates that the decision, entry and estimation burdens can be carried by software rather than left to the student. It does not yet answer the problem at the level of behaviour. The version worth keeping is smaller than the version submitted — a timer, an execute view and one honest next action — because the parts that change what a person does in the first ten minutes of an assignment are the parts that matter, and everything else is scaffolding around them.",
        "bold": false,
        "italic": true
      }
    ]
  },
  {
    "type": "heading",
    "text": "References",
    "id": "about-references"
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Azevedo, R. (2005). Using hypermedia as a metacognitive tool for enhancing student learning? The role of self-regulated learning. Educational Psychologist, 40(4), 199–209.",
        "bold": false,
        "italic": false
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Black, E., & Hattingh, M. (2020). Assistive technology for ADHD: A systematic literature review. International Conference on Innovative Technologies and Learning. https://doi.org/10.1007/978-3-030-63885-6_56",
        "bold": false,
        "italic": false
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Bolden, J., & Fillauer, J. P. (2020). “Tomorrow is the busiest day of the week”: Executive functions mediate the relation between procrastination and attention problems. Journal of American College Health. https://doi.org/10.1080/07448481.2019.1626399",
        "bold": false,
        "italic": false
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Buehler, R., Griffin, D., & Ross, M. (1994). Exploring the “planning fallacy”: Why people underestimate their task completion times. Journal of Personality and Social Psychology, 67(3), 366–381. https://doi.org/10.1037/0022-3514.67.3.366",
        "bold": false,
        "italic": false
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Chen, F., & Cui, Y. (2020). Utilizing student time series behaviour in learning management systems for early prediction of course performance. Journal of Learning Analytics, 7(2). https://doi.org/10.18608/jla.2020.72.5",
        "bold": false,
        "italic": false
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Cirillo, F. (2018). The Pomodoro Technique: The acclaimed time-management system that has transformed how we work. Currency.",
        "bold": false,
        "italic": false
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Dietz-Uhler, B., & Hurn, J. E. (2013). Using learning analytics to predict (and improve) student success: A faculty perspective. Journal of Interactive Online Learning, 12(1).",
        "bold": false,
        "italic": false
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Gray, S. A., Fettes, P., Woltering, S., et al. (2016). Symptom manifestation and impairments in college students with ADHD. Journal of Learning Disabilities. https://doi.org/10.1177/0022219415576523",
        "bold": false,
        "italic": false
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Hasan, R., Palaniappan, S., Mahmood, S., & Abbas, A. (2020). Predicting student performance in higher educational institutions using video learning analytics and data mining techniques. Applied Sciences, 10(11), 3894. https://doi.org/10.3390/app10113894",
        "bold": false,
        "italic": false
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Johnson, G., & Davies, S. (2014). Self-regulated learning in digital environments: Theory, research, praxis. British Journal of Research.",
        "bold": false,
        "italic": false
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Kruger, J., & Evans, M. (2004). If you don't want to be late, enumerate: Unpacking reduces the planning fallacy. Journal of Experimental Social Psychology, 40(5), 586–598. https://doi.org/10.1016/j.jesp.2003.11.001",
        "bold": false,
        "italic": false
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Luo, J., Zhang, W., Yuan, Y., et al. (2025). Large language model agent: A survey on methodology, applications and challenges. arXiv:2503.21460. https://arxiv.org/abs/2503.21460",
        "bold": false,
        "italic": false
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Ogut, E. (2025). Assessing the efficacy of the Pomodoro technique in enhancing anatomy lesson retention during study sessions: A scoping review. BMC Medical Education. https://doi.org/10.1186/s12909-025-08001-0",
        "bold": false,
        "italic": false
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Oliveira, J., Rocha, T., & Barroso, J. (2025). A personalized digital solution to assist task organization and time management for people with ADHD. Studies in Health Technology and Informatics. https://doi.org/10.1007/978-3-032-01628-7_44",
        "bold": false,
        "italic": false
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Parker, D. R., Hoffman, S. F., Sawilowsky, S., & Rolands, L. (2011). An examination of the effects of ADHD coaching on university students' executive functioning. Journal of Postsecondary Education and Disability, 24(2).",
        "bold": false,
        "italic": false
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Plaat, A., van Duijn, M., van Stein, N., & Preuss, M. (2025). Agentic large language models, a survey. Journal of Artificial Intelligence Research. https://doi.org/10.1613/jair.1.18675",
        "bold": false,
        "italic": false
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Qu, C., Dai, S., Wei, X., et al. (2025). Tool learning with large language models: A survey. Frontiers of Computer Science. https://doi.org/10.1007/s11704-024-40678-2",
        "bold": false,
        "italic": false
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Rabin, L. A., Fogel, J., & Nutter-Upham, K. E. (2011). Academic procrastination in college students: The role of self-reported executive function. Journal of Clinical and Experimental Neuropsychology, 33(3), 344–357. https://doi.org/10.1080/13803395.2010.518597",
        "bold": false,
        "italic": false
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Ranjeeth, S., Latchoumi, T. P., & Paul, P. V. (2020). A survey on predictive models of learning analytics. Procedia Computer Science, 167, 37–46. https://doi.org/10.1016/j.procs.2020.03.180",
        "bold": false,
        "italic": false
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Rejón-Guardia, F., García-Sastre, M. A., & Orfila-Sintes, F. (2018). The time management competence and the effectiveness of the university student. EDULEARN18 Proceedings.",
        "bold": false,
        "italic": false
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Sirois, F. M., Molnar, D. S., & Hirsch, J. K. (2017). A meta-analytic and conceptual update on the associations between procrastination and multidimensional perfectionism. European Journal of Personality, 31(2), 137–159. https://doi.org/10.1002/per.2098",
        "bold": false,
        "italic": false
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Steel, P. (2007). The nature of procrastination: A meta-analytic and theoretical review of quintessential self-regulatory failure. Psychological Bulletin, 133(1), 65–94. https://doi.org/10.1037/0033-2909.133.1.65",
        "bold": false,
        "italic": false
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Stevens, A. E., Abu-Ramadan, T. M., & Hartung, C. M. (2022). Promoting academic success in college students with ADHD and LD: A systematic literature review to identify intervention targets. Journal of American College Health. https://doi.org/10.1080/07448481.2020.1862127",
        "bold": false,
        "italic": false
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Van Eerde, W., & Klingsieck, K. B. (2018). Overcoming procrastination? A meta-analysis of intervention studies. Educational Research Review, 25, 73–85. https://doi.org/10.1016/j.edurev.2018.09.002",
        "bold": false,
        "italic": false
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Wang, P., Liu, T., Yang, Y., & Xiang, X. (2025). Optimizing self-regulated learning: A mixed-methods study on GAI's impact on undergraduate task strategies and metacognition. British Journal of Educational Technology. https://doi.org/10.1111/bjet.70018",
        "bold": false,
        "italic": false
      }
    ]
  },
  {
    "type": "paragraph",
    "runs": [
      {
        "text": "Xu, X., Qiao, L., Cheng, N., & Liu, H. (2025). Enhancing self-regulated learning and learning experience in generative AI environments: The critical role of metacognitive support. British Journal of Educational Technology. https://doi.org/10.1111/bjet.13599",
        "bold": false,
        "italic": false
      }
    ]
  }
];
