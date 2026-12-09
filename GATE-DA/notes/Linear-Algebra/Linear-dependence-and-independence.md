# Linear Dependence and Independence of Vectors — Complete Study Guide

> **GATE Engineering Mathematics → Linear Algebra.**
> Core idea: *a set of vectors is independent when none of them is redundant.* Almost every test reduces to **one tool: the rank of the matrix whose columns (or rows) are the vectors.**

**Notation**

| Symbol | Meaning |
|---|---|
| v₁, …, vₖ | the given vectors |
| A = [v₁ v₂ … vₖ] | matrix with the vectors as **columns** (n × k if vectors are in ℝⁿ) |
| rank(A) | number of pivots = number of independent vectors in the set |
| det | determinant (square case only) |
| span{…} | all linear combinations |
| W(f₁,…,fₙ) | Wronskian |

---

## 📑 Table of Contents

1. [The Definitions](#1-the-definitions)
2. [Geometric Meaning](#2-geometric-meaning)
3. [Master Tests (How to Decide)](#3-master-tests-how-to-decide)
4. [Step-by-Step Procedures](#4-step-by-step-procedures)
5. [Key Theorems and Properties](#5-key-theorems-and-properties)
6. [Links with Rank, Span, Basis, Dimension](#6-links-with-rank-span-basis-dimension)
7. [Special Settings: Polynomials, Matrices, Functions](#7-special-settings-polynomials-matrices-functions)
8. [Parameter (Find k) Problems](#8-parameter-find-k-problems)
9. [Worked Examples](#9-worked-examples)
10. [Common Errors and Misconceptions](#10-common-errors-and-misconceptions)
11. [Memory Tricks](#11-memory-tricks)
12. [Practice Sets with Answers](#12-practice-sets-with-answers)
13. [One-Page Cheat Sheet](#13-one-page-cheat-sheet)
14. [Exam Strategy](#14-exam-strategy)

---

# 1. The Definitions

## 1.1 Linear combination
A vector b is a **linear combination** of v₁, …, vₖ if
**b = c₁v₁ + c₂v₂ + … + cₖvₖ** for some scalars c₁, …, cₖ.

## 1.2 Linear independence
Vectors v₁, …, vₖ are **linearly independent** if the equation

**c₁v₁ + c₂v₂ + … + cₖvₖ = 0 ⟹ c₁ = c₂ = … = cₖ = 0**

i.e., the **only** combination giving the zero vector is the **trivial** one (all coefficients zero).

## 1.3 Linear dependence
They are **linearly dependent** if there exist scalars c₁, …, cₖ, **not all zero**, with

**c₁v₁ + … + cₖvₖ = 0**.

### Equivalent forms of dependence
| Statement | Meaning |
|---|---|
| Some nontrivial combination equals 0 | definition |
| **At least one vector is a linear combination of the others** | a redundant vector exists |
| Ax = 0 has a **nonzero** solution (A = [v₁ … vₖ]) | null space ≠ {0} |
| rank(A) **< k** | fewer pivots than vectors |
| The span has dimension **< k** | vectors waste dimensions |

### Equivalent forms of independence
| Statement | Meaning |
|---|---|
| Only the trivial combination gives 0 | definition |
| **No vector** is a combination of the others | none is redundant |
| Ax = 0 has **only** x = 0 | nullity 0 |
| rank(A) **= k** | every column is a pivot column |
| Every vector in the span has a **unique** representation | basis of its span |

## 1.4 Intuition
- **Independent** = each vector adds a **new direction**.
- **Dependent** = some vector lies in the span of the others (adds nothing new).

---

# 2. Geometric Meaning

| Setting | Independent | Dependent |
|---|---|---|
| **One vector** | any **nonzero** vector | the **zero** vector |
| **Two vectors** | not parallel (not scalar multiples) | parallel (same line through origin) |
| **Three vectors in ℝ³** | not coplanar (triple product ≠ 0) | coplanar, or two parallel |
| **Two vectors in ℝ²** | not on the same line | on the same line |
| **Three vectors in ℝ²** | **never** independent | always dependent (3 > 2) |

**Span pictures in ℝ³**

| Independent vectors | Span |
|---|---|
| 1 | a line through the origin |
| 2 | a plane through the origin |
| 3 | all of ℝ³ |

If vectors are dependent, the span is **smaller than the number of vectors suggests** (e.g., three coplanar vectors span only a plane).

---

# 3. Master Tests (How to Decide)

## 3.1 Test 1 — Rank test (always works)
Form A = [v₁ v₂ … vₖ] (vectors as columns) and row-reduce.

| Result | Conclusion |
|---|---|
| **rank(A) = k** (every column has a pivot) | **independent** |
| **rank(A) < k** (some column has no pivot) | **dependent** |

Number of independent vectors in the set = rank(A).

## 3.2 Test 2 — Determinant test (square case: k vectors in ℝᵏ)
| det[v₁ … vₖ] | Conclusion |
|---|---|
| **≠ 0** | independent (they form a basis of ℝᵏ) |
| **= 0** | dependent |

Only for **k vectors in ℝᵏ** (square matrix).

## 3.3 Test 3 — Direct definition (solve the system)
Solve **c₁v₁ + … + cₖvₖ = 0**.
- Only c = 0 ⟹ independent.
- Nonzero solution exists ⟹ dependent (the solution gives the dependency relation).

## 3.4 Test 4 — Counting (instant for large sets)
| Situation | Conclusion |
|---|---|
| **More than n vectors in ℝⁿ** (k > n) | **always dependent** |
| Set contains the **zero vector** | dependent |
| Two vectors are equal or parallel | dependent |
| One vector visibly a combination of others | dependent |

## 3.5 Test 5 — Gram determinant (any k vectors in ℝⁿ)
With A = [v₁ … vₖ]: **v₁,…,vₖ independent ⟺ det(AᵀA) ≠ 0** (because rank(AᵀA) = rank(A)).

## 3.6 Test 6 — Two vectors
v₁, v₂ independent ⟺ **neither is a scalar multiple of the other**. In ℝ², ⟺ det[[a₁,a₂],[b₁,b₂]] ≠ 0.

## 3.7 Test 7 — Three vectors in ℝ³
Independent ⟺ **scalar triple product u·(v×w) ≠ 0** (= the 3×3 determinant).

## 3.8 Test 8 — Orthogonality
**Nonzero** pairwise orthogonal vectors are **always independent**.
(Proof idea: dot the relation c₁v₁ + … + cₖvₖ = 0 with vᵢ to get cᵢ‖vᵢ‖² = 0.)
The converse is false (independent vectors need not be orthogonal).

## 3.9 Test 9 — Eigenvectors
Eigenvectors corresponding to **distinct eigenvalues** are linearly independent.

## 3.10 Test 10 — Functions: the Wronskian
For functions f₁,…,fₙ that are (n−1) times differentiable:

**W = det of the matrix with rows (f₁…fₙ), (f₁′…fₙ′), …, (f₁⁽ⁿ⁻¹⁾…fₙ⁽ⁿ⁻¹⁾)**

| Result | Conclusion |
|---|---|
| **W(x₀) ≠ 0 at some point** | **independent** |
| W ≡ 0 | **inconclusive in general** (but dependent if the functions are analytic, or solutions of the same linear homogeneous ODE) |

Counterexample to "W ≡ 0 ⟹ dependent": f = x², g = x|x| on ℝ has W ≡ 0 yet they are independent.

## 3.11 Which test to use?
| Given | Use |
|---|---|
| Few numerical vectors, k = n | determinant |
| k < n or k > n | rank (row reduction) or counting |
| Need the dependency relation | solve c₁v₁ + … = 0 (null space of A) |
| Parameter k in the entries | determinant = 0 (square) or rank condition |
| Polynomials / matrices | convert to coordinate vectors, then rank |
| Functions | Wronskian, or an obvious identity (e.g., sin² + cos² = 1) |

---

# 4. Step-by-Step Procedures

## 4.1 Procedure A — Decide independence by row reduction
1. Write the vectors as **columns** of A.
2. Row-reduce to echelon form.
3. Count pivots: if **pivots = number of vectors** ⟹ independent; else dependent.

## 4.2 Procedure B — Find the dependency relation
1. Solve **Ac = 0**.
2. Each **free variable** gives one independent relation.
3. Set a free variable = 1 (others 0) and read off c.

*Example:* v₁ = (1,2,3), v₂ = (4,5,6), v₃ = (7,8,9). Solving gives c = (1, −2, 1): **v₁ − 2v₂ + v₃ = 0** (check: 1−8+7 = 0, 2−10+8 = 0, 3−12+9 = 0).

## 4.3 Procedure C — Extract a maximal independent subset
1. Put the vectors as columns and row-reduce.
2. The **pivot columns of the original matrix** form a maximal independent set.
3. Each non-pivot column is a combination of the earlier pivot columns, with coefficients read from the reduced form.

## 4.4 Procedure D — Test whether a vector w lies in span{v₁,…,vₖ}
1. Solve [v₁ … vₖ | w].
2. Consistent ⟹ w is in the span (the set {v₁,…,vₖ, w} is dependent). Inconsistent ⟹ not in the span (if v₁,…,vₖ were independent, adding w keeps independence).

## 4.5 Procedure E — Extend an independent set to a basis
Add standard basis vectors one at a time; keep a vector only if it increases the rank.

## 4.6 Procedure F — Rows instead of columns
Row-reduce A (rows = vectors). **Nonzero rows** after reduction = number of independent vectors. The set is independent iff **no row becomes zero** (rank = number of rows).

---

# 5. Key Theorems and Properties

| # | Property | Statement |
|---|---|---|
| 1 | **Zero vector** | Any set containing 0 is dependent. |
| 2 | **Single vector** | {v} is independent ⟺ v ≠ 0. |
| 3 | **Two vectors** | Dependent ⟺ one is a scalar multiple of the other. |
| 4 | **Too many** | In ℝⁿ, more than n vectors are always dependent. |
| 5 | **Subset** | Any subset of an independent set is independent. |
| 6 | **Superset** | Any superset of a dependent set is dependent. |
| 7 | **Adding a vector** | If {v₁,…,vₖ} is independent and w ∉ span{v₁,…,vₖ}, then {v₁,…,vₖ,w} is independent. |
| 8 | **Redundant vector** | If {v₁,…,vₖ} is dependent, some vᵢ ∈ span of the others; removing it does not change the span. |
| 9 | **Maximum size** | The maximum number of independent vectors in an n-dimensional space is n. |
| 10 | **Basis condition** | n independent vectors in an n-dimensional space form a basis. |
| 11 | **Orthogonality** | Nonzero pairwise-orthogonal vectors are independent. |
| 12 | **Eigenvectors** | Eigenvectors for distinct eigenvalues are independent. |
| 13 | **Invertible matrix** | A invertible ⟺ columns independent ⟺ rows independent ⟺ det ≠ 0. |
| 14 | **Triangular matrix** | Square triangular matrix has independent columns ⟺ all diagonal entries ≠ 0. |
| 15 | **Linear map (injective)** | If T is one-to-one and v₁,…,vₖ are independent, then T(v₁),…,T(vₖ) are independent. |
| 16 | **Linear map (general)** | If T(v₁),…,T(vₖ) are independent, then v₁,…,vₖ are independent. |
| 17 | **Scaling** | Multiplying a vector by a nonzero scalar, or adding a multiple of one vector to another, does **not** change independence. |
| 18 | **Rows and columns** | Number of independent rows = number of independent columns = rank. |
| 19 | **Uniqueness** | v₁,…,vₖ independent ⟺ every vector in the span has a **unique** set of coefficients. |
| 20 | **Row operations** | Row operations preserve dependencies among **columns** (they change the column vectors but keep the same relations between them). |

### Standard derived results
| If v₁, v₂, v₃ are independent, then | Result |
|---|---|
| v₁ + v₂, v₂ + v₃, v₃ + v₁ | **independent** (det = 2 ≠ 0) |
| v₁ − v₂, v₂ − v₃, v₃ − v₁ | **dependent** (they sum to 0; det = 0) |
| v₁, v₁ + v₂, v₁ + v₂ + v₃ | **independent** (triangular, det = 1) |
| v₁ + v₂, v₂ + v₃ | **independent** |
| 2v₁, 3v₂, −v₃ | **independent** |

---

# 6. Links with Rank, Span, Basis, Dimension

| Concept | Link to independence |
|---|---|
| **Rank** | rank(A) = number of independent columns = number of independent rows |
| **Nullity** | nullity(A) = k − rank = number of **independent dependency relations** among the k columns |
| **Span** | dim span{v₁,…,vₖ} = rank = size of a maximal independent subset |
| **Basis** | independent **and** spanning |
| **Dimension** | max size of an independent set = size of a minimum spanning set |
| **Ax = 0** | only trivial solution ⟺ columns independent |
| **Ax = b** | if columns are independent and a solution exists, it is **unique** |
| **Unique solution (square)** | det A ≠ 0 ⟺ independent columns |
| **Column space** | pivot columns of the original A form a basis |
| **Null space** | each free variable ↔ one dependency relation |

### Rank–nullity in "dependency" language
For A = [v₁ … vₖ] (n × k):
**rank + nullity = k**, i.e.
**(number of independent vectors) + (number of independent dependencies) = k.**

### Comparison table
| Property of columns (A is m × n) | Condition |
|---|---|
| Columns independent | rank = n (full column rank), nullity 0 |
| Columns span ℝᵐ | rank = m (full row rank) |
| Columns form a basis of ℝᵐ | square, rank m = n, det ≠ 0 |
| Rows independent | rank = m |
| Rows of a **tall** matrix (m > n) | **dependent** (m vectors in ℝⁿ, m > n) |
| Columns of a **wide** matrix (n > m) | **dependent** (n vectors in ℝᵐ, n > m) |

---

# 7. Special Settings: Polynomials, Matrices, Functions

## 7.1 Polynomials
Write each polynomial as its **coefficient vector** with respect to {1, x, x², …}, then compute the rank.

*Example:* 1 + x, x + x², 1 + x² in P₂ → vectors (1,1,0), (0,1,1), (1,0,1); det = 2 ≠ 0 ⟹ **independent**.

| Fact | Statement |
|---|---|
| Distinct degrees | Nonzero polynomials of **different degrees** are independent |
| dim Pₙ | n + 1, so more than n + 1 polynomials of degree ≤ n are dependent |
| Standard basis | 1, x, …, xⁿ is independent |

## 7.2 Matrices
Flatten each m × n matrix into a vector in ℝᵐⁿ, then compute the rank.

*Example:* in M₂ₓ₂: I = [[1,0],[0,1]], P = [[0,1],[1,0]], J = [[1,1],[1,1]]. J = I + P ⟹ **dependent**.

| Fact | Statement |
|---|---|
| dim Mₘₓₙ | mn, so more than mn matrices are dependent |
| Symmetric 3×3 | dimension 6; more than 6 symmetric 3×3 matrices are dependent |

## 7.3 Functions
| Set | Independent? | Reason |
|---|---|---|
| sin x, cos x | ✔ | W = −1 ≠ 0 |
| eˣ, e²ˣ | ✔ | W = e³ˣ ≠ 0 |
| 1, x, x² | ✔ | W = 2 ≠ 0 |
| eˣ, xeˣ | ✔ | W = e²ˣ ≠ 0 |
| sin²x, cos²x, 1 | ✘ | sin²x + cos²x − 1 = 0 |
| 1, cos 2x, cos²x | ✘ | cos 2x = 2cos²x − 1 |
| x, 2x | ✘ | scalar multiples |
| sinh x, eˣ, e⁻ˣ | ✘ | sinh x = (eˣ − e⁻ˣ)/2 |

**Rule:** if there is an identity linking the functions with constant coefficients, they are dependent.

## 7.4 Sequences / vectors with symbolic entries
Treat the entries as numbers; use the same rank/determinant tests.

---

# 8. Parameter (Find k) Problems

## 8.1 Pattern
"For what value(s) of k are the vectors dependent?"
- **Square case (k vectors in ℝᵏ):** set **det = 0** and solve for the parameter.
- **Non-square case:** require **rank < number of vectors**: all maximal minors = 0.

## 8.2 Examples

| Vectors | det | Dependent when |
|---|---|---|
| (1,0,1), (0,1,1), (1,1,k) | k − 2 | **k = 2** |
| (1,1,1), (1,2,3), (1,3,k) | k − 5 | **k = 5** |
| (1,2,3), (2,k,6), (1,1,1) | 8 − 2k | **k = 4** |
| (1,k), (k,4) in ℝ² | 4 − k² | **k = ±2** |
| (1,2,k), (2,4,8), (0,1,1) | 2k − 8 | **k = 4** (see worked example 11) |

## 8.3 Using rank for k vectors in ℝⁿ with k ≠ n
Row-reduce with the parameter; check for which value a row becomes zero.

---

# 9. Worked Examples

**Example 1 — Two vectors.** (1,2) and (2,4): (2,4) = 2(1,2) ⟹ **dependent**. (1,2) and (2,3): det = 3 − 4 = −1 ≠ 0 ⟹ **independent**.

**Example 2 — Three vectors in ℝ³ (dependent).** v₁ = (1,2,3), v₂ = (4,5,6), v₃ = (7,8,9).
det = 1(45−48) − 4(18−24) + 7(12−15) = −3 + 24 − 21 = 0 ⟹ **dependent**; rank 2.
Dependency: v₁ − 2v₂ + v₃ = 0.

**Example 3 — Three vectors in ℝ³ (independent).** (1,1,0), (1,0,1), (0,1,1).
Rows form the matrix [[1,1,0],[1,0,1],[0,1,1]]: det = 1(0−1) − 1(1−0) + 0 = −2 ≠ 0 ⟹ **independent** (a basis of ℝ³).

**Example 4 — More vectors than dimension.** (1,0,0), (0,1,0), (0,0,1), (1,1,1) in ℝ³: four vectors in ℝ³ ⟹ **dependent**; relation: (1,1,1) − e₁ − e₂ − e₃ = 0.

**Example 5 — A set with the zero vector.** {(0,0,0), (1,2,3)} ⟹ **dependent** (1·0 + 0·(1,2,3) = 0, coefficient 1 ≠ 0).

**Example 6 — Maximal independent subset.** (1,0,1,2), (0,1,1,1), (1,1,2,3), (2,1,3,5).
(1,1,2,3) = v₁ + v₂ and (2,1,3,5) = 2v₁ + v₂ ⟹ rank = 2; **{v₁, v₂}** is a maximal independent subset.

**Example 7 — Row-reduction method.** Columns v₁ = (1,2,1), v₂ = (2,4,3), v₃ = (3,6,4) :
A = [[1,2,3],[2,4,6],[1,3,4]].
R₂ − 2R₁ → (0,0,0); R₃ − R₁ → (0,1,1). Pivots in columns 1 and 2; column 3 has none ⟹ rank 2 < 3 ⟹ **dependent**.
Relation from the reduced rows: x₂ + x₃ = 0 and x₁ + 2x₂ + 3x₃ = 0 ⟹ x₃ = 1: x₂ = −1, x₁ = −1 ⟹ **−v₁ − v₂ + v₃ = 0** (check: −(1,2,1) − (2,4,3) + (3,6,4) = (0,0,0) ✓).

**Example 8 — Polynomials.** Are 1 + x, x + x², 1 + x² independent in P₂? Coordinates (1,1,0), (0,1,1), (1,0,1); det = 1(1−0) − 1(0−1) + 0 = 2 ≠ 0 ⟹ **independent**.

**Example 9 — Matrices.** I, P = [[0,1],[1,0]], J = [[1,1],[1,1]]: J = I + P ⟹ **dependent**.

**Example 10 — Functions.** {sin x, cos x}: W = sin x·(−sin x) − cos x·cos x = −1 ≠ 0 ⟹ **independent**. {1, cos 2x, cos²x}: cos 2x = 2cos²x − 1 ⟹ **dependent**.

**Example 11 — Parameter.** For what k are (1,2,k), (2,4,8), (0,1,1) dependent?
det of rows (1,2,k), (2,4,8), (0,1,1) = 1(4·1 − 8·1) − 2(2·1 − 8·0) + k(2·1 − 4·0) = −4 − 4 + 2k = 2k − 8 ⟹ dependent when **k = 4**.
(Check at k = 4: (1,2,4) = ½(2,4,8) ✓.)

**Example 12 — Is a given vector in the span?** Is (2,3,5) in span{(1,0,1), (0,1,1)}? Solve a(1,0,1) + b(0,1,1) = (2,3,5): a = 2, b = 3, a + b = 5 ✓ ⟹ **yes** (so {(1,0,1),(0,1,1),(2,3,5)} is dependent). For (2,3,6): a + b = 5 ≠ 6 ⟹ not in the span.

**Example 13 — Derived sets.** If u, v, w are independent, show u + v, v + w, w + u are independent.
Suppose a(u+v) + b(v+w) + c(w+u) = 0 ⟹ (a+c)u + (a+b)v + (b+c)w = 0 ⟹ a + c = a + b = b + c = 0 ⟹ a = b = c = 0 ⟹ independent ∎.
And u − v, v − w, w − u: their sum is 0 ⟹ **dependent**.

**Example 14 — Eigenvectors.** A = [[2,0],[0,3]]: eigenvectors (1,0) and (0,1) for λ = 2, 3 are independent (distinct eigenvalues) ✓.

**Example 15 — Gram determinant.** v₁ = (1,2,3), v₂ = (0,1,1). AᵀA = [[14, 5],[5, 2]], det = 28 − 25 = 3 ≠ 0 ⟹ **independent**.

---

# 10. Common Errors and Misconceptions

| # | ✗ Mistake | ✓ Correct |
|---|---|---|
| 1 | "Independent vectors must be orthogonal." | No: orthogonal (nonzero) ⟹ independent, but not conversely. (1,0) and (1,1) are independent, not orthogonal. |
| 2 | "Any 3 vectors in ℝ³ form a basis." | Only if independent (det ≠ 0). |
| 3 | "k < n vectors in ℝⁿ are always independent." | Test the rank. (1,2,3) and (2,4,6) are dependent. |
| 4 | "If no two vectors are parallel, the set is independent." | False for 3 or more vectors: (1,0), (0,1), (1,1) are pairwise non-parallel but dependent. |
| 5 | "Dependent means every vector is a multiple of the others." | Only **at least one** vector is a combination of the others. (e.g., (1,0), (2,0), (0,1): (0,1) is not a combination of the others.) |
| 6 | "Using the determinant for a non-square set." | Determinant works only for k vectors in ℝᵏ. |
| 7 | "Taking pivot columns of the reduced matrix as the independent vectors." | Take the **original** columns in the pivot positions. |
| 8 | "Row reduction changes the dependency relations among columns." | Row operations **preserve** the relations among columns (but column space changes). |
| 9 | "A set with zero vector can be independent." | Never. |
| 10 | "Wronskian = 0 ⟹ dependent." | Not in general; Wronskian ≠ 0 at a point ⟹ independent. |
| 11 | "Adding vectors to a dependent set can make it independent." | Never: any superset of a dependent set is dependent. |
| 12 | "Removing vectors from an independent set can make it dependent." | Never: any subset of an independent set is independent. |
| 13 | "rank = number of nonzero columns." | Rank counts **independent** columns, not nonzero ones. |
| 14 | "Rows independent ⟹ columns independent." | Only for square matrices; in general rank ≤ min(m, n). |
| 15 | "Eigenvectors for the same eigenvalue are independent." | Two eigenvectors can be parallel; independence is guaranteed only for **distinct** eigenvalues. |
| 16 | "More vectors than dimension can be independent." | Never. |
| 17 | "If v₁, v₂ are independent and v₂, v₃ are independent, then v₁, v₂, v₃ are independent." | False (e.g., v₃ = v₁ + v₂). |

---

# 11. Memory Tricks

| Trick | Meaning |
|---|---|
| **"Independent = Rank equals Number"** | rank = number of vectors |
| **"More vectors than space ⟹ dependent"** | k > n in ℝⁿ |
| **"Zero vector ⟹ dependent"** | instant |
| **"det ≠ 0 ⟺ independent (square)"** | k vectors in ℝᵏ |
| **"Orthogonal ⟹ independent (one-way street)"** | converse fails |
| **"Free variable = a relation"** | nullity = number of independent dependencies |
| **"Pivot columns of the ORIGINAL"** | maximal independent set |
| **"Identity among functions ⟹ dependent"** | sin² + cos² = 1, etc. |
| **"Subset keeps independence; superset keeps dependence"** | monotonicity |
| **"Rank + nullity = k"** | independent vectors + independent relations = total vectors |
| **"Triangular with nonzero diagonal ⟹ independent"** | quick check |
| **"Distinct eigenvalues ⟹ independent eigenvectors"** | spectral link |

---

# 12. Practice Sets with Answers

## Set A — MCQ

**A1.** The set {(1,2), (3,6)} is
(a) independent  (b) dependent  (c) a basis of ℝ²  (d) orthogonal
**Ans: (b)** (3,6) = 3(1,2).

**A2.** The maximum number of linearly independent vectors in ℝ⁵ is
(a) 4  (b) 5  (c) 6  (d) infinite
**Ans: (b)**

**A3.** (1,1,1), (1,2,3), (1,3,k) are linearly dependent iff k =
(a) 3  (b) 4  (c) 5  (d) 6
**Ans: (c)** det = k − 5.

**A4.** Which set is linearly independent?
(a) {(1,0,0), (0,1,0), (1,1,0)}  (b) {(1,0,0), (1,1,0), (1,1,1)}  (c) {(0,0,0), (1,1,1)}  (d) {(1,2), (2,4), (3,1)}
**Ans: (b)** triangular with nonzero diagonal. (a) third = sum of first two; (c) has 0; (d) three vectors in ℝ².

**A5.** If u, v, w are linearly independent, then u + v, v + w, w + u are
(a) dependent  (b) independent  (c) orthogonal  (d) cannot be decided
**Ans: (b)** det = 2 ≠ 0.

**A6.** If u, v, w are linearly independent, then u − v, v − w, w − u are
(a) independent  (b) dependent  (c) a basis  (d) orthogonal
**Ans: (b)** their sum is 0.

**A7.** A is a 4 × 3 matrix with rank 3. Then
(a) columns dependent, rows independent  (b) columns independent, rows dependent  (c) both independent  (d) both dependent
**Ans: (b)** 3 columns independent; 4 rows in ℝ³ are dependent.

**A8.** The functions sin x and cos x are
(a) dependent  (b) independent  (c) equal  (d) not defined
**Ans: (b)** Wronskian = −1.

**A9.** The functions sin²x, cos²x, 1 are
(a) independent  (b) dependent  (c) orthogonal  (d) a basis
**Ans: (b)** sin²x + cos²x − 1 = 0.

**A10.** In P₁ (polynomials of degree ≤ 1), the set {1 + x, 1 − x, x} is
(a) independent  (b) dependent  (c) a basis  (d) spans ℝ³
**Ans: (b)** three vectors in a 2-dimensional space.

**A11.** The vectors (1,k), (k,4) in ℝ² are dependent iff k =
(a) 2 only  (b) −2 only  (c) ±2  (d) 0
**Ans: (c)** det = 4 − k².

**A12.** Eigenvectors of a matrix corresponding to distinct eigenvalues are
(a) always dependent  (b) always independent  (c) always orthogonal  (d) always equal
**Ans: (b)**

**A13.** Which statement is TRUE?
(a) every set containing the zero vector is independent  (b) every subset of a dependent set is dependent  (c) every superset of a dependent set is dependent  (d) any two vectors are independent
**Ans: (c)**

**A14.** The number of linearly independent vectors in {(1,0,2), (2,0,4), (0,1,0), (0,3,0), (1,1,2)} is
(a) 1  (b) 2  (c) 3  (d) 5
**Ans: (b)** (2,0,4) = 2(1,0,2); (0,3,0) = 3(0,1,0); (1,1,2) = (1,0,2) + (0,1,0).

**A15.** The columns of A = [[1,2],[3,4],[5,6]] are
(a) dependent  (b) independent  (c) equal  (d) orthogonal
**Ans: (b)** rank 2 = number of columns.

**A16.** In M₂ₓ₂, the maximum number of independent matrices is
(a) 2  (b) 3  (c) 4  (d) 5
**Ans: (c)** dim = 4.

**A17.** A square matrix has dependent columns iff
(a) det = 0  (b) det = 1  (c) trace = 0  (d) A is symmetric
**Ans: (a)**

**A18.** The vectors (1,2,3) and (0,1,1) have Gram matrix AᵀA with determinant
(a) 0  (b) 3  (c) 5  (d) 14
**Ans: (b)** [[14,5],[5,2]] ⟹ 28 − 25 = 3 (nonzero ⟹ independent).

**A19.** Nonzero pairwise-orthogonal vectors are
(a) always dependent  (b) always independent  (c) always equal  (d) unit vectors
**Ans: (b)**

**A20.** A homogeneous system Ax = 0 with A of size 3 × 4 has
(a) only the trivial solution  (b) a nontrivial solution always  (c) no solution  (d) cannot say
**Ans: (b)** 4 columns in ℝ³ are dependent.

---

## Set B — NAT

**B1.** The value of k for which (1,2,3), (2,k,6), (1,1,1) are linearly dependent: ______.
**Ans: 4** (det = 8 − 2k).

**B2.** The rank of the set {(1,0,1,2), (0,1,1,1), (1,1,2,3), (2,1,3,5)} is ______.
**Ans: 2**

**B3.** The maximum number of linearly independent vectors among (1,2,3), (2,4,6), (1,0,1), (0,2,2) is ______.
**Ans: 2** ((2,4,6) = 2(1,2,3) and (0,2,2) = (1,2,3) − (1,0,1)).

**B4.** For (1,2,k), (2,4,8), (0,1,1) to be dependent, k = ______.
**Ans: 4** (det = 2k − 8).

**B5.** A is 5 × 7 with rank 4. The number of independent **dependency relations** among its 7 columns is ______.
**Ans: 3** (nullity = 7 − 4).

**B6.** The number of independent vectors among the columns of [[1,2,3],[2,4,6],[3,6,9]] is ______.
**Ans: 1**

**B7.** If v₁, v₂, v₃ are independent, the number of independent vectors in {v₁ − v₂, v₂ − v₃, v₃ − v₁} is ______.
**Ans: 2** (rank 2: the three sum to 0; any two are independent).

**B8.** The determinant of the matrix with rows (1,1,0), (1,0,1), (0,1,1) is ______.
**Ans: −2** (nonzero ⟹ independent).

**B9.** The Wronskian of eˣ and e²ˣ at x = 0 is ______.
**Ans: 1** (W = e³ˣ).

**B10.** The largest number of independent matrices among 6 matrices in the space of 2×2 symmetric matrices (dim 3) is ______.
**Ans: 3**

---

## Set C — True / False

| # | Statement | Answer | Reason |
|---|---|---|---|
| C1 | Any set containing the zero vector is dependent. | **True** | 1·0 = 0 is a nontrivial relation. |
| C2 | Any 4 vectors in ℝ³ are dependent. | **True** | 4 > 3 |
| C3 | Two non-parallel vectors in ℝ³ are independent. | **True** | |
| C4 | Three pairwise non-parallel vectors in ℝ² are independent. | **False** | 3 > 2 |
| C5 | Orthogonal nonzero vectors are independent. | **True** | |
| C6 | Independent vectors are orthogonal. | **False** | (1,0), (1,1) |
| C7 | A subset of an independent set is independent. | **True** | |
| C8 | A superset of an independent set is independent. | **False** | e.g., add a redundant vector |
| C9 | If det A = 0, the columns of A are dependent. | **True** | |
| C10 | If the Wronskian is identically 0, the functions are dependent. | **False** (in general) | counterexample x², x|x| |
| C11 | Row operations preserve the dependency relations among columns. | **True** | Ax = 0 and (EA)x = 0 have the same solutions |
| C12 | If v₁,v₂ independent and v₂,v₃ independent, then v₁,v₂,v₃ independent. | **False** | v₃ = v₁ + v₂ |

---

## Set D — Short reasoning

**D1.** Show that {sin x, cos x} is linearly independent without using the Wronskian.
*Solution:* Suppose a sin x + b cos x = 0 for all x. Put x = 0: b = 0. Put x = π/2: a = 0. Only the trivial solution ⟹ independent. ∎

**D2.** Prove that nonzero orthogonal vectors v₁,…,vₖ are independent.
*Solution:* If c₁v₁ + … + cₖvₖ = 0, take the dot product with vᵢ: cᵢ(vᵢ·vᵢ) = 0. Since vᵢ ≠ 0, vᵢ·vᵢ > 0 ⟹ cᵢ = 0 for every i. ∎

**D3.** If v₁, v₂, v₃ are independent, show that v₁ + v₂, v₂ + v₃, v₁ + v₃ are independent.
*Solution:* See Worked Example 13 (the coefficient matrix has determinant 2 ≠ 0). ∎

**D4.** Why are any 5 vectors in ℝ⁴ dependent?
*Solution:* The 4 × 5 matrix A has rank ≤ 4 < 5, so Ac = 0 has a nonzero solution c. ∎

---

## ✅ Quick Answer Key

| Set A | | | | | | Set B | |
|---|---|---|---|---|---|---|---|
| A1 | b | A8 | b | A15 | b | B1 | 4 |
| A2 | b | A9 | b | A16 | c | B2 | 2 |
| A3 | c | A10 | b | A17 | a | B3 | 2 |
| A4 | b | A11 | c | A18 | b | B4 | 4 |
| A5 | b | A12 | b | A19 | b | B5 | 3 |
| A6 | b | A13 | c | A20 | b | B6 | 1 |
| A7 | b | A14 | b | | | B7 | 2 |
| | | | | | | B8 | −2 |
| | | | | | | B9 | 1 |
| | | | | | | B10 | 3 |

---

# 13. One-Page Cheat Sheet

**Definition:** c₁v₁ + … + cₖvₖ = 0 ⟹ all cᵢ = 0 (independent). Nontrivial solution ⟹ dependent.

**Master test:** A = [v₁ … vₖ]; **independent ⟺ rank(A) = k ⟺ Ax = 0 only trivial.**

**Square case:** k vectors in ℝᵏ: **det ≠ 0 ⟺ independent ⟺ basis.**

**Instant results**
- k > n vectors in ℝⁿ ⟹ **dependent**
- contains **0** ⟹ dependent; repeated/parallel vectors ⟹ dependent
- two vectors: independent ⟺ not scalar multiples
- three in ℝ³: independent ⟺ triple product ≠ 0
- nonzero orthogonal ⟹ independent; distinct-eigenvalue eigenvectors ⟹ independent
- subset of independent ⟹ independent; superset of dependent ⟹ dependent

**Relations and extraction**
- Dependencies = solutions of Ac = 0; **number of independent relations = nullity = k − rank.**
- Maximal independent subset = **pivot columns of the original** A.
- w ∈ span{vᵢ} ⟺ [v₁ … vₖ | w] consistent.

**Functions:** Wronskian ≠ 0 somewhere ⟹ independent; an identity among them ⟹ dependent.

**Polynomials / matrices:** convert to coordinate vectors, compute the rank; dim Pₙ = n + 1, dim Mₘₓₙ = mn.

**Derived sets (u, v, w independent):** u+v, v+w, w+u **independent**; u−v, v−w, w−u **dependent**.

**Parameter problems:** det = 0 (square) or rank < k.

---

# 14. Exam Strategy

1. **Count first:** more vectors than the dimension ⟹ dependent; no computation needed.
2. **Zero vector or obvious multiple?** Spot it before computing.
3. **Square set:** compute the determinant (expand along a row/column with zeros; use row operations to simplify first).
4. **Non-square set:** row-reduce; count pivots.
5. **Parameter questions:** set the determinant to 0; verify the answer by substituting back.
6. **"How many independent vectors?" = rank.** Row-reduce and count nonzero rows.
7. **Functions:** try an identity first (sin² + cos² = 1, double-angle formulas, sinh/cosh); otherwise Wronskian.
8. **For "if u, v, w independent then…" questions:** write the combination, group by u, v, w, and force each coefficient to 0; or look at the determinant of the coefficient matrix.
9. **Sanity check:** the number of independent vectors can never exceed min(number of vectors, dimension).
10. **Time:** most of these are 1-minute questions; do not expand large determinants if a row/column relation is visible.

---

*Good luck with your preparation! 🎯*
