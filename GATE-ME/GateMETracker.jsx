import { useState, useEffect, useMemo } from "react";

const STORAGE_KEY = "gate-me-2027-progress";

const SECTIONS = [
  {
    id: "math",
    title: "Engineering Mathematics",
    subjects: [
      { name: "Linear Algebra", items: ["Matrix algebra", "Systems of linear equations", "Eigen values and eigen vectors"] },
      {
        name: "Calculus",
        items: [
          "Functions of single variable", "Limit, continuity and differentiability", "Mean value theorems",
          "Indeterminate forms", "Definite and improper integrals", "Double and triple integrals",
          "Partial derivatives, total derivative", "Taylor series (one and two variables)", "Maxima and minima",
          "Fourier series", "Gradient, divergence and curl", "Vector identities", "Directional derivatives",
          "Line, surface and volume integrals", "Gauss, Stokes and Green's theorems",
        ],
      },
      {
        name: "Differential Equations",
        items: [
          "First order equations (linear and nonlinear)", "Higher order linear ODEs with constant coefficients",
          "Euler-Cauchy equation", "Initial and boundary value problems", "Laplace transforms",
          "Heat, wave and Laplace's equations",
        ],
      },
      {
        name: "Complex Variables",
        items: ["Analytic functions", "Cauchy-Riemann equations", "Cauchy's integral theorem and formula", "Taylor and Laurent series"],
      },
      {
        name: "Probability and Statistics",
        items: [
          "Definitions of probability", "Sampling theorems", "Conditional probability",
          "Mean, median, mode, standard deviation", "Random variables", "Binomial, Poisson and normal distributions",
        ],
      },
      {
        name: "Numerical Methods",
        items: [
          "Linear and non-linear algebraic equations", "Trapezoidal and Simpson's rules",
          "Single and multi-step methods for ODEs",
        ],
      },
    ],
  },
  {
    id: "amd",
    title: "Applied Mechanics and Design",
    subjects: [
      {
        name: "Engineering Mechanics",
        items: [
          "Free-body diagrams and equilibrium",
          "Friction: rolling resistance, belt-pulley, brakes, clutches, screw jack, wedge",
          "Plane trusses and frames", "Virtual work", "Kinematics and dynamics of rigid bodies in plane motion",
          "Impulse, momentum and energy formulations",
        ],
      },
      {
        name: "Mechanics of Materials",
        items: [
          "Stress and strain, elastic constants", "2D stress and strain transformations", "Mohr's circle",
          "Thin-walled pressure vessels", "Shear force and bending moment diagrams", "Bending and shear stresses",
          "Shear centre", "Deflection of beams", "Torsion of circular shafts", "Euler's theory of columns",
          "Energy methods", "Thermal stresses", "Strain gauges and rosettes",
          "Toughness, hardness, impact strength",
        ],
      },
      {
        name: "Theory of Machines",
        items: [
          "Displacement, velocity, acceleration analysis of plane mechanisms", "Dynamic analysis of linkages",
          "Cams", "Gears and gear trains", "Flywheels and governors", "Balancing of reciprocating and rotating masses",
          "Gyroscope",
        ],
      },
      {
        name: "Vibrations",
        items: [
          "Free and forced vibration (1 and 2 DOF)", "Damping estimation and effects",
          "Vibration isolation, transmissibility ratio", "Resonance", "Critical speeds of shafts",
          "Control system, PID controller, transfer function",
        ],
      },
      {
        name: "Machine Design",
        items: [
          "Design for static and dynamic loading", "Failure theories", "Fatigue strength and S-N diagram",
          "Bolted, riveted and welded joints", "Shafts", "Gears", "Belt drives",
          "Rolling and sliding contact bearings", "Brakes and clutches", "Springs",
        ],
      },
    ],
  },
  {
    id: "fts",
    title: "Fluid Mechanics and Thermal Sciences",
    subjects: [
      {
        name: "Fluid Mechanics",
        items: [
          "Fluid properties", "Fluid statics, submerged bodies, floating stability",
          "Control-volume analysis (mass, momentum, energy)", "Fluid acceleration",
          "Differential equations of continuity and momentum", "Velocity potential", "Bernoulli's equation",
          "Dimensional analysis", "Viscous flow of incompressible fluids", "Boundary layer",
          "Elementary turbulent flow", "Pipe flow, head losses, bends and fittings",
          "1D high speed compressible flow", "Converging and converging-diverging nozzles",
        ],
      },
      {
        name: "Heat Transfer",
        items: [
          "Modes of heat transfer", "1D conduction, resistance and electrical analogy", "Fins",
          "Unsteady conduction, lumped parameter system", "Thermal boundary layer",
          "Dimensionless parameters in free and forced convection", "Correlations: flat plates and pipes",
          "Boiling and condensation", "Effect of turbulence", "Heat exchangers: LMTD and NTU",
          "Radiation: Stefan-Boltzmann, Wien's displacement law", "Black and grey surfaces, view factors, radiation network",
        ],
      },
      {
        name: "Thermodynamics",
        items: [
          "Systems and processes", "Properties of pure substances", "Ideal and real gases",
          "Zeroth, first and second laws", "Work, heat, energy and entropy changes",
          "First and second laws for closed and open systems", "Property charts and tables",
          "Availability and irreversibility", "Thermodynamic relations",
        ],
      },
      {
        name: "Applications",
        items: [
          "Vapour and gas power cycles, regeneration and reheat", "I.C. engines: Otto, Diesel, dual cycles",
          "Combustion: air-fuel ratio, equivalence ratio", "Refrigeration and heat pump cycles",
          "Moist air, psychrometric chart and processes", "Turbomachinery: impulse and reaction, velocity diagrams",
          "Pelton, Francis and Kaplan turbines", "Steam and gas turbines", "Air and gas compressors",
          "Pumps and pump characteristics",
        ],
      },
    ],
  },
  {
    id: "mmi",
    title: "Materials, Manufacturing and Industrial Engineering",
    subjects: [
      {
        name: "Engineering Materials",
        items: [
          "Crystal structure of common metals", "Phase diagrams", "Heat treatment",
          "Metals, alloys, polymers, composites, ceramics", "Engineering and true stress-strain diagrams",
        ],
      },
      {
        name: "Casting, Forming and Joining",
        items: [
          "Casting processes", "Patterns, moulds and core", "Solidification, riser and gating design, defects",
          "Plastic deformation and yield criteria", "Hot and cold working", "Bulk and sheet forming, load estimation",
          "Powder metallurgy", "Welding, brazing, soldering", "Solid-state welding, adhesive bonding",
          "Non-destructive testing",
        ],
      },
      {
        name: "Machining and Machine Tools",
        items: [
          "Basic machining operations and machine tools", "Single-point and multipoint cutting tools",
          "Turning tool geometry: ASA and ORS", "Mechanics of machining", "Tool materials, tool life and wear",
          "Economics of machining", "Abrasive machining", "Non-traditional machining", "Work holding, jigs and fixtures",
        ],
      },
      {
        name: "Additive Manufacturing",
        items: ["Principles of AM processes", "Advantages, limitations and applications"],
      },
      {
        name: "Metrology and Inspection",
        items: [
          "Limits, fits and tolerances", "Linear and angular measurements", "Comparators", "Interferometry",
          "Form and finish measurement", "Alignment and testing methods", "Tolerance analysis", "CMM principle",
        ],
      },
      {
        name: "CAM and Automation",
        items: [
          "CAD/CAM concepts and integration", "NC/CNC machines and programming",
          "Pneumatic, electro-pneumatic, hydraulic actuators", "Programmable logic controllers",
        ],
      },
      {
        name: "Production Planning and Control",
        items: [
          "Work study, productivity", "Forecasting models", "Aggregate production planning", "Scheduling",
          "Materials requirement planning", "Six sigma, lean manufacturing",
          "Inventory control: deterministic models, safety stock, systems", "Quality and reliability for product lifecycle",
        ],
      },
      {
        name: "Operations Research",
        items: ["Linear programming, Simplex method", "Transportation, assignment, network flow", "Simple queuing models", "PERT and CPM"],
      },
    ],
  },
];

const css = `
.gt{--bg:#eef2f5;--ink:#13233a;--mute:#5d6b7c;--line:#d5dce4;--track:#dbe2ea;--fill:#2447c9;--done:#1b8a5a;
  font-family:"IBM Plex Sans","Segoe UI",system-ui,sans-serif;background:var(--bg);color:var(--ink);
  min-height:100vh;padding:24px 16px 64px;box-sizing:border-box}
.gt *{box-sizing:border-box}
.gt-wrap{max-width:760px;margin:0 auto}
.gt h1{font-size:26px;margin:0 0 4px;font-weight:700;letter-spacing:-.01em}
.gt-sub{color:var(--mute);margin:0 0 20px;font-size:14px}
.gt-total{background:#fff;border:1px solid var(--line);border-radius:10px;padding:18px 18px 16px;margin-bottom:20px}
.gt-total-row{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:10px}
.gt-pct{font-size:40px;font-weight:700;line-height:1}
.gt-count{color:var(--mute);font-size:14px}
.gt-bar{height:12px;background:var(--track);border-radius:6px;overflow:hidden}
.gt-bar.sm{height:8px;border-radius:4px}
.gt-bar.xs{height:5px;border-radius:3px;margin-top:6px}
.gt-fill{height:100%;background:var(--fill);border-radius:inherit;transition:width .25s ease}
.gt-fill.done{background:var(--done)}
.gt-sec{background:#fff;border:1px solid var(--line);border-radius:6px;margin-bottom:10px}
.gt-head{all:unset;display:block;width:100%;padding:14px 16px;cursor:pointer;box-sizing:border-box}
.gt-head:focus-visible,.gt-item input:focus-visible,.gt-btn:focus-visible{outline:2px solid var(--fill);outline-offset:2px}
.gt-head-row{display:flex;justify-content:space-between;gap:12px;margin-bottom:8px;font-weight:600;font-size:15px}
.gt-head-row span:last-child{color:var(--mute);font-weight:500;font-size:13px;white-space:nowrap}
.gt-list{border-top:1px solid var(--line);padding:4px 16px 12px}
.gt-subj{margin-top:14px}
.gt-subj-row{display:flex;justify-content:space-between;gap:12px;font-weight:600;font-size:14px}
.gt-subj-row span:last-child{color:var(--mute);font-weight:500;font-size:12px}
.gt-item{display:flex;gap:10px;align-items:flex-start;padding:7px 0;cursor:pointer;font-size:14px}
.gt-item input{margin-top:3px;width:16px;height:16px;accent-color:var(--done);flex:none}
.gt-item.on span{color:var(--mute);text-decoration:line-through}
.gt-actions{display:flex;gap:8px;margin-top:14px}
.gt-btn{font:inherit;font-size:13px;padding:7px 12px;border:1px solid var(--line);background:#fff;color:var(--ink);border-radius:6px;cursor:pointer}
.gt-btn:hover{border-color:var(--mute)}
@media (prefers-color-scheme:dark){
  .gt{--bg:#0f1824;--ink:#e6edf5;--mute:#93a1b3;--line:#27364a;--track:#233247;--fill:#6c8cff;--done:#3fbf86}
  .gt-total,.gt-sec,.gt-btn{background:#16222f}
}
@media (prefers-reduced-motion:reduce){.gt-fill{transition:none}}
`;

const keyOf = (s, j, i) => `${s.id}:${j}:${i}`;
const pct = (n, t) => (t ? Math.round((n / t) * 100) : 0);

function load() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export default function GateMETracker() {
  const [done, setDone] = useState(load);
  const [open, setOpen] = useState({});

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(done));
    } catch {
      /* storage unavailable: progress lasts for this session only */
    }
  }, [done]);

  const stats = useMemo(() => {
    const sub = {};
    const per = SECTIONS.map((s) => {
      let n = 0;
      let total = 0;
      s.subjects.forEach((subj, j) => {
        const c = subj.items.filter((_, i) => done[keyOf(s, j, i)]).length;
        sub[`${s.id}:${j}`] = { n: c, total: subj.items.length };
        n += c;
        total += subj.items.length;
      });
      return { n, total };
    });
    const n = per.reduce((a, p) => a + p.n, 0);
    const total = per.reduce((a, p) => a + p.total, 0);
    return { per, sub, n, total };
  }, [done]);

  const toggle = (key) => setDone((d) => ({ ...d, [key]: !d[key] }));

  const setAll = (s, value) =>
    setDone((d) => {
      const next = { ...d };
      s.subjects.forEach((subj, j) => subj.items.forEach((_, i) => (next[keyOf(s, j, i)] = value)));
      return next;
    });

  const overall = pct(stats.n, stats.total);

  return (
    <div className="gt">
      <style>{css}</style>
      <div className="gt-wrap">
        <h1>GATE ME 2027 progress</h1>
        <p className="gt-sub">IIT Madras · Mechanical Engineering</p>

        <div className="gt-total">
          <div className="gt-total-row">
            <span className="gt-pct">{overall}%</span>
            <span className="gt-count">
              {stats.n} of {stats.total} topics done
            </span>
          </div>
          <div className="gt-bar" role="progressbar" aria-valuenow={overall} aria-valuemin={0} aria-valuemax={100} aria-label="Overall progress">
            <div className="gt-fill" style={{ width: `${overall}%` }} />
          </div>
        </div>

        {SECTIONS.map((s, si) => {
          const p = stats.per[si];
          const isOpen = !!open[s.id];
          return (
            <section className="gt-sec" key={s.id}>
              <button
                className="gt-head"
                aria-expanded={isOpen}
                onClick={() => setOpen((o) => ({ ...o, [s.id]: !o[s.id] }))}
              >
                <div className="gt-head-row">
                  <span>{s.title}</span>
                  <span>
                    {p.n}/{p.total} · {pct(p.n, p.total)}%
                  </span>
                </div>
                <div className="gt-bar sm">
                  <div className={"gt-fill" + (p.n === p.total ? " done" : "")} style={{ width: `${pct(p.n, p.total)}%` }} />
                </div>
              </button>
              {isOpen && (
                <div className="gt-list">
                  {s.subjects.map((subj, j) => {
                    const c = stats.sub[`${s.id}:${j}`];
                    return (
                      <div className="gt-subj" key={subj.name}>
                        <div className="gt-subj-row">
                          <span>{subj.name}</span>
                          <span>
                            {c.n}/{c.total}
                          </span>
                        </div>
                        <div className="gt-bar xs">
                          <div className={"gt-fill" + (c.n === c.total ? " done" : "")} style={{ width: `${pct(c.n, c.total)}%` }} />
                        </div>
                        {subj.items.map((name, i) => {
                          const key = keyOf(s, j, i);
                          return (
                            <label className={"gt-item" + (done[key] ? " on" : "")} key={key}>
                              <input type="checkbox" checked={!!done[key]} onChange={() => toggle(key)} />
                              <span>{name}</span>
                            </label>
                          );
                        })}
                      </div>
                    );
                  })}
                  <div className="gt-actions">
                    <button className="gt-btn" onClick={() => setAll(s, true)}>Mark all done</button>
                    <button className="gt-btn" onClick={() => setAll(s, false)}>Clear section</button>
                  </div>
                </div>
              )}
            </section>
          );
        })}

        <div className="gt-actions">
          <button
            className="gt-btn"
            onClick={() => {
              if (window.confirm("Clear all progress?")) setDone({});
            }}
          >
            Reset everything
          </button>
        </div>
      </div>
    </div>
  );
}
