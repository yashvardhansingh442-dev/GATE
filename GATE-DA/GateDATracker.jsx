import { useState, useEffect, useMemo } from "react";

const STORAGE_KEY = "gate-da-2027-progress";

const SECTIONS = [
  {
    id: "prob",
    title: "Probability and Statistics",
    items: [
      ["Counting (permutation and combinations)"],
      ["Probability axioms, sample space, events"],
      ["Independent and mutually exclusive events"],
      ["Marginal, conditional and joint probability"],
      ["Bayes theorem"],
      ["Conditional expectation and variance"],
      ["Mean, median, mode, standard deviation"],
      ["Correlation and covariance"],
      ["Random variables"],
      ["Discrete random variables and PMF", "Uniform, Bernoulli, binomial"],
      ["Continuous random variables and PDF", "Uniform, exponential, Poisson, normal, standard normal, t, chi-squared"],
      ["Cumulative distribution function"],
      ["Conditional PDF"],
      ["Central limit theorem"],
      ["Confidence interval"],
      ["z-test, t-test, chi-squared test"],
    ],
  },
  {
    id: "la",
    title: "Linear Algebra",
    items: [
      ["Vector space, subspaces"],
      ["Linear dependence and independence"],
      ["Matrices", "Projection, orthogonal, idempotent, partition matrices"],
      ["Quadratic forms"],
      ["Systems of linear equations"],
      ["Gaussian elimination"],
      ["Eigenvalues and eigenvectors"],
      ["Determinant"],
      ["Rank, nullity"],
      ["Projections"],
      ["LU decomposition"],
      ["Singular value decomposition"],
    ],
  },
  {
    id: "calc",
    title: "Calculus and Optimization",
    items: [
      ["Functions of a single variable"],
      ["Limit, continuity, differentiability"],
      ["Taylor series"],
      ["Maxima and minima"],
      ["Single-variable optimization"],
    ],
  },
  {
    id: "dsa",
    title: "Programming, Data Structures and Algorithms",
    items: [
      ["Programming in Python"],
      ["Stacks, queues, linked lists, trees, hash tables"],
      ["Linear search, binary search"],
      ["Selection, bubble, insertion sort"],
      ["Mergesort, quicksort"],
      ["Introduction to graph theory"],
      ["Graph traversals and shortest path"],
    ],
  },
  {
    id: "db",
    title: "Database Management and Warehousing",
    items: [
      ["ER-model"],
      ["Relational model", "Relational algebra, tuple calculus, SQL"],
      ["Integrity constraints"],
      ["Normal forms"],
      ["File organization"],
      ["Indexing"],
      ["Data types"],
      ["Data transformation", "Normalization, discretization, sampling, compression"],
      ["Data warehouse modelling", "Multidimensional schemas, concept hierarchies, measures"],
    ],
  },
  {
    id: "ml",
    title: "Machine Learning",
    items: [
      ["Regression and classification problems"],
      ["Simple and multiple linear regression"],
      ["Ridge regression"],
      ["Logistic regression"],
      ["k-nearest neighbour"],
      ["Naive Bayes classifier"],
      ["Linear discriminant analysis"],
      ["Support vector machine"],
      ["Decision trees"],
      ["Bias-variance trade-off"],
      ["Cross-validation", "Leave-one-out, k-fold"],
      ["Multi-layer perceptron, feed-forward network"],
      ["Clustering, k-means / k-medoid"],
      ["Hierarchical clustering", "Top-down, bottom-up, single and multiple linkage"],
      ["Dimensionality reduction, PCA"],
    ],
  },
  {
    id: "ai",
    title: "AI",
    items: [
      ["Search: informed, uninformed, adversarial"],
      ["Logic: propositional, predicate"],
      ["Conditional independence representation"],
      ["Exact inference by variable elimination"],
      ["Approximate inference by sampling"],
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
.gt-fill{height:100%;background:var(--fill);border-radius:inherit;transition:width .25s ease}
.gt-fill.done{background:var(--done)}
.gt-sec{background:#fff;border:1px solid var(--line);border-radius:6px;margin-bottom:10px}
.gt-head{all:unset;display:block;width:100%;padding:14px 16px;cursor:pointer;box-sizing:border-box}
.gt-head:focus-visible,.gt-item input:focus-visible{outline:2px solid var(--fill);outline-offset:2px}
.gt-head-row{display:flex;justify-content:space-between;gap:12px;margin-bottom:8px;font-weight:600;font-size:15px}
.gt-head-row span:last-child{color:var(--mute);font-weight:500;font-size:13px;white-space:nowrap}
.gt-list{border-top:1px solid var(--line);padding:6px 16px 10px}
.gt-item{display:flex;gap:10px;align-items:flex-start;padding:8px 0;cursor:pointer;font-size:14px}
.gt-item input{margin-top:3px;width:16px;height:16px;accent-color:var(--done);flex:none}
.gt-item.on .gt-name{color:var(--mute);text-decoration:line-through}
.gt-note{display:block;color:var(--mute);font-size:12px;margin-top:2px}
.gt-actions{display:flex;gap:8px;margin-top:18px}
.gt-btn{font:inherit;font-size:13px;padding:7px 12px;border:1px solid var(--line);background:#fff;color:var(--ink);border-radius:6px;cursor:pointer}
.gt-btn:hover{border-color:var(--mute)}
@media (prefers-color-scheme:dark){
  .gt{--bg:#0f1824;--ink:#e6edf5;--mute:#93a1b3;--line:#27364a;--track:#233247;--fill:#6c8cff;--done:#3fbf86}
  .gt-total,.gt-sec,.gt-btn{background:#16222f}
}
@media (prefers-reduced-motion:reduce){.gt-fill{transition:none}}
`;

function load() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export default function GateDATracker() {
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
    const per = SECTIONS.map((s) => {
      const n = s.items.filter((_, i) => done[`${s.id}:${i}`]).length;
      return { id: s.id, n, total: s.items.length };
    });
    const n = per.reduce((a, p) => a + p.n, 0);
    const total = per.reduce((a, p) => a + p.total, 0);
    return { per, n, total };
  }, [done]);

  const toggle = (key) => setDone((d) => ({ ...d, [key]: !d[key] }));
  const pct = (n, t) => (t ? Math.round((n / t) * 100) : 0);

  const setAll = (s, value) =>
    setDone((d) => {
      const next = { ...d };
      s.items.forEach((_, i) => (next[`${s.id}:${i}`] = value));
      return next;
    });

  return (
    <div className="gt">
      <style>{css}</style>
      <div className="gt-wrap">
        <h1>GATE DA 2027 progress</h1>
        <p className="gt-sub">IIT Madras · Data Science and Artificial Intelligence</p>

        <div className="gt-total">
          <div className="gt-total-row">
            <span className="gt-pct">{pct(stats.n, stats.total)}%</span>
            <span className="gt-count">
              {stats.n} of {stats.total} topics done
            </span>
          </div>
          <div className="gt-bar" role="progressbar" aria-valuenow={pct(stats.n, stats.total)} aria-valuemin={0} aria-valuemax={100} aria-label="Overall progress">
            <div className="gt-fill" style={{ width: `${pct(stats.n, stats.total)}%` }} />
          </div>
        </div>

        {SECTIONS.map((s, si) => {
          const p = stats.per[si];
          const isOpen = !!open[s.id];
          const complete = p.n === p.total;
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
                  <div className={"gt-fill" + (complete ? " done" : "")} style={{ width: `${pct(p.n, p.total)}%` }} />
                </div>
              </button>
              {isOpen && (
                <div className="gt-list">
                  {s.items.map(([name, note], i) => {
                    const key = `${s.id}:${i}`;
                    return (
                      <label className={"gt-item" + (done[key] ? " on" : "")} key={key}>
                        <input type="checkbox" checked={!!done[key]} onChange={() => toggle(key)} />
                        <span>
                          <span className="gt-name">{name}</span>
                          {note && <span className="gt-note">{note}</span>}
                        </span>
                      </label>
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
