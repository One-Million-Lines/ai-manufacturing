# Manufacturing Learning Studio

## Complete Product, Content, UX, Visual, and Client-Side Implementation Specification

**Document status:** Implementation-ready specification  
**Version:** 1.0  
**Prepared:** 27 August 2026  
**Product type:** Browser-based, client-side-only learning application  
**Primary audience:** Beginners through technology professionals who need practical manufacturing fluency  
**Reference style:** A structured enterprise dashboard with a dark navigation rail, light workspace, compact metrics, clear diagrams, guided learning, and interactive assessments

---

## 1. Product vision

Manufacturing Learning Studio is an interactive, visual learning environment that teaches how manufacturing works before explaining how software, data, analytics, and AI can improve it.

The product must make a learner able to:

1. Recognize the operating language used by plant managers, manufacturing engineers, quality teams, maintenance teams, supply-chain planners, and IT/OT architects.
2. Explain Lean, Six Sigma, TPM, OEE, ISA-95, the automation pyramid, demand planning, inventory optimization, supplier risk, and S&OP in plain language and in professional language.
3. Calculate core operational metrics and interpret what they imply.
4. Trace a business or production problem from the physical event through sensors, controls, operational software, enterprise systems, data platforms, AI models, and human action.
5. Compare how the same concept changes across discrete, batch/process, and regulated manufacturing.
6. Choose an appropriate class of technology for a problem without immediately jumping to a vendor or using AI where simpler process improvement is sufficient.
7. Explain the data, integration, security, governance, operating-model, and change-management prerequisites behind an industrial AI use case.
8. Evaluate market-ready products by category and understand where each belongs in the architecture.

The central teaching principle is:

> Physical process → operational problem → manufacturing framework → measurable loss → data required → software/AI option → human decision or action → verified business outcome.

The application must never teach “AI first.” Every technology lesson begins with a real operational situation and ends with a measurable operational result.

---

## 2. Product boundaries

### 2.1 In scope

- A complete self-paced curriculum embedded as static local content.
- Interactive diagrams, calculators, simulations, scenarios, comparisons, quizzes, and mastery tracking.
- Three industry labs:
  - Automotive assembly: discrete, high-volume, sequence-sensitive manufacturing.
  - Food and beverage: batch/process production with perishability, cleaning, recipes, and yield constraints.
  - Pharmaceutical manufacturing: regulated batch production with validation, traceability, data-integrity, and release constraints.
- A technology landscape covering common market-ready product categories and representative tools.
- Offline-capable progress storage, bookmarks, notes, and assessments.
- Export/import of the learner’s progress as a local JSON file.
- Responsive desktop and tablet experience, with a usable mobile reading mode.
- Accessibility aligned to WCAG 2.2 AA.

### 2.2 Out of scope for version 1

- User accounts, server-side authentication, cloud synchronization, payments, or multi-user classrooms.
- Live vendor APIs, live factory connections, live sensor ingestion, or production control.
- A hosted LLM, remote chatbot, or any feature that uploads learner content.
- Certification with an accredited external body.
- Real-time collaboration or instructor administration.
- Vendor pricing, rankings, procurement recommendations, or claims that one vendor is universally “best.”
- Control of actual equipment. All plant interactions are simulations.

### 2.3 Client-side-only requirement

The entire application must run in the browser after static assets load. It may be deployed to any static host. There must be:

- no custom backend;
- no database server;
- no telemetry by default;
- no remote content dependency required for normal operation;
- no secrets or API keys in the bundle;
- no calls to vendor APIs;
- no runtime dependence on an LLM.

All learning content, sample datasets, diagrams, formula definitions, questions, and product references ship with the application. External reference links may open in a new tab but are never required to complete a lesson.

---

## 3. Audience and learning levels

### 3.1 Personas

| Persona | Starting point | Desired outcome | UX emphasis |
|---|---|---|---|
| Curious beginner | Little or no factory exposure | Understand the factory as a system and speak the basic vocabulary | Analogies, annotated diagrams, low-jargon explanations |
| Technology professional | Strong IT/data/cloud knowledge, weak manufacturing knowledge | Translate between operational needs and technology architecture | ISA-95, IT/OT differences, data lineage, use-case canvases |
| Operations professional | Strong manufacturing experience, limited AI/data background | Understand modern software and AI options without hype | Problem-first AI explanations and tool categories |
| Consultant or presales architect | Broad knowledge but uneven depth | Structure discovery, map value, and explain trade-offs credibly | Cross-industry comparisons, discovery questions, solution maps |
| Student or career changer | Needs a guided sequence and proof of retention | Build a coherent foundation and pass scenario assessments | Learning path, checkpoints, mastery dashboard |

### 3.2 Three explanation layers

Every major concept must support a visible explanation switch:

- **Simple:** everyday language and analogy.
- **Practical:** factory example, formula or workflow, and typical failure.
- **Professional:** precise terminology, architectural implications, limitations, and related standards.

Example for OEE:

- Simple: “A score showing how much of the time a machine made good products at the intended speed.”
- Practical: “Availability × Performance × Quality, using planned production time as the boundary.”
- Professional: “A loss-accounting metric whose usefulness depends on consistent boundaries, ideal-cycle assumptions, reason codes, and separation from schedule loss.”

The learner’s selected explanation level persists locally but can be changed on any lesson.

### 3.3 Mastery scale

Use a five-level mastery model rather than a single completion percentage:

1. **Recognize** — identify the term and its purpose.
2. **Explain** — describe it accurately in plain language.
3. **Calculate** — use its formula or workflow.
4. **Apply** — choose and use it in a realistic scenario.
5. **Connect** — link it to systems, data, AI, security, and business value.

Mastery is tracked per concept and per domain. Reading alone can raise a concept only to level 2. Levels 3–5 require successful interactions or assessments.

---

## 4. Information architecture

### 4.1 Primary navigation

Replicate the density and clarity of the supplied governance-learning UI, but use original manufacturing-specific labels and content.

**OVERVIEW**

- Overview
- Learning Path
- Manufacturing Map

**FOUNDATIONS**

- Factory Fundamentals
- Lean
- Six Sigma
- TPM & Maintenance
- OEE & Metrics
- ISA-95 & Automation
- Supply Chain & S&OP

**PRACTICE**

- Calculators & Simulators
- Industry Labs
- Problem Explorer
- Factory Field Guide
- Case Notebook

**DIGITAL & AI**

- Digital Engineering & PLM
- Industrial Data
- AI Use Cases
- Edge, Cloud & Integration
- OT Security & Governance
- Technology Landscape

**ASSESS**

- Knowledge Checks
- Scenario Assessment
- Mastery & Evidence
- Glossary
- References

**UTILITY**

- Bookmarks & Notes
- Settings
- Reset / Import / Export

The left rail is collapsible. In collapsed state, retain icons and tooltips. On mobile it becomes a modal drawer.

### 4.2 Routes

Use stable, human-readable routes:

```text
/
/learn
/learn/:moduleSlug
/learn/:moduleSlug/:lessonSlug
/map
/simulators
/simulators/oee
/simulators/vsm
/simulators/inventory
/simulators/bullwhip
/simulators/maintenance
/industries
/industries/automotive
/industries/food-beverage
/industries/pharma
/problems
/problems/:problemSlug
/field-guide
/engineering
/ai-data
/architecture
/security
/tools
/assessments
/assessments/scenario
/mastery
/glossary
/references
/notes
/settings
```

### 4.3 Global search

The top bar contains a client-side search field with the placeholder:

> Search concepts, losses, systems, AI use cases, tools…

Search across titles, aliases, body text, glossary terms, industries, tool categories, and problem statements. Results are grouped by type and show a short excerpt plus the learning level. Keyboard shortcut: `/` or `Cmd/Ctrl+K`.

### 4.4 Cross-linking model

Every concept page must link to:

- concepts it depends on;
- concepts it improves or measures;
- relevant industry examples;
- relevant simulator;
- related software categories;
- related AI use cases;
- common misconceptions;
- assessment items.

Example relationship chain:

```text
Unplanned stop → Availability loss → OEE → TPM planned maintenance
→ vibration/temperature data → anomaly detection → CMMS work order
→ technician inspection → avoided downtime → verified availability change
```

---

## 5. Visual design system

### 5.1 Overall style

The product should feel like a serious operating console that is inviting enough for learning:

- dark navy left navigation;
- very light gray application background;
- white cards with subtle gray borders and soft shadows;
- deep navy text;
- teal/cyan primary accent for learning and healthy states;
- blue for information and architecture;
- amber for attention, uncertainty, or partial mastery;
- red only for risk, failures, defects, and incorrect results;
- green for completed, controlled, or improved states.

Do not imitate the supplied product name, logo, data, or exact components. Reuse only the design language: structured navigation, compact KPI cards, clear workspace, explanatory callouts, and dashboard-grade charts.

### 5.2 Design tokens

```css
--nav-950: #101c36;
--nav-900: #162541;
--nav-active: #183d59;
--canvas: #f6f8fb;
--surface: #ffffff;
--surface-muted: #f1f4f8;
--border: #d8e0ea;
--text-strong: #142039;
--text: #33415c;
--text-muted: #64728b;
--primary: #0891b2;
--primary-soft: #e6f6fa;
--info: #2563eb;
--success: #16835d;
--warning: #e48600;
--danger: #d92d20;
--focus: #7c3aed;
```

Typography: Inter or a system-sans fallback. Use tabular numerals for metrics and calculations. Default content width is 1440 px with a 240 px navigation rail. Lesson reading column should not exceed 860 px, while diagram and simulator pages may use the full workspace.

### 5.3 Core components

- `AppShell`
- `SidebarSection`, `SidebarItem`, `SidebarCollapse`
- `TopBar`, `GlobalSearch`, `Breadcrumbs`
- `MetricCard`, `ComparisonCard`, `ConceptCard`
- `LessonHeader`, `LearningObjectives`, `ExplanationLevelSwitch`
- `AnalogyCallout`, `FactoryExample`, `MisconceptionCallout`, `SafetyCallout`
- `FormulaBlock`, `VariableLegend`, `WorkedExample`
- `InteractiveDiagram`, `ChartPanel`, `DataTable`
- `KnowledgeCheck`, `ScenarioDecision`, `FeedbackPanel`
- `MasteryBadge`, `EvidenceChip`, `ProgressRing`
- `IndustrySwitcher`, `ArchitectureLayerBadge`
- `ToolCategoryCard`, `VendorProductChip`
- `GlossaryPopover`, `SourceLink`, `BookmarkButton`, `NotePanel`

### 5.4 Accessibility

- Full keyboard operation, visible focus, and logical focus order.
- Never encode meaning by color alone.
- Text alternatives for every chart and diagram.
- A data-table view for every visualization.
- Reduced-motion preference disables animated conveyors, transitions, and chart tweening.
- Minimum 4.5:1 text contrast and 3:1 component contrast.
- Touch target minimum 44 × 44 px.
- Screen-reader announcements for changed simulation results.
- Formulas have plain-language descriptions.

---

## 6. Overview dashboard

### 6.1 Purpose

Give the learner an honest summary of progress and show what to do next. Avoid one misleading “knowledge score.” Use separate indicators, each with a tooltip explaining its calculation.

### 6.2 Primary metric cards

1. **Concept mastery** — weighted average of the 1–5 levels.
2. **Learning completion** — lessons completed / applicable lessons.
3. **Calculation confidence** — correct calculator challenges / attempted.
4. **Scenario readiness** — weighted score from applied cases.
5. **Evidence earned** — count of demonstrated competencies, not pages visited.

Under the cards, show an information banner:

> These indicators measure different things. Finishing a lesson is not the same as being able to calculate a metric or make a sound factory decision.

### 6.3 Secondary cards

- Concepts needing review.
- Incorrect answers not yet resolved.
- Simulations completed.
- Industry cases completed.
- Bookmarked topics.

### 6.4 Dashboard visuals

**Manufacturing mastery radar:** Lean, Quality, Maintenance, Metrics, Automation, Supply Chain, Industrial Data, AI, Security, and Value Realization. Scale 0–5.

**Foundations vs digital capability comparison:** two horizontal bars. The copy should explain that digital fluency should not substantially outrun manufacturing foundations.

**Learning path map:** shows completed, available, recommended, and locked challenge modules. Modules are not truly blocked; the learner may bypass the recommendation after acknowledging prerequisites.

**Recent evidence list:** “Calculated OEE from a shift log,” “Traced a defect from camera to quality hold,” “Selected edge inference for a latency-constrained inspection.”

---

## 7. Curriculum map

### 7.1 Curriculum sequence

| Phase | Modules | Intended mastery |
|---|---|---|
| 0. Orientation | Factory as a system; manufacturing types; roles | Recognize and explain |
| 1. Operational excellence | Lean; Six Sigma; TPM; OEE | Explain, calculate, apply |
| 2. Factory architecture | ISA-95; automation; data flow; IT/OT | Explain and connect |
| 3. Supply chain | Demand; inventory; risk; S&OP | Calculate and apply |
| 4. Industry labs | Automotive; food and beverage; pharma | Apply and compare |
| 5. Digital foundation | Digital engineering; industrial data; edge/cloud; integration; security | Connect |
| 6. AI applications | Maintenance; quality; planning; optimization; worker support | Apply and evaluate |
| 7. Capstone | End-to-end problem-to-value solution | Connect and defend |

### 7.2 Standard lesson pattern

Every lesson follows the same cognitive rhythm:

1. **Observe:** a short factory situation.
2. **Name:** introduce the concept and vocabulary.
3. **Understand:** explain with analogy and visual.
4. **Work:** calculate, sort, map, or decide.
5. **Transfer:** compare across industries.
6. **Digitize:** show relevant data and software only after the process is clear.
7. **Check:** answer a knowledge check with feedback.
8. **Connect:** link to adjacent concepts.

Estimated lesson lengths are 8–18 minutes. Provide “Quick pass” and “Deep dive” content blocks.

---

## 8. Detailed curriculum and required content

## Module 0 — The factory as a system

### Lesson 0.1: What manufacturing does

**Learning objectives**

- Distinguish inputs, transformation, outputs, and feedback.
- Recognize material, information, cash, and decision flows.
- Explain why local optimization can hurt the total system.

**Required teaching copy**

Manufacturing converts inputs—materials, energy, labor, machine time, knowledge, and capital—into a repeatable output. A factory is not merely a set of machines. It is a coordinated system of physical flow and information flow. Material moves toward a finished product, while information moves in both directions: orders and plans move toward production; status, quality results, consumption, and exceptions move back toward planners and managers.

Use the restaurant analogy. The customer order resembles a sales order. The menu and recipe resemble a bill of materials and routing. The kitchen stations resemble work centers. Ingredients resemble raw material. The expediter resembles production control. A plate returned by the customer resembles a quality escape. Buying more ovens will not improve output if plating is the bottleneck.

**Visual:** animated “four flows” factory map. Toggle material, information, decision, and cash flows independently.

**Interaction:** learner clicks a delayed order and traces its possible causes through supplier, inventory, machine, quality, and dispatch nodes.

### Lesson 0.2: Manufacturing types

Teach these categories:

- **Discrete:** countable units assembled from parts; examples: cars, machines, electronics.
- **Batch:** a defined quantity produced together under a recipe or procedure; examples: medicine, baked goods, paint.
- **Continuous/process:** material flows continuously and is measured by volume, mass, or energy; examples: chemicals, refining, paper.
- **Job shop / high mix, low volume:** customized orders with varied routes; examples: tooling, prototypes, specialized machinery.

**Comparison visual:** one screen with four production metaphors: LEGO assembly, cooking a pot, running water through a treatment plant, and a tailor’s workshop.

**Required table:** compare unit of production, routing, changeovers, traceability, dominant constraints, common quality measures, and typical systems.

### Lesson 0.3: People and decisions

Cover operator, team leader, production supervisor, manufacturing engineer, quality engineer, maintenance/reliability engineer, planner, supply-chain manager, plant manager, OT engineer, IT/data team, and finance.

**Interaction:** “Who owns the next action?” The learner assigns an alarm, defect, late material, forecast change, and cyber alert to the initial responder and collaborators. Feedback must stress shared responsibility and escalation, not simplistic single ownership.

---

## Module 1 — Lean manufacturing

### Lesson 1.1: Value and waste

**Core definition:** Lean is a management system for maximizing customer value while minimizing waste and improving flow. It is not simply headcount reduction or cost cutting.

Teach the eight wastes using **TIMWOODS**:

| Waste | Factory meaning | Everyday analogy | Example signal |
|---|---|---|---|
| Transportation | Unnecessary material movement | Carrying groceries between rooms before storing them | Excess forklift travel |
| Inventory | More raw material, WIP, or finished goods than needed | Food expiring in an overfilled refrigerator | High days of inventory |
| Motion | Unnecessary human or equipment movement | Walking to another room for a tool repeatedly | Long operator travel path |
| Waiting | Idle people, material, or equipment | Waiting at a checkout with an unopened register | Queue time, blocked/starved states |
| Overproduction | Producing earlier or more than demand | Cooking ten meals for two people | Finished-goods growth |
| Overprocessing | Work that adds no customer value | Re-entering the same form three times | Duplicate inspection/data entry |
| Defects | Scrap, rework, concessions, returns | Remaking a misprinted document | First-pass yield loss |
| Skills / talent | Not using people’s knowledge | Ignoring the person who does the work daily | Repeated unresolved friction |

**Visual:** interactive factory scene with at least 12 hotspots. Learners identify the waste and receive an explanation. Some hotspots contain more than one waste to teach ambiguity.

### Lesson 1.2: Flow, pull, and takt

Teach:

- flow versus queues;
- push versus pull;
- takt time as available production time divided by customer demand;
- cycle time as actual time between completed units;
- lead time as elapsed time from request to delivery;
- work in process;
- Little’s Law as a conceptual relationship: WIP = throughput × flow time, with boundary and stability caveats.

**Analogy:** a congested highway can contain many cars while moving few people to their destination. High WIP can make a factory look busy while lengthening lead time.

**Mini-calculator:** available time 420 minutes, demand 210 units → takt = 2 minutes/unit. Let the learner compare three stations with cycle times 1.5, 2.4, and 1.8 minutes and identify the capacity problem.

### Lesson 1.3: Core Lean tools

Teach each tool with purpose, steps, artifact, and misuse:

- **5S:** Sort, Set in order, Shine, Standardize, Sustain. Emphasize that 5S creates visible, stable conditions; it is not a cosmetic cleanup campaign.
- **Value Stream Mapping:** current-state material/information flow, timeline, bottlenecks, future state, and improvement plan.
- **Kanban:** visual replenishment signal that limits WIP and supports pull; not merely a task board.
- **Kaizen:** continuous improvement by the people doing the work; workshops are one form, not the entire concept.
- **Standard work:** agreed current best method, expected sequence, time, and work-in-process; a baseline for improvement rather than a ban on thinking.
- **Poka-yoke:** mistake-proofing that prevents an error or makes it immediately visible.
- **SMED:** reduce changeover time by separating internal work (machine stopped) from external work (machine can run), converting work where possible, and streamlining the remainder.

**VSM simulator:** learner arranges supplier, receiving, processes, inventory triangles, information system, customer, and timeline. It must calculate processing time, waiting time, total lead time, value-added ratio, and identify the largest queue.

### Lesson 1.4: Lean and digital technology

Teach “digitize only after understanding.” A dashboard that displays waste does not remove it. Examples:

- Electronic Kanban can accelerate replenishment signals.
- Digital work instructions can reduce searching, motion, and variation.
- Process mining can reveal handoff and waiting patterns in transactional workflows.
- Location data can reveal transport and motion, subject to worker privacy.
- MES timestamps can support a VSM, but system timestamps must be reconciled to physical reality.

**Decision challenge:** choose between rearranging a tool station, adding a sensor, buying an MES module, or training a model for four problems. At least two problems should have a non-AI answer.

---

## Module 2 — Six Sigma and quality

### Lesson 2.1: Variation and defects

Explain common-cause versus special-cause variation. Use the analogy of commute time: normal day-to-day fluctuation is common cause; a road closure is a special cause. Improving the system addresses common causes; investigating a specific event addresses a special cause.

Define:

- defect;
- defect opportunity;
- unit;
- yield;
- first-pass yield;
- defect rate;
- DPMO = defects / (units × opportunities per unit) × 1,000,000.

Explain that “six sigma = 3.4 defects per million opportunities” is a convention based on a particular long-term shift assumption and should not be treated as a universal law or direct product-level guarantee.

### Lesson 2.2: DMAIC

Teach the five phases as an evidence-based improvement workflow:

| Phase | Key question | Typical outputs | Common digital support |
|---|---|---|---|
| Define | What problem matters and to whom? | Charter, scope, customer need, CTQ | Voice-of-customer analysis, process repository |
| Measure | What is happening now, and can we trust the measurement? | Baseline, operational definitions, measurement-system check | MES/QMS data, data profiling |
| Analyze | Why does it happen? | Verified causes, statistical relationships | SPC, hypothesis tests, process mining, ML exploration |
| Improve | What change addresses the cause? | Tested countermeasure, pilot result | Simulation, optimization, controlled experiment |
| Control | How will gains persist? | Control plan, ownership, monitoring, response plan | SPC alerts, standard work, dashboards, workflow |

**Interaction:** sort 15 project activities into DMAIC phases. Ambiguous items may belong to more than one phase; feedback explains context.

### Lesson 2.3: Quality tools

Teach SIPOC, Pareto chart, fishbone/Ishikawa diagram, 5 Whys, histogram, scatter plot, control chart, process capability, FMEA, and measurement system analysis at an introductory level.

Critical distinction: specification limits come from requirements; control limits come from process behavior. A stable process can still produce outside specification, and an unstable process may temporarily produce within specification.

**SPC visual:** allow the learner to toggle normal variation, a mean shift, an increasing trend, and one extreme point. Do not train “any point near a line is bad”; show explicit simplified detection rules and label them educational rather than a full statistical package.

**Pareto interaction:** sort defect causes and see cumulative contribution. Ask whether fixing the largest category is always sufficient; explain feasibility, severity, safety, and interaction effects.

### Lesson 2.4: AI and quality

Compare:

- rule-based inspection;
- traditional machine vision;
- deep-learning visual inspection;
- multivariate anomaly detection;
- predictive quality before final inspection;
- generative AI for deviation summarization or controlled-document assistance.

Required caution: a model score is not automatically a quality decision. The solution requires labeled examples, lighting and camera control, false-accept/false-reject thresholds, traceability, model/version monitoring, and a defined action such as reject, hold, reinspect, or alert.

---

## Module 3 — TPM, reliability, and maintenance

### Lesson 3.1: Maintenance strategies

Compare:

- Reactive: repair after failure.
- Preventive: maintain on time or usage interval.
- Condition-based: act when measured condition crosses a rule.
- Predictive: estimate degradation, probability of failure, or remaining useful life.
- Prescriptive: recommend an action considering risk, capacity, labor, and parts.

Use the health analogy carefully: reactive is emergency treatment, preventive is a scheduled checkup, condition-based responds to measured blood pressure, predictive estimates risk, and prescriptive proposes the next intervention. Emphasize that machines are not people and the analogy only explains timing.

### Lesson 3.2: Total Productive Maintenance

Teach TPM as a culture and operating system for maximizing equipment effectiveness through participation across operations and maintenance.

Required eight-pillar overview:

1. Autonomous maintenance.
2. Planned maintenance.
3. Focused improvement.
4. Quality maintenance.
5. Early equipment management.
6. Training and education.
7. Safety, health, and environment.
8. Office TPM / administrative support.

Explain that pillar naming varies across TPM traditions. The tool should show a note rather than pretending there is one universal wording.

Map TPM’s six big equipment losses to OEE:

- Breakdowns and setup/changeover → availability.
- Small stops and reduced speed → performance.
- Startup rejects and production rejects → quality.

### Lesson 3.3: Reliability metrics and failure thinking

Teach MTBF, MTTR, failure mode, criticality, condition indicator, work order, and spare-part constraint.

- MTBF = operating time / number of failures for repairable assets, within a defined observation boundary.
- MTTR = total repair time / number of repairs.
- Availability approximation = MTBF / (MTBF + MTTR), with a note that operational availability may include additional delays.

**Maintenance simulator:** a line has assets with different failure frequency, repair duration, bottleneck impact, and spare-part lead time. The learner allocates a limited maintenance budget. The score must consider production risk rather than rewarding maintenance on every asset.

### Lesson 3.4: Predictive maintenance end to end

Required flow:

1. Select a critical, failure-prone asset and a decision worth improving.
2. Define failure modes and the prediction horizon needed for action.
3. Acquire relevant signals: vibration, temperature, current, pressure, speed, load, alarms, maintenance history, operating context.
4. Clean, synchronize, and contextualize signals by asset and operating state.
5. Start with thresholds and trends; add anomaly detection or supervised models only when justified.
6. Validate against maintenance evidence and false alarms.
7. Integrate insight into the CMMS/EAM workflow.
8. Let a qualified person inspect and decide.
9. Record action and outcome for feedback.
10. Measure avoided downtime, maintenance efficiency, and precision of alerts.

**Anti-pattern callout:** “Predict failure” without specifying failure mode, horizon, response, and economic consequence is not an implementation-ready use case.

---

## Module 4 — OEE and operational metrics

### Lesson 4.1: OEE boundaries and formula

Required formula:

```text
Availability = Run Time / Planned Production Time
Performance = (Ideal Cycle Time × Total Count) / Run Time
Quality = Good Count / Total Count
OEE = Availability × Performance × Quality
```

Equivalent performance expression may be shown as actual rate / ideal rate, capped and investigated if above 100% rather than silently accepted.

Define schedule loss separately. OEE begins with planned production time, not all calendar time. Explain why planned breaks, no-demand periods, and planned maintenance boundary choices must be governed consistently.

### Lesson 4.2: Fully worked example

Seed example:

- Shift length: 480 min.
- Excluded planned breaks: 30 min.
- Planned production time: 450 min.
- Downtime: 60 min.
- Run time: 390 min.
- Ideal cycle time: 0.5 min/unit.
- Total count: 700 units.
- Good count: 665 units.

Results:

- Availability = 390 / 450 = 86.67%.
- Performance = (0.5 × 700) / 390 = 89.74%.
- Quality = 665 / 700 = 95.00%.
- OEE = 0.8667 × 0.8974 × 0.95 = 73.89%.

Show every intermediate step. Let the learner change a value and immediately see which loss factor changes.

### Lesson 4.3: OEE interpretation

Teach:

- OEE is a diagnostic loss metric, not a complete business score.
- A common benchmark of 85% is often called “world class,” but it is not an appropriate universal target; process type, product mix, asset age, boundary choices, safety, and economics matter.
- OEE can be gamed through schedule boundaries, ideal cycle values, ignoring microstops, or reclassifying scrap.
- High OEE is not desirable if the plant is overproducing unwanted goods.
- Compare like with like and preserve reason-code definitions.

### Lesson 4.4: OEE loss tree and action mapping

Interactive loss tree:

```text
Planned production time
├─ Stop loss → availability
│  ├─ breakdowns
│  └─ setup/changeover
├─ Speed loss → performance
│  ├─ small stops
│  └─ reduced speed
└─ Quality loss → quality
   ├─ startup rejects
   └─ production rejects/rework
```

Clicking a loss shows possible investigation questions, relevant data, Lean/TPM/Six Sigma tools, and possible technology categories.

### OEE simulator requirements

- Numeric inputs plus sliders.
- Shift timeline with planned, stopped, running, slow, good, and defective segments.
- Waterfall from calendar time to fully productive time.
- Factor bars and overall result.
- “What should I investigate first?” explanation based on absolute lost good-equivalent time, not only the lowest percentage.
- Challenge mode with five seeded datasets.
- Data table view and CSV export of the current simulated shift.

---

## Module 5 — ISA-95 and the automation architecture

### Lesson 5.1: The levels

Use the ISA-95 activity model and explicitly avoid presenting every modern architecture as a rigid pyramid.

| Level | Activity | Typical examples | Time sensitivity | Main question |
|---|---|---|---|---|
| 0 | Physical process | Machine, material, chemical reaction | Physical/continuous | What is happening physically? |
| 1 | Sense and manipulate | Sensors, actuators, drives, valves | Milliseconds to seconds | What do we measure or change? |
| 2 | Monitor and control | PLC, DCS, HMI, control loops | Milliseconds to seconds | How is the process controlled safely and deterministically? |
| 3 | Manufacturing operations management | MES/MOM, quality, maintenance, historian, SCADA functions | Seconds to shifts | What is being made, how, and what actually happened? |
| 4 | Business planning and logistics | ERP, enterprise planning, procurement, finance | Days to months | What should the business plan and commit? |

Clarify that product placements can span levels and that SCADA/MES boundaries vary. ISA-95 primarily provides activity, information, and integration language; it is not a universal network diagram.

### Lesson 5.2: Systems and records

Teach:

- sensor/actuator;
- PLC and DCS;
- HMI and SCADA;
- historian;
- MES/MOM;
- QMS;
- CMMS/EAM;
- PLM;
- ERP;
- APS/SCP;
- WMS/TMS;
- data platform and BI.

**Everyday analogy:** compare factory layers to a commercial flight. Sensors report speed and altitude; control systems stabilize the aircraft; cockpit displays supervise; operational systems manage the flight; airline planning and finance manage the business. Warn that safety and control responsibilities make this only an analogy.

### Lesson 5.3: Why silos exist

Required explanation:

- Different replacement cycles: a PLC may run for decades while cloud software changes frequently.
- Different vendors and proprietary protocols.
- Different semantics and identifiers: “Line 1,” `LN-01`, and asset UUID may refer to the same thing.
- Different time grains: millisecond telemetry versus monthly financial periods.
- Different priorities: OT prioritizes safety, availability, deterministic behavior, and controlled change; IT commonly prioritizes confidentiality, integrity, patching, scalability, and enterprise consistency. Both care about all properties, but their operational ordering differs.
- Network and trust boundaries.
- Data without operational context.

### Lesson 5.4: Edge versus cloud

Decision dimensions:

- latency;
- safety and determinism;
- bandwidth and data volume;
- connectivity tolerance;
- data residency;
- centralized learning and multi-site comparison;
- hardware acceleration;
- update and model-management burden.

**Rule:** deterministic safety/control stays in appropriately engineered control systems. AI may advise or perform bounded non-safety functions only under an approved architecture.

**Interaction:** place workloads—emergency stop, 20 ms defect rejection, shift OEE dashboard, fleetwide model training, monthly S&OP forecast, maintenance document search—at control, edge, site, or cloud levels and explain the choice.

### Lesson 5.5: Interoperability

Teach OPC UA as a secure, platform-independent interoperability and information-modeling framework; MQTT as lightweight publish/subscribe transport; Sparkplug as an industrial convention adding topic namespace, payload, and session-state behavior to MQTT; APIs and files as common enterprise integration methods.

**Visual:** compare a telephone translation service (protocol connectivity) with a shared dictionary (semantic interoperability). Moving bytes is not enough if systems disagree on asset identity, units, state, and meaning.

---

## Module 6 — Supply chain and S&OP

### Lesson 6.1: Demand planning

Teach forecast, horizon, granularity, seasonality, promotion, new-product problem, forecast error, bias, and demand sensing. Compare a forecast with a weather forecast: it is a quantified expectation with uncertainty, not a promise.

Show a time-series chart with actual demand, baseline forecast, promotion uplift, and confidence interval. Let the learner introduce a promotion and see why historical averages alone may fail.

### Lesson 6.2: Inventory

Teach cycle stock, safety stock, pipeline inventory, WIP, finished goods, service level, stockout, carrying cost, obsolescence, and multi-echelon positioning.

Required formulas:

```text
Reorder point = expected demand during replenishment lead time + safety stock
EOQ = sqrt((2 × annual demand × order cost) / annual holding cost per unit)
```

Explain assumptions and limitations. EOQ assumes relatively stable demand, known costs, and simplified replenishment; it is a teaching model, not an automatic policy for volatile or perishable items.

**Inventory simulator:** sliders for daily demand, demand variability, lead time, lead-time variability, safety stock, order quantity, unit margin, holding cost, and stockout cost. Simulate 180 days with a seeded pseudo-random generator so runs are reproducible. Show service level, stockouts, average inventory, turns, and total modeled cost.

### Lesson 6.3: Bullwhip effect

Explain how small changes in consumer demand can create larger order variability upstream because of forecast updating, batching, lead times, promotions, allocation behavior, and poor visibility.

**Analogy:** a line of people reacting late and overcorrecting to the person in front, causing a wave.

**Bullwhip simulator:** retailer, distributor, manufacturer, and supplier. Compare “local orders only” with “shared end-demand and inventory visibility.” Plot demand and orders at each stage and show variance amplification.

### Lesson 6.4: Supplier risk and resilience

Teach single-source risk, tier-n visibility, capacity, quality, financial/geopolitical/logistics risk, alternate qualification, multi-sourcing, nearshoring, buffers, and recovery time. Avoid treating “resilience” as simply more inventory.

**Scenario:** a sole-source component has a 10% disruption probability and a 20-week alternate qualification. The learner compares buffer stock, dual sourcing, redesign, and accepting risk using expected loss and strategic considerations.

### Lesson 6.5: S&OP / IBP

Teach the monthly cross-functional process that reconciles demand, supply, inventory, capacity, financial implications, and executive decisions. Explain that terminology and cadence vary; Integrated Business Planning typically extends the scope and financial integration.

Required simplified cycle:

1. Data and assumptions refresh.
2. Demand review.
3. Supply/capacity review.
4. Reconciliation and scenarios, including financial impact.
5. Executive decision and one committed plan.
6. Execution, monitoring, and learning.

**Interactive S&OP table:** sales proposes demand, operations shows capacity, procurement shows material limits, finance shows margin/cash effect. Learner chooses among overtime, inventory use, delayed delivery, outsourcing, price/action, and demand shaping. No choice is universally optimal.

---

## 9. Industry labs

Each lab uses the same structure so learners can compare rather than memorize isolated cases:

1. Product and customer promise.
2. Process map.
3. Dominant constraints and losses.
4. Quality and traceability.
5. Planning and inventory.
6. ISA-95 system map.
7. One Lean case.
8. One quality/DMAIC case.
9. One maintenance/OEE case.
10. One AI/data architecture.
11. One failure/ethics/security scenario.
12. Assessment and cross-industry comparison.

## Lab A — Automotive assembly

### Process map

Stamping → body shop/welding → paint → final assembly → end-of-line test → yard/logistics.

### Characteristics

- Discrete serialized products with complex bills of material.
- High automation and capital intensity.
- Takt-driven mixed-model assembly.
- Just-in-time and just-in-sequence parts delivery.
- Changeover and sequencing constraints.
- Strong genealogy and supplier quality needs.

### Required cases

**Lean case:** operators walk 20 seconds per vehicle to fetch fasteners. At 60 vehicles/hour, show accumulated motion and takt risk. Compare point-of-use storage, kitting, layout change, and an autonomous mobile robot. The learner must address replenishment, ergonomics, and safety.

**Quality case:** intermittent paint defect. Build a DMAIC trail using booth humidity, paint viscosity, nozzle pressure, body color, shift, and inspection outcome. Show correlation versus verified cause.

**Maintenance/OEE case:** robot welding cell microstops. Timeline must distinguish breakdowns, small stops, reduced speed, and quality losses. Let the learner inspect PLC alarm codes, cycle timestamps, and maintenance notes.

**AI/data case:** computer vision detects missing clips before trim covers them. Architecture:

```text
Camera + controlled lighting → edge vision inference → PLC/MES station result
→ immediate stop/hold or operator confirmation → image/result history
→ quality analytics and model monitoring → approved model deployment back to edge
```

Teach false reject, false accept, camera drift, model version, variant context, and action latency.

## Lab B — Food and beverage

### Process map

Receiving → storage → batching/mixing → thermal or other processing → filling → packaging → cold/ambient storage → distribution.

### Characteristics

- Batch/process behavior and recipe control.
- Perishable raw materials and finished goods.
- Yield, giveaway, energy, sanitation, and changeover losses.
- Allergen separation and lot traceability.
- Clean-in-place (CIP) and hygiene constraints.
- Demand seasonality and shelf-life-aware planning.

### Required cases

**Lean case:** packaging changeover between flavors takes 70 minutes. Apply SMED: pre-stage labels and materials, externalize checks, standardize connection points, parallelize verified tasks, and preserve allergen-cleaning requirements. The learner must not trade food safety for speed.

**Quality case:** fill-weight variation creates product giveaway and underweight risk. Use histogram, control chart, calibration evidence, filler-head identity, product temperature, and line speed.

**Maintenance/OEE case:** filler availability appears strong, but minor stops and speed losses dominate. Teach why a bottleneck line’s OEE and total line throughput must be read together.

**AI/data case:** predict process yield and recommend a bounded setpoint adjustment. Data includes recipe, raw-material properties, temperature profiles, operator, equipment state, environment, lab result, and actual yield. Require human/recipe-management approval, constraints, drift monitoring, and traceability.

**Supply-chain case:** balance service level against shelf life and waste. Inventory simulator must support expiration and FEFO (first-expired, first-out).

## Lab C — Pharmaceutical manufacturing

### Process map

Material receipt/quarantine → dispensing → compounding/granulation → processing → filling/compression → packaging → laboratory testing → quality release.

### Characteristics

- Validated recipes, equipment, processes, and computerized systems.
- Electronic or paper batch records.
- Material and batch status controls.
- Deviations, investigations, CAPA, and quality release.
- Strong data integrity, audit trail, electronic-signature, and segregation-of-duty needs.
- Cleaning validation and cross-contamination control.

### Required cases

**Lean case:** batch record review takes days because reviewers search manually across hundreds of entries. Compare redesigning the record, exception-by-exception review, validated electronic batch records, and generative summarization. AI output must never silently release a batch.

**Quality/DMAIC case:** recurring tablet-weight deviation. Use material properties, press speed, feeder state, tooling wear, environment, calibration, and operator actions. Preserve the distinction between exploratory analytics and validated decision logic.

**Maintenance/OEE case:** a critical tablet press requires maintenance, but production and validation schedules are constrained. Use risk, condition, spare parts, qualified labor, and batch schedule.

**AI/data case:** deviation triage assistant retrieves relevant SOP sections, similar closed deviations, equipment history, and batch context. It proposes—not approves—a structured investigation outline with citations. Teach access control, validated source documents, hallucination risk, audit trail, privacy, and accountable review.

### Cross-industry comparison table

| Dimension | Automotive | Food & beverage | Pharmaceutical |
|---|---|---|---|
| Production identity | Serial unit/VIN | Lot/batch and time window | Batch/lot with controlled status |
| Dominant cadence | Takt and sequence | Recipe, campaign, shelf life | Validated batch and release |
| Quality action | Rework, hold, reject | Adjust, hold, dispose, reprocess where permitted | Quarantine, deviation, investigation, disposition |
| Changeover focus | Model/tool/color | Product, flavor, allergen, sanitation | Product, cleaning, line clearance, validation |
| AI deployment concern | Latency and variants | Process drift and food safety | Validation, data integrity, explainability, auditability |
| Inventory concern | Sequence and component availability | Perishability and seasonality | Expiry, status, chain of custody |

---

## 10. Problem Explorer

The Problem Explorer is the product’s main translation workspace. It must contain at least these problems:

1. Unplanned downtime.
2. Chronic microstops.
3. Slow cycle / low throughput.
4. Long changeovers.
5. Quality defects and rework.
6. Process variation.
7. Excess WIP and lead time.
8. Stockouts and excess inventory.
9. Forecast error and bias.
10. Supplier disruption.
11. Poor traceability.
12. Siloed IT/OT data.
13. Operator knowledge loss.
14. Energy and material waste.
15. Slow deviation or root-cause investigation.

### 10.1 Problem card structure

Each problem page must show:

- How it appears on the floor.
- Who feels the impact.
- Which Lean/Six Sigma/TPM/OEE lens applies.
- Diagnostic questions.
- Minimum useful data.
- Candidate non-digital countermeasures.
- Candidate digital and AI approaches.
- Required action/workflow integration.
- Common failure modes.
- Metrics for value and guardrails.
- Industry variations.
- Representative tool categories.

### 10.2 Solution mapping canvas

Provide a drag-and-drop canvas with these mandatory fields:

1. Operational problem.
2. Process boundary and baseline.
3. Loss category and KPI.
4. Decision to improve.
5. Decision owner and action window.
6. Data signals and system of record.
7. Data quality/context gaps.
8. Simplest viable analysis.
9. AI/optimization method if justified.
10. Edge/site/cloud placement.
11. Integration and human workflow.
12. Safety, security, governance, and compliance.
13. Pilot design and comparison baseline.
14. Benefit measure and guardrail metrics.
15. Scale prerequisites.

The canvas is saved locally and exportable as JSON and printable HTML/PDF through the browser print dialog.

---

## 11. Industrial data, software, and AI curriculum

## Module 7 — Digital engineering and the product lifecycle

### Lesson 7.1: From idea to physical product

Teach the product lifecycle as a connected set of decisions rather than a collection of file formats:

```text
Customer need → requirements → concept → design → simulation
→ industrialization/process planning → sourcing → production
→ quality/service feedback → engineering change → retirement
```

Define CAD, CAE, CAM, PLM, PDM, requirements management, bill of material, routing, engineering change order, new-product introduction, design for manufacturability, and digital thread.

Use the house-building analogy: requirements state what the building must achieve; architectural drawings describe the design; structural analysis tests it; the bill of material lists what is needed; the build plan defines how it is constructed; change control ensures the contractor does not build from an obsolete drawing. Explain that manufacturing has many more variants, system interfaces, and regulated records than the analogy suggests.

### Lesson 7.2: The many bills of material

Teach:

- **Engineering BOM (EBOM):** product as designed.
- **Manufacturing BOM (MBOM):** product as manufacturing needs to build it, including manufacturing-specific groupings or consumables.
- **Service BOM:** product as maintained and serviced.
- **As-built configuration:** what was actually installed in a serialized unit or batch context.

**Interaction:** the learner transforms a simplified electric-drill EBOM into an MBOM by adding packaging, manufacturing kits, process consumables, substitutions, and station allocation. Then a field failure is traced back to affected serialized units.

### Lesson 7.3: Digital thread and change

Explain the digital thread as traceable continuity across requirements, design, simulation, process plan, material, production execution, quality, delivered product, and service—not as one monolithic database.

Required scenario: Engineering changes a fastener after a supplier issue. The learner must identify affected CAD/drawing, EBOM, MBOM, supplier order, work instruction, tooling, inspection plan, MES configuration, inventory disposition, in-process units, and service information. The exercise shows why an apparently small change can cross many systems and teams.

### Lesson 7.4: Digital twin scope and fidelity

Differentiate:

- product twin;
- asset/equipment twin;
- process/line/factory twin;
- supply-network twin.

Every twin must state: physical referent, purpose, fidelity, synchronization frequency, input data, assumptions, owner, validation evidence, and action. A static 3D model is not automatically an operational digital twin.

**Simulation comparison:** choose the minimum useful model for robot reach/layout, line throughput, thermal process behavior, and global supply disruption. Reward fit-for-purpose fidelity, not maximum complexity.

### Lesson 7.5: Frontline work and organizational adoption

Teach digital work instructions, electronic checklists, mobile/AR guidance, remote expert support, shift handover, skills matrices, and structured feedback from operators.

Required principles:

- design for gloves, noise, lighting, shared devices, intermittent connectivity, and short interaction windows;
- deliver the right revision for the exact product/equipment context;
- minimize duplicate entry;
- keep a safe fallback;
- allow operator feedback and escalation;
- protect workers from inappropriate surveillance or simplistic productivity scoring;
- measure error reduction, training time, adoption, and task completion quality rather than logins alone.

**Scenario:** compare a 40-page PDF on a shared terminal, a station-specific digital instruction, and an AR overlay. The best choice changes with task frequency, complexity, hands-free need, environment, and validation burden.

## Module 8 — Industrial data foundation

### Lesson 8.1: From signal to decision

Required pipeline:

```text
Generate → acquire → transport → contextualize → store → govern
→ analyze/model → serve → decide → act → record outcome → improve
```

Teach that sensor data without context is often unusable. A value of `72.4` needs timestamp, unit, asset, sensor, operating state, product/batch, calibration status, quality flags, and lineage.

### Lesson 8.2: Industrial data types

- Time-series telemetry.
- Events and alarms.
- Machine states and reason codes.
- Images/video/acoustic signals.
- Recipes, routes, bills of material, specifications.
- Work orders and maintenance text.
- Quality measurements and defects.
- Production orders, counts, genealogy, and batch records.
- Planning, inventory, supplier, logistics, and financial data.
- Documents, drawings, SOPs, and operator knowledge.

**Interaction:** classify sample records and identify the contextual keys needed to join them.

### Lesson 8.3: Data quality for manufacturing

Teach completeness, validity, consistency, timeliness, uniqueness, accuracy, and contextual integrity. Add factory-specific problems: clock drift, counter reset, unit mismatch, tag renaming, sensor dropout, maintenance replacement, different asset hierarchies, stale master data, alarm floods, operator reason-code quality, and survivorship between systems.

### Lesson 8.4: Historian, lakehouse, warehouse, and streaming

Explain each by workload, not hype:

- Historian: high-volume industrial time-series and operational retrieval.
- Message broker/stream: event transport and decoupling.
- Data lake/lakehouse: broad raw and curated analytical data, ML and cross-domain joining.
- Warehouse: governed structured analytics and business reporting.
- Time-series database: optimized time-indexed queries, depending on product and architecture.
- Semantic/knowledge layer: shared meaning and relationships across assets, processes, products, and business entities.

Use the library analogy: broker is the delivery system, storage is the shelves, catalog is metadata, and a shared classification system provides meaning.

## Module 9 — AI method selection

### Required method comparison

| Method | Question answered | Typical manufacturing use | Main data need | Common failure |
|---|---|---|---|---|
| Rules/thresholds | Did a known limit or condition occur? | Alarm, interlock-adjacent advisory, SPC rule | Reliable measurement and rule | Too many brittle rules |
| Descriptive analytics | What happened? | OEE, downtime Pareto | Governed history and definitions | Dashboard without action |
| Diagnostic analytics | Why might it have happened? | Root-cause exploration | Contextual joined data | Correlation treated as cause |
| Forecasting | What amount is likely later? | Demand, energy, remaining load | Time series and drivers | Regime change, poor uncertainty use |
| Anomaly detection | Is behavior unusual? | Condition monitoring, process drift | Representative normal behavior | Alert overload and no failure meaning |
| Classification | Which class is this? | Defect type, failure mode | Labeled examples | Label bias and unseen variants |
| Regression | What continuous value is likely? | Yield, quality value, time to completion | Historical drivers and outcome | Leakage and extrapolation |
| Computer vision | What is visible in an image/video? | Defect, assembly, safety observation | Controlled images and labels | Lighting/camera/variant drift |
| Optimization | What action best satisfies objectives and constraints? | Schedule, inventory, routing, setpoints | Valid constraints, costs, capacities | Infeasible or wrong objective |
| Simulation/digital twin | What may happen under a scenario? | Layout, robot fleet, process design | Valid model and assumptions | False precision |
| Generative AI/RAG | What relevant knowledge can be summarized or drafted? | SOP assistance, deviation drafting, maintenance search | Trusted documents and retrieval | Hallucination, stale sources |
| Agentic workflow | Which bounded sequence of tool actions should run? | Triage, planning support, work-order preparation | APIs, permissions, controls, observability | Unsafe autonomy and unclear accountability |

### AI use-case cards

Every use-case card must include:

- problem and current decision;
- prediction/optimization target;
- unit of analysis;
- minimum data;
- label/outcome definition;
- baseline method;
- offline evaluation metric;
- operational success metric;
- action and owner;
- latency and deployment placement;
- human approval;
- failure modes and fallback;
- monitoring and retraining trigger;
- security/governance constraints;
- representative product categories.

### Required AI use cases

1. Predictive maintenance.
2. Automated visual inspection.
3. Predictive quality.
4. Demand forecasting.
5. Inventory optimization.
6. Production scheduling.
7. Energy optimization.
8. Process anomaly detection.
9. Digital work instructions and knowledge retrieval.
10. Deviation/root-cause investigation assistance.
11. Supply-risk sensing.
12. Digital twin and simulation.

### AI readiness ladder

1. Problem and action defined.
2. Stable process and measurement boundary.
3. Data accessible.
4. Data contextualized and trustworthy.
5. Baseline/rules operational.
6. Model validated offline.
7. Shadow mode in real workflow.
8. Human-assisted production use.
9. Bounded automation with fallback.
10. Scaled, monitored, governed capability.

The app must explicitly teach that not every use case should reach level 9.

---

## 12. Technology landscape

### 12.1 Presentation rules

The Technology Landscape is educational, not a procurement ranking.

- Organize by problem and system category.
- Show where a product commonly sits in ISA-95 and the edge-to-cloud path.
- Separate open standards from commercial products.
- Use “representative tools” rather than “recommended tools.”
- Mark product information “reviewed August 2026” and make the date visible.
- Link to official product pages.
- Do not display pricing unless maintained from an authoritative current source.
- Explain overlap: many suites cover several categories.
- Add “verify current availability and regional fit” because offerings change.

### 12.2 Required product matrix

| Category | What it solves | Representative market-ready tools | Learner should understand |
|---|---|---|---|
| ERP / enterprise planning | Orders, materials, finance, procurement, high-level planning | SAP S/4HANA; Oracle Fusion Cloud ERP/SCM; Microsoft Dynamics 365 Supply Chain Management | Business intent and enterprise record, not millisecond control |
| MES / MOM | Dispatch, execution, genealogy, production records, quality enforcement | Siemens Opcenter; Rockwell FactoryTalk ProductionCentre; Rockwell Plex; SAP Digital Manufacturing | What actually happened during production and how execution is controlled |
| SCADA / industrial application platform | Supervisory visualization, alarms, control-system integration | Siemens WinCC; Rockwell FactoryTalk View; AVEVA System Platform; Inductive Automation Ignition | Supervision is different from enterprise planning and from the PLC’s deterministic logic |
| Historian | Operational time-series collection and retrieval | AVEVA PI System; Canary Historian; AspenTech IP.21 | High-fidelity operational history, tag governance, and context |
| Connectivity and edge | Acquire and process industrial data near equipment | Azure IoT Operations; AWS IoT Greengrass/SiteWise Edge; Siemens Industrial Edge; PTC Kepware; Litmus Edge | Protocol conversion, buffering, local compute, fleet management |
| Industrial interoperability | Secure/vendor-neutral information exchange | OPC UA; MQTT; Eclipse Sparkplug; REST/event APIs | Protocol versus semantic model and state management |
| Data/analytics platform | Join OT, IT, supply-chain, quality, and external data; analytics/ML | Databricks Data Intelligence Platform; Snowflake AI Data Cloud; Microsoft Fabric; AWS analytics services | A data platform complements rather than replaces operational systems |
| BI and visualization | Human-readable metrics and analysis | Microsoft Power BI; Tableau; Grafana | Shared definitions and response workflows matter more than chart count |
| EAM / CMMS / predictive maintenance | Assets, maintenance plans, work, condition and reliability | IBM Maximo Application Suite; SAP Asset Management; Siemens Senseye Predictive Maintenance; Augury | Insight must connect to a work-management process |
| Supply-chain planning / IBP / APS | Demand, supply, inventory, scenarios, finite constraints | Kinaxis Maestro; Blue Yonder; o9 Digital Brain; SAP Integrated Business Planning | Planning horizon, constraints, uncertainty, and decision rights |
| PLM / digital thread | Product definition, engineering change, lifecycle | Siemens Teamcenter; PTC Windchill; Dassault Systèmes 3DEXPERIENCE | As-designed, as-planned, as-built, and as-maintained continuity |
| Digital twins and simulation | Represent and simulate product, asset, line, or network | Siemens Xcelerator portfolio; NVIDIA Omniverse; Azure Digital Twins; Ansys; Dassault Systèmes | Twin scope, fidelity, synchronization, and validation must be explicit |
| Machine vision | Acquire and analyze images for inspection or guidance | Cognex; Keyence; NVIDIA Metropolis/AI stack; LandingAI | Optics, lighting, triggers, edge latency, labels, thresholds, and rejection mechanism |
| Frontline worker / digital instructions | Guide work, capture context, preserve knowledge | Tulip; PTC Vuforia; Augmentir; Poka; Microsoft Teams for frontline workers | Human factors, usability, version control, feedback, and offline needs |
| QMS | Nonconformance, CAPA, audit, document and quality workflows | ETQ Reliance; MasterControl; TrackWise Digital; Siemens Opcenter Quality | Quality workflow and evidence are not replaced by an AI score |
| OT / cyber-physical security | Asset visibility, exposure, network monitoring, secure access | Claroty; Nozomi Networks; Microsoft Defender for IoT; Dragos | Passive discovery, sensitive assets, segmentation, controlled response |

### 12.3 Tool detail drawer

For every representative tool, show:

- category and typical scope;
- common architecture position;
- what it is not;
- typical input/output systems;
- representative use cases;
- evaluation questions;
- official source link;
- “product capabilities change” note.

Do not claim capabilities that are not supported by the linked vendor source. Product descriptions should be paraphrased and limited to stable category-level facts.

### 12.4 Build-versus-buy comparison

Provide an interactive comparison with dimensions:

- time to first value;
- fit to unique process;
- validation/compliance burden;
- integration effort;
- skills and support;
- lifecycle ownership;
- data portability;
- edge hardware and offline behavior;
- model transparency;
- total cost and scaling.

No automatic winner. The learner weights dimensions and receives a narrative result.

---

## 13. Edge, cloud, security, and governance

## Module 10 — Architecture and deployment

### Reference architecture visual

Provide a zoomable, layered SVG with toggles for data, command, identity, model, and human-workflow flows:

```text
Physical asset / camera / sensor
        ↓
PLC / DCS / machine controller
        ↕
HMI / SCADA / historian / edge gateway
        ↕
MES / QMS / CMMS / site applications
        ↕
Event/stream integration + contextualization
        ↕
Data platform / analytics / ML / digital twin
        ↕
ERP / PLM / planning / enterprise workflows
        ↓
Human decision, work order, quality hold, schedule, or bounded command
        ↓
Recorded outcome and feedback
```

Commands must be visually distinct from telemetry. Safety-critical control paths must be marked as outside normal AI control.

### Reliability patterns

Teach store-and-forward, local fallback, idempotency, timestamps and ordering, retries, dead-letter handling, late data, buffering, model rollback, health monitoring, and graceful degradation.

### OT security lesson

Required topics:

- asset inventory;
- network segmentation and zones/conduits;
- least privilege and role separation;
- secure remote access;
- allowlisting where appropriate;
- patch and vulnerability management adapted to uptime/safety constraints;
- backups and tested recovery;
- logging and detection;
- removable media and engineering workstation risk;
- vendor/supply-chain access;
- incident response coordinated with operations and safety;
- secure-by-design data flow from OT to IT/cloud.

Use the hospital analogy: systems must remain available for critical care, but that does not justify leaving them unprotected; changes require coordination, redundancy, and safe procedures.

### AI governance lesson

- use-case owner and accountable decision-maker;
- intended use and prohibited use;
- data lineage and permissions;
- model/version registry;
- evaluation by relevant operating conditions and product variants;
- human oversight and fallback;
- change approval;
- drift/performance monitoring;
- incident and override logging;
- supplier and third-party model risk;
- documentation and retirement.

## Module 11 — Factory observation and continuous domain learning

### Lesson 11.1: Safe factory observation

Teach that a real factory visit is not sightseeing. The learner must follow site induction, personal protective equipment requirements, restricted-area rules, hygiene and contamination controls, photography/data restrictions, traffic lanes, lockout/tagout boundaries, and operator instructions. The learning tool must never encourage touching equipment, bypassing guards, distracting an operator during a critical task, or collecting confidential information.

### Lesson 11.2: Gemba observation guide

“Gemba” refers to the actual place where value-creating work happens. Provide a printable/local checklist organized around observation before interpretation:

1. What product or service is flowing?
2. What is the customer demand and takt expectation?
3. Where does material wait, move, accumulate, or return?
4. Where do people walk, search, copy, or wait?
5. What is the bottleneck, and what starves or blocks it?
6. What information tells each person what to do next?
7. Which standards or work instructions are visible and current?
8. How are defects detected, contained, and learned from?
9. What happens when a machine stops, including alert, response, diagnosis, and restart?
10. Which data is captured automatically, manually, or not at all?
11. Which workaround exists because the formal system does not fit reality?
12. What safety, ergonomic, environmental, quality, or cybersecurity constraints shape the work?

Separate the learner’s notes into **observed fact**, **operator explanation**, **learner hypothesis**, and **question to verify**. This prevents premature diagnosis.

### Lesson 11.3: Respectful operator interviews

Provide prompts:

- “What makes a good shift?”
- “What interrupts the flow most often?”
- “What information do you wish you had sooner?”
- “Which step requires the most judgment?”
- “What do new people find hardest to learn?”
- “When the system says one thing and the floor says another, what happens?”
- “What improvement has worked, and why?”

Do not frame operators as passive users to be “fixed.” Teach that their tacit knowledge is essential for problem definition, model validation, safe workflow design, and adoption.

### Lesson 11.4: Changeover observation

Provide a timestamped changeover worksheet with fields for last good unit, first good unit, internal task, external task, parallel task, wait, motion, check, adjustment, cleaning, line clearance, safety control, and quality approval. The learner can convert observations into an SMED opportunity map without assuming every task can be shortened.

### Lesson 11.5: Stay current without learning only from vendors

Teach the difference between:

- standards bodies and formal guidance;
- manufacturing trade press;
- peer-reviewed or engineering research;
- vendor documentation and reference architectures;
- customer case studies;
- marketing claims;
- practitioner communities and plant evidence.

Seed reading sources:

- IndustryWeek — broad manufacturing operations and leadership.
- Manufacturing Dive — current manufacturing business and policy news.
- Automation World — automation, control, and industrial systems.
- Plant Engineering — maintenance, reliability, and plant operations.
- ISA publications — automation standards and practitioner guidance.
- Sector-specific sources for automotive, food, pharmaceutical, chemical, aerospace, electronics, or other selected industries.

Add a local “evidence reading” template: claim, source type, operating context, baseline, intervention, measured outcome, time window, confounders, vendor involvement, transferability, and unanswered questions. A case study without a clear baseline and measurement method must not be treated as proof of universal ROI.

---

## 14. Simulations and visualizations

All simulations must use deterministic seed values and allow reset. Each must include: explanation, controls, live output, interpretation, challenge mode, table alternative, and “what this model leaves out.”

### 14.1 Required interactive visuals

1. Factory four-flow map.
2. Manufacturing type comparison.
3. TIMWOODS hotspot scene.
4. Takt/cycle-time line balance.
5. Value stream map and lead-time ladder.
6. Kanban/WIP flow simulation.
7. DMAIC activity sorter.
8. Pareto chart.
9. SPC/control-chart pattern explorer.
10. TPM pillars and six-loss map.
11. Maintenance strategy simulator.
12. OEE factor calculator.
13. OEE shift timeline and waterfall.
14. ISA-95 layered factory.
15. Edge-versus-cloud workload placement.
16. Sensor-to-decision lineage explorer.
17. Inventory and reorder simulation.
18. Bullwhip simulation.
19. S&OP constraint scenario.
20. Cross-industry process maps.
21. Computer-vision confusion matrix.
22. Predictive-maintenance alert precision simulator.
23. AI readiness ladder.
24. Technology landscape map.
25. Mastery radar and evidence timeline.

### 14.2 Chart rules

- Line charts: demand, forecast, sensor condition, control chart.
- Bars/Pareto: losses, defect causes, downtime.
- Waterfall: planned time to fully productive time.
- Sankey or flow: material/information flows only where readable.
- Radar: mastery overview only, never detailed exact comparison.
- Scatter: process variables versus quality/yield.
- Confusion matrix: inspection/prediction trade-offs.
- Timeline/Gantt: shift states, changeover, maintenance window, production plan.
- Network/graph: system and concept relationships.

Every chart has visible units, defined denominator, source/scenario label, and a concise interpretation sentence generated locally from deterministic rules.

### 14.3 Everyday comparison cards

Use comparisons consistently but label where the analogy stops:

| Manufacturing concept | Everyday comparison |
|---|---|
| Bottleneck | Narrow checkout lane controlling total queue speed |
| WIP | Too many open browser tabs: much started, little finished |
| Pull/Kanban | Refill a supermarket shelf based on consumption |
| Takt | Metronome set by customer demand |
| Changeover | Resetting a kitchen between allergen-sensitive recipes |
| OEE | Time available × speed achieved × correct output |
| Common vs special cause | Normal commute variation vs road closure |
| Predictive maintenance | Detecting a worsening sound before a breakdown |
| ISA-95 layers | Reflexes/control, supervision, daily coordination, business planning |
| Data context | An unlabeled number versus a medical result with patient, unit, time, and range |
| Bullwhip | Delayed overcorrections moving through a line of people |
| Digital twin | A flight simulator whose usefulness depends on model fidelity |

---

## 15. Assessment system

### 15.1 Assessment types

- Single-select and multi-select questions.
- Ordering and matching.
- Formula calculation with tolerance.
- Diagram labeling.
- Hotspot identification.
- Data/chart interpretation.
- Architecture placement.
- Scenario decision with trade-offs.
- Short structured response checked by keywords and rubric, with self-review; do not pretend client-side keyword matching is semantic grading.

### 15.2 Feedback rules

Feedback must explain:

- why the selected answer is right or wrong;
- why the strongest distractor is tempting;
- the governing concept;
- a link to review;
- confidence calibration: ask the learner how sure they were before revealing the result.

### 15.3 Seed question examples

**Q1:** A line is scheduled for 450 minutes and runs 390. Which OEE factor is directly affected?  
Answer: Availability. Explain that performance is evaluated during run time.

**Q2:** A plant produces early to keep every machine busy, while finished-goods inventory grows. Which Lean waste is primary?  
Answer: Overproduction; inventory is a consequential waste too.

**Q3:** A model finds that defects rise on night shift. What is the best conclusion?  
Answer: It is a signal for investigation, not proof that the shift causes defects; product mix, machine state, material lots, or environment may confound it.

**Q4:** Where should a 20 ms image-based reject decision normally execute?  
Answer: At or near the edge/site control environment, integrated through an approved bounded path; cloud-only latency and connectivity are inappropriate.

**Q5:** Why is a CMMS integration important for predictive maintenance?  
Answer: A prediction creates value only when it becomes prioritized, accountable maintenance work and its outcome is recorded.

**Q6:** A process is statistically stable but often outside customer specification. Is it acceptable?  
Answer: No. Stability and capability are different.

**Q7:** Does a higher OEE always mean better business performance?  
Answer: No; overproduction, product mix, demand, margin, safety, and bottleneck context matter.

**Q8:** OPC UA and MQTT are exact substitutes.  
Answer: False. They overlap in transport scenarios but have different information-model, communication, and ecosystem roles; Sparkplug adds industrial conventions to MQTT.

### 15.4 Capstone

Scenario: A multi-site manufacturer has recurring downtime, inconsistent defect data, and monthly S&OP arguments over which numbers are correct. The learner must:

1. Define three problems separately.
2. Select operational metrics and baselines.
3. Map source systems through ISA-95.
4. Identify master-data and contextualization gaps.
5. Choose a first pilot and justify priority.
6. Propose the simplest useful analytical method.
7. Place compute at edge/site/cloud.
8. Define workflow integration and accountable owners.
9. Address OT security and AI governance.
10. Specify leading, outcome, and guardrail measures.
11. Explain how to scale across sites without forcing false process uniformity.

Scoring rubric totals 100 points across problem framing (15), manufacturing reasoning (20), data architecture (15), technology fit (15), human workflow (10), risk/governance (15), and value measurement (10). Show criterion-level feedback, not merely a total.

---

## 16. Progress, notes, and local persistence

### 16.1 Progress model

Track:

- lesson started/completed timestamps;
- concept mastery level;
- question attempts and confidence;
- simulator challenges completed;
- scenario rubric results;
- earned evidence;
- bookmarks;
- private notes;
- last location;
- settings and accessibility preferences.

### 16.2 Storage

- Use IndexedDB for progress, notes, scenario canvases, and assessment attempts.
- Use localStorage only for small UI preferences and the last route.
- Include schema version and migration functions.
- Content remains static in versioned JSON/TypeScript data files.
- Provide explicit Export, Import, and Reset actions.
- Export format is readable JSON with `appVersion`, `schemaVersion`, `exportedAt`, and payload.
- Validate imports and display a preview before overwriting local progress.
- Reset requires typing `RESET` and states exactly what will be removed.

No browser fingerprinting or hidden tracking.

---

## 17. Technical architecture

### 17.1 Recommended stack

- React + TypeScript + Vite.
- React Router for routes.
- Tailwind CSS with CSS variables for the design system.
- Zustand for UI and learning state coordination.
- Dexie or idb-keyval for IndexedDB persistence; prefer Dexie if scenario/version queries become complex.
- Zod for validating static content and imported progress.
- Recharts for standard charts.
- D3 utilities only for scales/layouts not handled cleanly by Recharts.
- React Flow for system maps, value streams, and solution canvases.
- Lucide icons.
- Fuse.js or MiniSearch for local full-text search.
- KaTeX for accessible formula rendering.
- vite-plugin-pwa / Workbox for offline static caching.
- Vitest + Testing Library for unit/component tests.
- Playwright for end-to-end and visual-regression checks.

Avoid adding a heavy dependency when a small SVG/React implementation is sufficient.

### 17.2 Project structure

```text
src/
  app/
    App.tsx
    router.tsx
    providers.tsx
  components/
    shell/
    cards/
    learning/
    charts/
    diagrams/
    simulations/
    assessment/
    accessibility/
  content/
    modules/
    concepts/
    industries/
    problems/
    tools/
    glossary/
    assessments/
    references/
  features/
    dashboard/
    learning-path/
    concept-map/
    simulators/
    industry-labs/
    problem-explorer/
    technology-landscape/
    assessments/
    mastery/
    notes/
    search/
    settings/
  lib/
    formulas/
    scoring/
    persistence/
    migrations/
    search/
    export/
    random/
    accessibility/
  store/
  styles/
  types/
  test/
public/
  icons/
  illustrations/
```

### 17.3 Data contracts

```ts
type ExplanationLevel = 'simple' | 'practical' | 'professional';
type MasteryLevel = 0 | 1 | 2 | 3 | 4 | 5;

interface LearningModule {
  id: string;
  slug: string;
  title: string;
  summary: string;
  phase: number;
  estimatedMinutes: number;
  prerequisites: string[];
  lessonIds: string[];
  conceptIds: string[];
  evidenceIds: string[];
}

interface Lesson {
  id: string;
  slug: string;
  moduleId: string;
  title: string;
  hook: FactorySituation;
  objectives: string[];
  sections: LessonSection[];
  visualIds: string[];
  interactionIds: string[];
  questionIds: string[];
  relatedConceptIds: string[];
  industryLinks: IndustryLink[];
  referenceIds: string[];
  estimatedMinutes: number;
}

interface Concept {
  id: string;
  slug: string;
  name: string;
  aliases: string[];
  domain: string;
  definitions: Record<ExplanationLevel, string>;
  analogy?: Analogy;
  formula?: FormulaDefinition;
  examples: Example[];
  misconceptions: Misconception[];
  prerequisiteIds: string[];
  relatedIds: string[];
  problemIds: string[];
  industryIds: string[];
  toolCategoryIds: string[];
}

interface ToolProduct {
  id: string;
  name: string;
  vendor: string;
  categoryIds: string[];
  typicalScope: string;
  architectureLevels: string[];
  commonInputs: string[];
  commonOutputs: string[];
  notThis: string[];
  evaluationQuestions: string[];
  officialUrl: string;
  reviewedAt: string;
}

interface QuizQuestion {
  id: string;
  type: 'single' | 'multi' | 'order' | 'match' | 'numeric' | 'hotspot' | 'placement' | 'structured';
  prompt: string;
  conceptIds: string[];
  difficulty: 1 | 2 | 3 | 4 | 5;
  options?: QuestionOption[];
  answer: unknown;
  tolerance?: number;
  explanation: string;
  distractorExplanations?: Record<string, string>;
  reviewLessonId: string;
}

interface LearnerProgress {
  schemaVersion: number;
  lessonProgress: Record<string, LessonProgress>;
  mastery: Record<string, MasteryRecord>;
  attempts: AssessmentAttempt[];
  simulatorEvidence: SimulatorEvidence[];
  scenarioDocuments: ScenarioDocument[];
  bookmarks: Bookmark[];
  notes: LearnerNote[];
  settings: LearnerSettings;
}
```

All content IDs must be stable and never derived from array positions. Validate all cross-references at build time.

### 17.4 Formula engine

Implement formula functions independently from UI:

- `calculateOee(inputs)`
- `calculateTakt(availableTime, demand)`
- `calculateDpmo(defects, units, opportunities)`
- `calculateMtbf(operatingTime, failures)`
- `calculateMttr(repairTime, repairs)`
- `calculateAvailabilityApprox(mtbf, mttr)`
- `calculateReorderPoint(leadTimeDemand, safetyStock)`
- `calculateEoq(annualDemand, orderCost, annualHoldingCost)`
- `calculateLittleLaw(throughput, flowTime)`
- `calculateConfusionMetrics(matrix)`

Each returns raw values, formatted values, validation warnings, and a step-by-step explanation. Reject impossible denominators and negative quantities. Warn rather than cap silently when performance exceeds 100%.

### 17.5 Deterministic simulation

Use a seeded pseudo-random generator stored with each simulation run. The same inputs and seed must reproduce the same result. Simulators must run in a Web Worker if a Monte Carlo run exceeds 100 ms on a mid-range device. UI remains responsive and supports cancel.

### 17.6 Offline behavior

- Precache application shell, fonts if locally hosted, content, and essential illustrations.
- Cache external official links only as links, never scrape or mirror their pages.
- Display offline status unobtrusively.
- All core lessons, assessments, notes, and simulations work offline after installation.
- App update flow warns the learner and applies on confirmation; progress schema migrates safely.

### 17.7 Local “Ask this lesson” feature

MVP version is deterministic and retrieval-based, not generative:

- Search indexed lesson paragraphs, glossary entries, examples, and misconception answers.
- Return the three most relevant excerpts with source lesson links.
- Offer suggested questions such as “Explain more simply,” “Show an automotive example,” and “Which system owns this data?” as predefined transformations to curated alternative content.
- Label it “Find an explanation,” not “AI assistant.”

Optional future experiment: an explicitly opt-in on-device small language model using WebGPU. This is not required for the MVP and must be gated by device capability, model download disclosure, local-only operation, source citations, and clear limitations.

---

## 18. Content authoring and quality controls

### 18.1 Content rules

- Define a term before using its acronym.
- Explain the denominator and boundary of every metric.
- Separate observation, inference, recommendation, and decision.
- Describe AI as a component of a sociotechnical workflow, not an autonomous magic layer.
- Always show a non-AI baseline.
- Never imply that an informational dashboard alone changes performance.
- Distinguish correlation from causation.
- Avoid universal “world-class” claims without context.
- Label simplified formulas and models.
- Show where industry or company practices vary.
- Use representative products without vendor favoritism.
- Make safety, quality, privacy, security, and human accountability visible.

### 18.2 Build-time content validation

The build must fail for:

- duplicate IDs or slugs;
- missing cross-references;
- lesson with no objective or assessment;
- formula without units/variable definitions;
- tool entry without an official URL and review date;
- chart without text alternative and data-table definition;
- abbreviation not registered in glossary;
- scenario without a baseline, action owner, value metric, or guardrail;
- inaccessible heading hierarchy.

### 18.3 References in the UI

Each lesson has a “Sources and further learning” drawer. Separate:

- standards and formal bodies;
- educational references;
- vendor/product references;
- case studies.

Display source title, publisher, access/review date, and external-link indicator. Do not copy paywalled standard text; summarize and link.

---

## 19. Initial source registry

The following official sources should seed the local reference catalog. Product availability and positioning were reviewed in August 2026 and must be rechecked before major releases.

### Standards and foundational concepts

- ISA-95 overview and series: https://www.isa.org/standards-and-publications/isa-standards/isa-95-standard
- ISA-95 committee scope: https://www.isa.org/standards-and-publications/isa-standards/isa-standards-committees/isa95
- OPC Foundation: https://opcfoundation.org/
- OPC UA architecture: https://opcfoundation.org/about/opc-technologies/opc-ua/
- Eclipse Sparkplug specification: https://sparkplug.eclipse.org/specification/
- OEE educational reference: https://www.oee.com/
- NIST Cybersecurity Framework: https://www.nist.gov/cyberframework
- NIST manufacturing/ICS security publications catalog: https://csrc.nist.gov/

### Architecture, industrial data, and cloud/edge

- Microsoft manufacturing documentation: https://learn.microsoft.com/en-us/industry/manufacturing/
- Microsoft intelligent factories and edge: https://learn.microsoft.com/en-us/industry/manufacturing/enable-intelligent-factories
- Azure IoT architecture: https://learn.microsoft.com/en-us/azure/architecture/guide/iot/iot-get-started
- AWS IoT SiteWise: https://docs.aws.amazon.com/iot-sitewise/latest/userguide/what-is-sitewise.html
- Microsoft Fabric: https://learn.microsoft.com/en-us/fabric/get-started/microsoft-fabric-overview
- Snowflake manufacturing: https://www.snowflake.com/en/solutions/industries/manufacturing/
- Databricks manufacturing: https://www.databricks.com/solutions/industries/manufacturing

### MES, operations, maintenance, planning, frontline, and security

- Siemens Opcenter: https://www.siemens.com/en-us/products/opcenter/
- Rockwell FactoryTalk ProductionCentre: https://www.rockwellautomation.com/en-us/products/software/factorytalk/operationsuite/mes/productioncentre.html
- Inductive Automation Ignition: https://inductiveautomation.com/ignition/
- IBM Maximo: https://www.ibm.com/products/maximo
- Siemens Senseye Predictive Maintenance: https://www.siemens.com/en-us/products/industrial-digitalization-services/senseye-predictive-maintenance/
- Kinaxis supply-chain orchestration: https://www.kinaxis.com/en/solutions/supply-chain-orchestration
- Blue Yonder supply-chain planning: https://blueyonder.com/solutions/supply-chain-planning
- o9 Integrated Business Planning: https://o9solutions.com/solutions/integrated-business-planning
- Tulip frontline operations: https://www.tulip.co/
- PTC Vuforia work instructions: https://www.ptc.com/en/technologies/augmented-reality/work-instructions
- NVIDIA industrial facility digital twins: https://www.nvidia.com/en-us/use-cases/industrial-facility-digital-twins/
- Claroty platform: https://www.claroty.com/platform
- Nozomi Networks platform: https://www.nozominetworks.com/platform

Where URLs differ by country or change over time, keep a source-health test that reports—but does not fail the application build for—unreachable external links.

---

## 20. Analytics without tracking

The overview needs local learning analytics but no external telemetry.

Calculate locally:

- completion by domain;
- mastery distribution;
- first-try and eventual correctness;
- confidence calibration;
- review queue using incorrect answers and time since mastery evidence;
- time estimate remaining, based on lesson metadata rather than invasive behavioral tracking;
- weak relationship clusters, e.g. learner knows OEE calculation but not TPM action mapping.

Do not collect precise attention time, device fingerprint, or background tab activity. Label estimates as estimates.

### Review scheduling

Use a lightweight local spaced-review algorithm:

- Incorrect/confident: review soonest.
- Incorrect/unsure: review soon.
- Correct/unsure: reinforce.
- Correct/confident: longer interval.
- Applied evidence: longer interval than recognition questions.

Allow the learner to turn review suggestions off.

---

## 21. Responsive behavior

### Desktop ≥ 1280 px

- Fixed/collapsible 240 px sidebar.
- Full top bar.
- 12-column grid.
- Side-by-side explanation and visual where useful.

### Tablet 768–1279 px

- Collapsed rail by default.
- 8-column grid.
- Simulator controls can occupy a left drawer or upper panel.

### Mobile < 768 px

- Navigation drawer.
- Single-column lessons.
- Tables become scrollable with a comparison-card alternative.
- Complex canvases offer read-only guided mode; editing remains possible with pan/zoom.
- Dashboard reduces to cards and horizontal bars; radar uses a list alternative.

---

## 22. Error and empty states

- Unknown route: suggest search and return to learning path.
- Corrupt local progress: preserve a downloadable backup, start a clean session only after confirmation.
- Failed import: list exact validation issues without modifying current data.
- Unsupported browser capability: disable only the affected visualization and provide table/form fallback.
- WebGL/WebGPU absence: never blocks core learning.
- No progress: show an orientation action, not an empty dashboard.
- No search results: suggest glossary aliases and browse-by-domain.
- External source unavailable: keep the local summary and mark the link temporarily unavailable.

---

## 23. Performance targets

- Initial compressed JS target under 1000 KB excluding lazy-loaded chart/canvas libraries; document exceptions.
- Route-level code splitting for simulations, React Flow, and large industry visuals.
- Largest Contentful Paint under 2.5 seconds on a typical broadband desktop and reasonable mid-range mobile.
- Normal interaction response under 100 ms.
- Search results under 100 ms after index initialization.
- Avoid layout shift when charts load.
- Use local SVG/WebP illustrations and lazy-load below the fold.
- Do not bundle remote product screenshots or copyrighted vendor imagery; use original diagrams and text links.

---

## 24. Testing strategy

### Unit tests

- All formulas, boundaries, units, and invalid inputs.
- Mastery and evidence scoring.
- Spaced-review selection.
- deterministic simulation reproducibility.
- import/export and migrations.
- content cross-reference validation.

### Component tests

- explanation-level switching;
- question feedback and confidence capture;
- accessible chart/table toggle;
- sidebar and command search;
- note and bookmark persistence;
- tool filters and comparison drawer.

### End-to-end tests

1. New learner completes orientation and sees dashboard update.
2. Learner completes an OEE worked example and challenge.
3. Learner changes industry and compares the same concept.
4. Learner builds and restores a solution-mapping canvas.
5. Learner exports, resets, and imports progress.
6. Application works offline after first load.
7. Keyboard-only learner completes a lesson and assessment.
8. Reduced-motion and high-contrast modes retain full function.

### Visual regression

Cover overview, lesson, OEE simulator, ISA-95 map, technology landscape, three industry labs, capstone, mobile navigation, and all color themes.

---

## 25. Implementation phases

### Phase 1 — Foundation and vertical slice

- App shell, design tokens, navigation, search scaffold.
- Content schemas and validators.
- IndexedDB progress.
- Overview dashboard.
- Factory Fundamentals and complete OEE module.
- OEE simulator and assessments.
- Offline shell.

**Exit criterion:** a learner can start from zero, understand OEE, calculate it, interpret it, and see evidence on the dashboard entirely offline.

### Phase 2 — Operational excellence

- Lean, Six Sigma, TPM.
- VSM, takt, Pareto/SPC, maintenance simulations.
- Glossary and cross-linking.

### Phase 3 — Architecture and supply chain

- ISA-95, integration, edge/cloud.
- Demand, inventory, bullwhip, S&OP.
- Technology category framework.

### Phase 4 — Industry labs

- Automotive, food and beverage, pharmaceutical labs.
- Cross-industry switcher and cases.

### Phase 5 — Data, AI, security, and tools

- Industrial data curriculum.
- AI method/use-case catalog.
- Security/governance.
- Market-ready product matrix and official links.

### Phase 6 — Capstone and hardening

- Problem Explorer and solution canvas.
- Capstone scoring.
- Accessibility audit, performance work, offline validation, content QA, and full test suite.

---

## 26. Definition of done

The product is complete when all of the following are true:

- All required modules and three industry labs are present.
- A first-time learner can follow a coherent default path without prior domain knowledge.
- Every major concept has simple, practical, and professional explanations.
- Every formula has variables, units, a worked example, validation, and interpretation.
- Every AI use case starts with a defined operational problem and ends with a human or system action and measurable result.
- All 25 required visualizations/interactions are implemented or an approved accessible equivalent is documented.
- Progress, notes, bookmarks, simulations, export/import, and reset work without a backend.
- The app is functional offline after first load.
- All vendor references link to official sources and have a review date.
- No vendor is presented as a universal recommendation.
- No production equipment can be controlled.
- Content and cross-reference validation pass.
- Formula and scoring tests pass.
- Critical Playwright journeys pass on Chromium, Firefox, and WebKit.
- WCAG 2.2 AA audit has no critical issues.
- The reference UI’s clarity and density are reflected without copying its identity or data.

---

## 27. Coding-agent launch instructions

The implementation agent should begin with Phase 1 and build a complete vertical slice rather than generating empty routes for the entire curriculum.

First deliverable:

1. Scaffold React/TypeScript/Vite and the specified route architecture.
2. Implement the app shell closely following the design system.
3. Define Zod content schemas and seed the Factory Fundamentals and OEE content from this document.
4. Build the Overview dashboard with truthful separated metrics.
5. Build the full OEE lesson sequence, worked example, simulator, challenge mode, and evidence tracking.
6. Persist progress in IndexedDB.
7. Add local search for the implemented content.
8. Add offline caching.
9. Add unit, component, and end-to-end tests for this vertical slice.
10. Provide screenshots at desktop, tablet, and mobile widths and fix visual defects before expanding the curriculum.

The agent must not create mock buttons that appear functional. Any unfinished feature must be visibly labeled “Planned” and excluded from completion calculations. Prefer accurate, complete learning interactions over decorative dashboards.

---

## 28. Final product promise

After completing Manufacturing Learning Studio, a learner should be able to enter a conversation about downtime, quality, throughput, planning, or factory digitalization and ask the right sequence of questions:

1. What is physically happening?
2. Which customer or operating value is affected?
3. Which loss or variation framework describes it?
4. How is the metric defined and what is its boundary?
5. What decision or action needs to improve?
6. What data is required, where does it live, and can it be trusted?
7. Is process change, a rule, analytics, optimization, or AI the simplest suitable response?
8. Where should it run, and how will it integrate safely?
9. Who acts, who approves, and what happens if it is wrong?
10. How will the organization prove and sustain value?

That translation capability—not memorization of vendor names—is the product’s ultimate learning outcome.
