import { ArrowDown, ArrowRight, CheckCircle2, AlertTriangle, CircleAlert } from "lucide-react";

const stages = [
  ["01", "Ingest", "Read Moodle work"],
  ["02", "Estimate", "Signals + confidence"],
  ["03", "Allocate", "Weekly capacity"],
  ["04", "Plan", "Steps + buffers"],
  ["05", "Execute", "One timed action"],
  ["06", "Adapt", "Re-plan + calibrate"],
];

export function AgentLoopDiagram() {
  return <figure className="doc-figure">
    <ol className="doc-flow" aria-label="Agent processing loop">
      {stages.map(([number, title, detail]) => <li key={number}>
        <span className="doc-flow-number">{number}</span><strong>{title}</strong><span>{detail}</span>
        <ArrowRight className="doc-flow-arrow" size={16} aria-hidden="true" />
      </li>)}
    </ol>
    <figcaption>Figure 1. New coursework and actual work feed the next planning cycle. The student receives one action, not the full decision queue.</figcaption>
  </figure>;
}

export function ArchitectureDiagram() {
  return <figure className="doc-figure">
    <div className="doc-architecture">
      <div className="doc-diagram-node"><span>Student · browser</span><strong>React views + TanStack routes</strong><p>Map · Execute · Running behind · Connect · Settings</p></div>
      <div className="doc-arrow-label"><ArrowDown size={18} aria-hidden="true" /> Provider methods / repository calls</div>
      <div className="doc-diagram-node"><span>Application layer</span><strong>LmsProvider + database repository</strong><p>Typed data · pure planning engines · authenticated function clients</p></div>
      <div className="doc-diagram-branches">
        <div><div className="doc-arrow-label"><ArrowDown size={18} aria-hidden="true" /> Session + owner checks</div><div className="doc-diagram-node"><span>Supabase</span><strong>Auth + Postgres + RLS</strong><p>Owned coursework, steps, estimates and history</p></div></div>
        <div><div className="doc-arrow-label"><ArrowDown size={18} aria-hidden="true" /> Authenticated invocation</div><div className="doc-diagram-node"><span>Existing Deno Edge Functions</span><strong>Connect · Sync · Agent estimate</strong><p>Server-only secrets and external requests</p></div><div className="doc-arrow-label"><ArrowDown size={18} aria-hidden="true" /> Read-only Moodle / metadata / model calls</div><div className="doc-diagram-node"><strong>Moodle · YouTube · optional AI</strong><p>No direct browser access to these services</p></div></div>
      </div>
    </div>
    <figcaption>Figure 2. The checked-in application boundaries. Public documentation uses static content and does not enter the account-data path.</figcaption>
  </figure>;
}

export function ObjectModelDiagram() {
  return <figure className="doc-figure">
    <div className="doc-object-model">
      <div className="doc-diagram-node"><strong>Auth user</strong><p>1 owner → many courses, assignments and activity entries</p></div>
      <div className="doc-arrow-label"><ArrowDown size={18} aria-hidden="true" /> 1 → many</div>
      <div className="doc-diagram-node"><strong>Course</strong><p>Groups assignments through nullable course_id</p></div>
      <div className="doc-arrow-label"><ArrowDown size={18} aria-hidden="true" /> 1 → many</div>
      <div className="doc-diagram-node doc-node-primary"><strong>Assignment</strong><p>Deadline · effort · progress · buffer</p></div>
      <div className="doc-arrow-label"><ArrowDown size={18} aria-hidden="true" /> 1 → many linked records</div>
      <div className="doc-object-children">{["Steps", "Estimate events", "Weekly allocations", "Detected items"].map(title => <div className="doc-diagram-node" key={title}><strong>{title}</strong></div>)}</div>
      <p className="doc-diagram-note">User settings and calibration multipliers belong directly to the user. Steps and estimate events inherit ownership from their assignment. A detection may be unlinked until its assignment is identified.</p>
    </div>
    <figcaption>Figure 3. Logical object relationships; exact column definitions and constraints live in the migrations and generated schema.</figcaption>
  </figure>;
}

export function CapacityChart() {
  return <figure className="doc-figure">
    <h3>Worked example: a 10-hour week</h3>
    <div className="doc-capacity-label"><strong>600 minutes total</strong><span>Monday–Sunday capacity</span></div>
    <div className="doc-capacity-bar" role="img" aria-label="Example weekly capacity: 240 minutes fixed work, 360 minutes remaining for open-ended work"><span className="doc-capacity-fixed">240 min</span><span className="doc-capacity-free">360 min</span></div>
    <div className="doc-chart-legend"><span><i className="doc-swatch-fixed" /> Fixed / signal work: 40%</span><span><i className="doc-swatch-free" /> Open-ended capacity: 60%</span></div>
    <p>600 − 240 = 360 minutes available for weekly project slices. If fixed work reaches 600 minutes, the remaining budget is zero and the system flags over capacity.</p>
    <figcaption>Figure 4. Illustrative values, not your account data. Urgency and deadline caps determine each open-ended item's slice.</figcaption>
  </figure>;
}

export function BufferChart() {
  return <figure className="doc-figure">
    <div className="doc-buffer-chart">
      <div className="doc-buffer-red"><CircleAlert size={20} /><strong>No room to be behind</strong><span>Slack ≤ 0 days</span></div>
      <div className="doc-buffer-amber"><AlertTriangle size={20} /><strong>Tight</strong><span>0 &lt; slack ≤ 1 day</span></div>
      <div className="doc-buffer-green"><CheckCircle2 size={20} /><strong>On track</strong><span>Slack &gt; 1 day</span></div>
    </div>
    <figcaption>Figure 5. Buffer thresholds are inclusive at zero (red) and one day (amber). Each state has a label and icon as well as a colour.</figcaption>
  </figure>;
}