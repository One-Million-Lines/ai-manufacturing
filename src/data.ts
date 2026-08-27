export type Level = 'simple' | 'practical' | 'professional';

export interface Lesson {
  id: string; slug: string; module: string; phase: number; title: string; minutes: number; domain: string;
  situation: string; objectives: string[]; definitions: Record<Level, string>; keyPoints: string[];
  example: string; misconception: string; question: string; options: string[]; answer: number;
}

export const lessons: Lesson[] = [
  { id:'factory-system', slug:'factory-as-a-system', module:'Factory Fundamentals', phase:0, title:'The factory as a system', minutes:12, domain:'Foundations',
    situation:'A customer order is late although every machine reported high utilization. Where did the time go?',
    objectives:['Distinguish physical and information flow','Trace an exception across the factory','Explain why local optimization can hurt the system'],
    definitions:{simple:'A factory coordinates materials, people, machines, information, money, and decisions to make a repeatable output.',practical:'Orders and plans move toward production while status, quality, consumption, and exceptions move back. Output depends on the slowest constrained flow—not the busiest machine.',professional:'Manufacturing is a sociotechnical transformation system with coupled material, information, decision, and cash flows. Its performance must be optimized at an explicit system boundary.'},
    keyPoints:['Inputs include material, energy, labor, machine time, knowledge, and capital.','Discrete, batch, continuous, and job-shop operations have different dominant constraints.','Plant decisions are shared across operations, engineering, quality, maintenance, planning, OT, IT, and finance.'],
    example:'A restaurant order is like a sales order; recipes are like bills of material and routings; kitchen stations are work centers. More ovens do not help when plating is the bottleneck.',
    misconception:'A factory is not simply a collection of machines. High local utilization can create queues and longer lead time.',
    question:'Which action best addresses a late order when WIP is building before one station?',options:['Run every upstream machine faster','Find and relieve the constrained station','Buy a company-wide AI platform','Increase every inventory buffer'],answer:1 },
  { id:'lean-value', slug:'lean-value-and-flow', module:'Lean', phase:1, title:'Value, waste, flow, and pull', minutes:16, domain:'Lean',
    situation:'A line looks busy: forklifts move constantly and operators search for tools, yet customer lead time is growing.',
    objectives:['Recognize the eight Lean wastes','Distinguish takt, cycle, and lead time','Select process changes before technology'],
    definitions:{simple:'Lean helps value flow to the customer with less wasted time, movement, material, and effort.',practical:'TIMWOODS names transportation, inventory, motion, waiting, overproduction, overprocessing, defects, and unused skills. Pull limits work to real demand.',professional:'Lean is a management system for maximizing customer value through flow, pull, respect for people, standard work, visible conditions, and continuous improvement.'},
    keyPoints:['Takt = available production time ÷ customer demand.','Cycle time is time between completed units; lead time is request-to-delivery elapsed time.','5S, VSM, Kanban, kaizen, poka-yoke, standard work, and SMED solve different problems.'],
    example:'With 420 available minutes and demand of 210 units, takt is 2 min/unit. A station cycling at 2.4 min cannot meet demand without a change.',
    misconception:'Lean is not headcount reduction, and Kanban is not merely a task board.',question:'A tool is fetched from across the aisle every cycle. What is the simplest first response?',options:['Train a vision model','Add point-of-use storage','Install an MES','Increase batch size'],answer:1 },
  { id:'quality-variation', slug:'variation-and-dmaic', module:'Six Sigma', phase:1, title:'Variation, quality, and DMAIC', minutes:18, domain:'Quality',
    situation:'Fill weights are sometimes low and sometimes high. The team adjusts the machine after every reading and variation worsens.',
    objectives:['Separate common and special causes','Use DMAIC as an evidence workflow','Distinguish control and specification limits'],
    definitions:{simple:'Six Sigma uses evidence to understand variation, find causes, and keep improvements working.',practical:'DMAIC asks: define the problem, measure a trusted baseline, analyze causes, improve with a tested change, then control the gain.',professional:'Statistical quality improvement separates process behavior from customer requirements and requires operational definitions, measurement-system adequacy, verified causal mechanisms, and a control plan.'},
    keyPoints:['DPMO = defects ÷ (units × opportunities/unit) × 1,000,000.','Control limits come from process behavior; specification limits come from requirements.','Pareto, fishbone, 5 Whys, SPC, FMEA, and capability analysis answer different questions.'],
    example:'Routine commute fluctuation is common cause; a road closure is special cause. One needs system improvement, the other event investigation.',
    misconception:'A stable process can be out of specification; a temporarily in-spec process can be unstable.',question:'A stable process repeatedly misses the customer specification. What is true?',options:['The control chart must be wrong','The process can be stable but incapable','Every miss is a special cause','More inspection changes capability'],answer:1 },
  { id:'tpm-maintenance', slug:'tpm-and-maintenance', module:'TPM & Maintenance', phase:1, title:'TPM, reliability, and maintenance', minutes:17, domain:'Maintenance',
    situation:'A low-cost motor fails often on the bottleneck. Another expensive asset rarely fails and has installed redundancy. Which deserves attention?',
    objectives:['Compare maintenance strategies','Calculate reliability metrics','Prioritize production risk'],
    definitions:{simple:'Maintenance keeps equipment able to do its job; the best timing depends on failure risk and consequence.',practical:'Reactive fixes after failure; preventive uses an interval; condition-based uses a threshold; predictive estimates future risk; prescriptive recommends an action.',professional:'TPM is a cross-functional operating system for equipment effectiveness. Reliability decisions combine failure mode, criticality, detectability, action horizon, capacity impact, labor, and spares.'},
    keyPoints:['MTBF = operating time ÷ failures; MTTR = repair time ÷ repairs.','Approximate inherent availability = MTBF ÷ (MTBF + MTTR).','Breakdowns/setup affect availability; small stops/speed affect performance; rejects affect quality.'],
    example:'Predicting bearing risk only matters if the horizon allows a qualified technician, spare part, and planned intervention.',
    misconception:'Predictive maintenance is not “collect every sensor and predict failure.” Start with a decision and failure mode.',question:'Which asset is normally the best first predictive-maintenance candidate?',options:['Any new machine','A critical, failure-prone asset with an actionable signal','The asset with most sensors','The most expensive spare'],answer:1 },
  { id:'oee', slug:'oee-and-losses', module:'OEE & Metrics', phase:1, title:'OEE boundaries and loss accounting', minutes:18, domain:'Metrics',
    situation:'Two teams both report 85% OEE but exclude different breaks, microstops, and scrap. Their numbers cannot be compared.',
    objectives:['Calculate all OEE factors','Explain the planned-time boundary','Turn the largest loss into an investigation'],
    definitions:{simple:'OEE shows how much planned production time made good product at the intended speed.',practical:'OEE = availability × performance × quality. Each factor exposes a different family of equipment loss.',professional:'Overall Equipment Effectiveness is a diagnostic loss-accounting metric whose validity depends on governed schedule boundaries, ideal-cycle assumptions, reason codes, and quality classification.'},
    keyPoints:['Availability = run time ÷ planned production time.','Performance = ideal cycle time × total count ÷ run time.','Quality = good count ÷ total count; OEE is the product of all three.'],
    example:'450 planned min, 60 downtime, 0.5 min/unit, 700 total, 665 good → 86.67% A × 89.74% P × 95% Q = 73.89% OEE.',
    misconception:'85% is not a universal target. High OEE can still mean overproduction, and boundaries can be gamed.',question:'A line runs all planned time but below its ideal rate. Which factor falls?',options:['Availability','Performance','Quality','Schedule utilization'],answer:1 },
  { id:'isa95', slug:'isa-95-and-automation', module:'ISA-95 & Automation', phase:2, title:'ISA-95 and factory architecture', minutes:18, domain:'Automation',
    situation:'A PLC tag says LN1_SPD, MES says Line-01 rate, and ERP knows only work center 4100. All refer to the same process.',
    objectives:['Place factory activities across levels 0–4','Explain why IT/OT silos exist','Choose edge or cloud from constraints'],
    definitions:{simple:'Factory architecture connects the physical process to sensing, control, operations, and business planning.',practical:'Levels 0–2 handle process and control; level 3 manages manufacturing operations; level 4 plans business and logistics.',professional:'ISA-95 supplies activity and information-integration language, not a rigid modern network pyramid. System placement spans levels and must respect safety, latency, autonomy, semantics, and trust boundaries.'},
    keyPoints:['Deterministic safety control stays in engineered control systems.','OPC UA adds interoperability and models; MQTT is pub/sub transport; Sparkplug adds industrial conventions.','Historian, MES, QMS, CMMS, PLM, ERP, and planning systems hold different records.'],
    example:'A 20 ms defect reject belongs near the line; fleetwide model training belongs centrally; the approved model returns to managed edge inference.',
    misconception:'Moving bytes is not semantic interoperability. Identity, units, state, time, and context must agree.',question:'Where should an emergency-stop decision execute?',options:['Cloud AI service','Enterprise data lake','Appropriately engineered local safety control','Monthly planning system'],answer:2 },
  { id:'supply-chain', slug:'supply-chain-and-sop', module:'Supply Chain & S&OP', phase:3, title:'Demand, inventory, bullwhip, and S&OP', minutes:18, domain:'Supply Chain',
    situation:'Retail demand rises 5%, yet the supplier sees orders jump 40% as each tier overcorrects.',
    objectives:['Explain forecast uncertainty and bullwhip','Calculate basic inventory policies','Reconcile demand, capacity, inventory, and finance'],
    definitions:{simple:'Supply-chain planning balances what customers may need with material, capacity, time, cash, and risk.',practical:'Forecasts are uncertain expectations. Safety stock protects service; excess stock ties cash and can expire. S&OP creates one cross-functional plan.',professional:'Planning aligns horizons, granularity, uncertainty, service targets, inventory positioning, finite capacity, supplier constraints, and financial outcomes through governed assumptions and decisions.'},
    keyPoints:['Reorder point = lead-time demand + safety stock.','EOQ is a simplified economic model with stable-demand assumptions.','Visibility and shorter feedback loops reduce—rather than eliminate—bullwhip.'],
    example:'A weather forecast informs preparation but is not a promise; demand forecasts similarly need ranges, assumptions, and bias monitoring.',
    misconception:'Resilience is not simply more inventory; alternatives include qualification, redesign, multi-sourcing, and recovery planning.',question:'What most directly reduces bullwhip caused by hidden end demand?',options:['Longer order batches','Shared demand and inventory visibility','More local forecast overrides','Higher utilization targets'],answer:1 },
  { id:'digital-thread', slug:'digital-engineering', module:'Digital Engineering & PLM', phase:5, title:'Digital engineering and the product lifecycle', minutes:15, domain:'Digital Engineering',
    situation:'Production receives a drawing revision, but the manufacturing bill and work instruction still describe the previous design.',
    objectives:['Trace product decisions end to end','Distinguish EBOM, MBOM, and as-built','Define useful digital-twin scope'],
    definitions:{simple:'A digital thread keeps product intent, build instructions, actual production, quality, and service connected through change.',practical:'PLM governs requirements, designs, bills, process plans, and engineering changes. MES records what was actually built.',professional:'Traceable configuration continuity links authoritative requirements, EBOM/MBOM, process planning, effectivity, execution genealogy, nonconformance, delivered configuration, and service feedback.'},
    keyPoints:['EBOM is product as designed; MBOM is product as manufacturing builds it.','A digital twin needs a declared object, purpose, fidelity, synchronization, and decision.','Frontline adoption requires fit with real work—not only system deployment.'],
    example:'Like building from current approved drawings, manufacturing change control prevents obsolete intent from reaching the floor.',
    misconception:'A digital twin is not every dashboard or 3D model.',question:'Which record best answers what components were actually installed in a serialized unit?',options:['EBOM','Marketing catalog','As-built configuration','Forecast'],answer:2 },
  { id:'industrial-data', slug:'industrial-data-foundation', module:'Industrial Data', phase:5, title:'Industrial data from signal to decision', minutes:16, domain:'Industrial Data',
    situation:'A temperature spike appears before a defect, but timestamps, units, product variant, and equipment state are missing.',
    objectives:['Contextualize time-series signals','Choose an appropriate data platform role','Test data fitness for a decision'],
    definitions:{simple:'Industrial data becomes useful when a signal is connected to the right asset, time, product, operating state, and action.',practical:'Telemetry, events, master data, transactions, documents, images, and genealogy require consistent identity and time context.',professional:'Decision-grade industrial data requires provenance, semantic identity, time synchronization, units, state segmentation, lineage, quality controls, and ownership across historian, streaming, operational, and analytical stores.'},
    keyPoints:['A historian optimizes time-series collection; a warehouse/lakehouse serves broader analytical use.','Completeness alone does not prove representativeness or causal relevance.','Start from the decision and work backward to minimum useful data.'],
    example:'A vibration value without asset, load, speed, sensor orientation, unit, and timestamp cannot support a reliable maintenance decision.',
    misconception:'Centralizing data does not automatically harmonize its meaning.',question:'What should be defined before collecting every available PLC tag?',options:['Cloud vendor','Decision and minimum useful context','Dashboard color','Model family'],answer:1 },
  { id:'ai-methods', slug:'ai-method-selection', module:'AI Use Cases', phase:6, title:'Choosing analytics and AI responsibly', minutes:18, domain:'AI',
    situation:'A sponsor asks for “AI to improve yield” without defining the loss, action, owner, horizon, or baseline.',
    objectives:['Select the simplest viable method','Design the human workflow','Define value and guardrails'],
    definitions:{simple:'AI is one possible tool for improving a specific decision; it is not the starting point.',practical:'Begin with the operational loss and action. Compare process change, rule, statistics, optimization, machine learning, and generative assistance.',professional:'Industrial AI is a governed sociotechnical control or decision-support component requiring valid data, bounded behavior, workflow integration, monitoring, fallback, accountable ownership, and causal value verification.'},
    keyPoints:['Rules beat models when the relationship is stable and explicit.','Model metrics must connect to operational cost, false-action risk, and guardrails.','Generative output proposes or summarizes; accountable people approve regulated or safety-relevant action.'],
    example:'A vision score becomes useful only when thresholds, variant context, reject/hold/reinspect workflow, traceability, monitoring, and fallback are defined.',
    misconception:'A model score is not automatically a quality or maintenance decision.',question:'What is the best first question for a proposed AI use case?',options:['Which foundation model?','What operational decision and measurable loss should improve?','How much data can we move?','Which vendor leads the market?'],answer:1 },
  { id:'security', slug:'ot-security-and-governance', module:'OT Security & Governance', phase:6, title:'OT security, safety, and AI governance', minutes:17, domain:'Security',
    situation:'A model update would improve inspection accuracy but requires a production-line deployment during peak output.',
    objectives:['Apply defense in depth','Separate advisory from control authority','Plan monitored and reversible change'],
    definitions:{simple:'Protecting a factory means keeping people, process, equipment, data, and decisions safe while production remains dependable.',practical:'Segment networks, minimize access, inventory assets, control changes, monitor safely, back up, test recovery, and define manual fallback.',professional:'OT cyber risk is managed through consequence-aware architecture, zones and conduits, least privilege, secure remote access, asset/configuration governance, tested recovery, supplier controls, and safety-integrated incident response.'},
    keyPoints:['Availability and safety shape patch and change windows; they do not excuse unmanaged risk.','Models need versioning, approval, monitoring, rollback, and defined authority.','No learning simulation controls real equipment.'],
    example:'Deploy an inspection model as a signed, approved artifact with shadow validation, bounded output, rollback, and an operator escalation path.',
    misconception:'OT teams care about confidentiality and IT teams care about availability; priorities differ by consequence, not by exclusive ownership.',question:'What should happen if an edge inspection model becomes unavailable?',options:['Silently accept all units','Use a predefined safe fallback and escalation','Let it self-modify','Disable audit logging'],answer:1 },
];

export const industries = [
  {slug:'automotive',name:'Automotive assembly',type:'Discrete · high-volume · sequence-sensitive',flow:['Stamping','Body & weld','Paint','Final assembly','End-of-line test','Yard'],identity:'Serialized unit / VIN',constraint:'Takt, sequence, mixed-model flow',caseStudy:'A camera checks a missing clip before trim covers it. Edge inference returns a station result to PLC/MES; an operator confirms uncertain cases; image and model versions preserve traceability.',risks:['False accept/reject','Variant context','Lighting drift','Action latency']},
  {slug:'food-beverage',name:'Food & beverage',type:'Batch/process · perishable · recipe-controlled',flow:['Receiving','Storage','Batching','Processing','Filling','Packaging','Distribution'],identity:'Lot / batch / time window',constraint:'Shelf life, yield, sanitation, allergens',caseStudy:'A flavor changeover falls from 70 minutes by externalizing staging and parallelizing verified work while preserving allergen cleaning and release checks.',risks:['Food safety','Process drift','Expiry','Over-adjustment']},
  {slug:'pharma',name:'Pharmaceutical manufacturing',type:'Regulated batch · validated · release-controlled',flow:['Quarantine','Dispensing','Compounding','Processing','Filling','Packaging','Testing','Release'],identity:'Batch / lot with controlled status',constraint:'Validation, data integrity, quality release',caseStudy:'A deviation assistant retrieves controlled SOPs and similar closed deviations, then proposes a cited investigation outline. A qualified reviewer—not the model—owns approval.',risks:['Hallucination','Audit trail','Access control','Validated state']}
];

export const problems = ['Unplanned downtime','Chronic microstops','Slow cycle / low throughput','Long changeovers','Quality defects and rework','Process variation','Excess WIP and lead time','Stockouts and excess inventory','Forecast error and bias','Supplier disruption','Poor traceability','Siloed IT/OT data','Operator knowledge loss','Energy and material waste','Slow deviation investigation'].map((name,i)=>({
  slug:name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,''), name,
  signal:['Stops, alarms, lost output, overtime','Brief repeated stops hidden in totals','Cycle time exceeds takt or bottleneck capacity','Extended non-producing setup window','Scrap, rework, holds, complaints'][i%5],
  lens:['TPM · OEE availability','OEE performance · focused improvement','Flow · constraint management','SMED · standard work','DMAIC · quality loss'][i%5],
  baseline:['Downtime minutes and lost units','Stop frequency, duration, context','Throughput, cycle distribution, WIP','Internal/external task timeline','First-pass yield and defect Pareto'][i%5],
  nonDigital:['Failure-mode review and planned work','Remove nuisance causes; standardize response','Balance work and relieve constraint','Externalize and parallelize safe tasks','Containment and verified root-cause work'][i%5],
  digital:['Condition monitoring with CMMS workflow','High-resolution event/reason capture','Contextual cycle analytics or optimization','Digital checklist and changeover analytics','SPC, vision, or predictive quality'][i%5],
  guardrail:['Safety and false-alarm load','No unsafe automatic restarts','Quality, safety, and upstream starvation','Safety, hygiene, and quality checks','False accepts, traceability, disposition'][i%5]
}));

export const tools = [
  ['MES / MOM','Siemens Opcenter','Level 3 execution, genealogy, quality and performance','https://www.siemens.com/en-us/products/opcenter/'],
  ['MES / MOM','FactoryTalk ProductionCentre','Production execution and operations records','https://www.rockwellautomation.com/en-us/products/software/factorytalk/operationsuite/mes/productioncentre.html'],
  ['SCADA / integration','Ignition','Site visualization, connectivity, applications and integration','https://inductiveautomation.com/ignition/'],
  ['EAM / CMMS','IBM Maximo','Asset, maintenance, work and reliability management','https://www.ibm.com/products/maximo'],
  ['Predictive maintenance','Siemens Senseye','Condition and predictive maintenance workflows','https://www.siemens.com/en-us/products/industrial-digitalization-services/senseye-predictive-maintenance/'],
  ['Supply-chain planning','Kinaxis','Concurrent supply-chain planning and orchestration','https://www.kinaxis.com/en/solutions/supply-chain-orchestration'],
  ['Supply-chain planning','Blue Yonder','Demand, supply and inventory planning','https://blueyonder.com/solutions/supply-chain-planning'],
  ['Integrated planning','o9','Integrated business planning and decision support','https://o9solutions.com/solutions/integrated-business-planning'],
  ['Frontline operations','Tulip','Composable frontline apps and work guidance','https://www.tulip.co/'],
  ['OT security','Claroty','Industrial asset visibility and cyber risk controls','https://www.claroty.com/platform'],
  ['OT security','Nozomi Networks','OT/IoT visibility and threat monitoring','https://www.nozominetworks.com/platform'],
  ['Industrial data','AWS IoT SiteWise','Industrial equipment data collection and modeling','https://docs.aws.amazon.com/iot-sitewise/latest/userguide/what-is-sitewise.html'],
].map(([category,name,scope,url],i)=>({id:`tool-${i}`,category,name,scope,url,reviewed:'August 2026'}));

export const glossary = [
  ['Andon','A visible signal that calls attention to an abnormal condition and triggers a response.'],['BOM','Bill of material: the structured list of items needed for a product.'],['Cycle time','Actual elapsed time between completed units at a process.'],['DPMO','Defects per million opportunities, using a declared opportunity boundary.'],['EBOM','Engineering bill of material: product structure as designed.'],['Gemba','The actual place where value is created and work occurs.'],['Historian','A system optimized to collect, store, and retrieve timestamped industrial data.'],['ISA-95','A family of standards describing enterprise-control integration activities and information.'],['Lead time','Elapsed time from a defined request to delivery boundary.'],['MBOM','Manufacturing bill of material: product structure as manufacturing builds it.'],['MES','Manufacturing execution system: manages and records production operations.'],['OEE','Overall Equipment Effectiveness: availability × performance × quality.'],['OPC UA','A platform-independent interoperability framework with security and information modeling.'],['PLC','Programmable logic controller used for deterministic machine or process control.'],['SCADA','Supervisory control and data acquisition for monitoring and supervisory operation.'],['Takt time','Available production time divided by customer demand.'],['TPM','Total Productive Maintenance: cross-functional equipment-effectiveness system.'],['WIP','Work in process: material started but not yet completed.']
].map(([term,definition])=>({term,definition}));

export const references = [
  ['ISA-95 standard overview','International Society of Automation','https://www.isa.org/standards-and-publications/isa-standards/isa-95-standard'],
  ['OPC UA technologies','OPC Foundation','https://opcfoundation.org/about/opc-technologies/opc-ua/'],
  ['Sparkplug specification','Eclipse Foundation','https://sparkplug.eclipse.org/specification/'],
  ['Cybersecurity Framework','NIST','https://www.nist.gov/cyberframework'],
  ['OEE educational reference','Vorne Industries','https://www.oee.com/']
].map(([title,publisher,url])=>({title,publisher,url,reviewed:'27 August 2026'}));

export const nav = [
 {label:'OVERVIEW',items:[['Overview','/','LayoutDashboard'],['Learning Path','/learn','Route'],['Manufacturing Map','/map','Network']]},
 {label:'FOUNDATIONS',items:[['Factory Fundamentals','/learn/factory-as-a-system','Factory'],['Lean','/learn/lean-value-and-flow','Workflow'],['Six Sigma','/learn/variation-and-dmaic','BadgeCheck'],['TPM & Maintenance','/learn/tpm-and-maintenance','Wrench'],['OEE & Metrics','/learn/oee-and-losses','Gauge'],['ISA-95 & Automation','/learn/isa-95-and-automation','Layers'],['Supply Chain & S&OP','/learn/supply-chain-and-sop','Truck']]},
 {label:'PRACTICE',items:[['Calculators & Simulators','/simulators','Calculator'],['Industry Labs','/industries','FlaskConical'],['Problem Explorer','/problems','SearchCheck'],['Factory Field Guide','/field-guide','ClipboardList'],['Case Notebook','/notes','NotebookPen']]},
 {label:'DIGITAL & AI',items:[['Digital Engineering & PLM','/engineering','DraftingCompass'],['Industrial Data','/ai-data','Database'],['AI Use Cases','/ai-data#ai','BrainCircuit'],['Edge, Cloud & Integration','/architecture','CloudCog'],['OT Security & Governance','/security','ShieldCheck'],['Technology Landscape','/tools','Boxes']]},
 {label:'ASSESS',items:[['Knowledge Checks','/assessments','CircleHelp'],['Scenario Assessment','/assessments/scenario','ScanSearch'],['Mastery & Evidence','/mastery','Award'],['Glossary','/glossary','BookOpen'],['References','/references','Library']]},
 {label:'UTILITY',items:[['Bookmarks & Notes','/notes','Bookmark'],['Settings & Data','/settings','Settings']]}
];
