# Linear Algebra: Vectors and Vector Spaces — Complete Study Guide

> **Where it fits (GATE and university courses):** Engineering Mathematics → Linear Algebra. Vector-space questions in GATE are usually *conceptual or short numerical*: independence, rank, nullity, dimension of subspaces, basis, orthogonality, projection. Almost every question reduces to **one tool: row reduction to find the rank**.

**Notation used in this guide**

| Symbol | Meaning |
|---|---|
| **ℝⁿ** | space of all n-component real vectors |
| **u·v** or **⟨u, v⟩** | dot (inner) product |
| **‖v‖** | norm (length) = √(v·v) |
| **u ⊥ v** | u and v are orthogonal (u·v = 0) |
| **span{…}** | set of all linear combinations |
| **dim V** | dimension of V |
| **C(A), R(A), N(A)** | column space, row space, null space of A |
| **rank(A), nullity(A)** | dim C(A) = dim R(A); dim N(A) |
| **Aᵀ** | transpose of A |

---

## 📑 Table of Contents

1. [Fundamentals](#1-fundamentals)
2. [Vector Operations](#2-vector-operations)
3. [Linear Combination and Span](#3-linear-combination-and-span)
4. [Linear Independence and Dependence](#4-linear-independence-and-dependence)
5. [Vector Spaces](#5-vector-spaces)
6. [Subspaces](#6-subspaces)
7. [Basis and Dimension](#7-basis-and-dimension)
8. [The Four Fundamental Subspaces and Rank–Nullity](#8-the-four-fundamental-subspaces-and-ranknullity)
9. [Solving Ax = b: Structure of Solutions](#9-solving-ax--b-structure-of-solutions)
10. [Inner Product Spaces, Orthogonality, Projection](#10-inner-product-spaces-orthogonality-projection)
11. [Gram–Schmidt Process](#11-gramschmidt-process)
12. [Linear Transformations (Brief)](#12-linear-transformations-brief)
13. [Eigenvectors and Vector Spaces (Link)](#13-eigenvectors-and-vector-spaces-link)
14. [Common Errors and Misconceptions](#14-common-errors-and-misconceptions)
15. [Memory Tricks](#15-memory-tricks)
16. [Solved Examples (Step-by-Step)](#16-solved-examples-step-by-step)
17. [Practice Sets (with explanations)](#17-practice-sets-with-explanations)
18. [One-Page Cheat Sheet](#18-one-page-cheat-sheet)
19. [Exam Strategy](#19-exam-strategy)

---

# 1. Fundamentals

## 1.1 Scalars and vectors

| Term | Meaning | Example |
|---|---|---|
| **Scalar** | A single number (magnitude only) | 5, −2, π |
| **Vector** | An ordered list of numbers (magnitude **and** direction) | v = (2, −1, 3) |
| **Component** | One entry of a vector | 2 is the first component of v |
| **ℝⁿ** | All vectors with n real components | (x, y) ∈ ℝ², (x, y, z) ∈ ℝ³ |

## 1.2 Two views of a vector

| View | Meaning |
|---|---|
| **Geometric** | An arrow from the origin to the point; has length and direction |
| **Algebraic** | A column (or row) of numbers; operations are done component by component |

Column vector: **v = [2, −1, 3]ᵀ**. Row vector: **vᵀ = [2 −1 3]**. In this guide, vectors are columns unless stated.

## 1.3 Special vectors

| Vector | Definition | Example |
|---|---|---|
| **Zero vector 0** | All components 0 | (0, 0, 0) |
| **Unit vector** | Length 1 | (1/3, 2/3, 2/3) |
| **Standard basis vectors** | e₁ = (1,0,0), e₂ = (0,1,0), e₃ = (0,0,1) | |
| **Unit vector in direction of v** | v̂ = v / ‖v‖ | (1,2,2)/3 |
| **Negative of v** | −v (components negated) | −(2,−1,3) = (−2,1,−3) |

## 1.4 Equality and parallel vectors

- **Equal:** u = v iff all corresponding components are equal.
- **Parallel:** u ∥ v iff u = c·v for some scalar c ≠ 0 (same line).

---

# 2. Vector Operations

## 2.1 Addition and scalar multiplication

| Operation | Rule | Example |
|---|---|---|
| **Addition** | add components | (1,2,3) + (4,5,6) = (5,7,9) |
| **Subtraction** | subtract components | (4,5,6) − (1,2,3) = (3,3,3) |
| **Scalar multiplication** | multiply every component | 3·(1,2,3) = (3,6,9) |

**Geometric meaning:** u + v is the diagonal of the parallelogram on u and v (parallelogram law); c·v stretches (|c| > 1), shrinks (|c| < 1) or flips (c < 0) v.

**Algebraic properties** (these become the vector-space axioms in §5): commutative, associative, zero vector, additive inverse, distributive laws, 1·v = v.

## 2.2 Dot product (inner product)

For u = (u₁, …, uₙ), v = (v₁, …, vₙ):

**u·v = u₁v₁ + u₂v₂ + … + uₙvₙ**

| Property | Statement |
|---|---|
| Symmetric | u·v = v·u |
| Linear | (au + bw)·v = a(u·v) + b(w·v) |
| Positive | v·v ≥ 0, and v·v = 0 iff v = 0 |
| Geometric form | u·v = ‖u‖‖v‖cos θ |
| Orthogonal | u·v = 0 ⟺ u ⊥ v (for nonzero vectors, θ = 90°) |

## 2.3 Norm, distance, angle

| Quantity | Formula | Example (u = (1,2,2), v = (4,6,2)) |
|---|---|---|
| **Norm (length)** | ‖v‖ = √(v·v) = √(v₁²+…+vₙ²) | ‖u‖ = √(1+4+4) = 3 |
| **Distance** | d(u,v) = ‖u − v‖ | ‖(−3,−4,0)‖ = 5 |
| **Angle** | cos θ = (u·v)/(‖u‖‖v‖) | u·v = 4+12+4 = 20; ‖v‖ = √56 |
| **Unit vector** | v/‖v‖ | |

## 2.4 Key inequalities and identities

| Result | Statement | Notes |
|---|---|---|
| **Cauchy–Schwarz** | \|u·v\| ≤ ‖u‖‖v‖ | equality iff u, v are linearly dependent |
| **Triangle inequality** | ‖u+v‖ ≤ ‖u‖ + ‖v‖ | equality iff same direction |
| **Pythagoras** | u ⊥ v ⟹ ‖u+v‖² = ‖u‖² + ‖v‖² | converse also true |
| **Parallelogram law** | ‖u+v‖² + ‖u−v‖² = 2‖u‖² + 2‖v‖² | holds in any inner product space |
| **Polarisation** | u·v = ¼(‖u+v‖² − ‖u−v‖²) | |
| **Norm of scalar multiple** | ‖cv‖ = \|c\|·‖v‖ | |

## 2.5 Cross product (ℝ³ only)

For u = (u₁,u₂,u₃), v = (v₁,v₂,v₃):

**u × v = (u₂v₃ − u₃v₂, u₃v₁ − u₁v₃, u₁v₂ − u₂v₁)**

| Property | Statement |
|---|---|
| Direction | u × v ⊥ u and u × v ⊥ v (right-hand rule) |
| Magnitude | ‖u × v‖ = ‖u‖‖v‖ sin θ = **area of the parallelogram** on u, v |
| Anti-symmetric | u × v = −(v × u) |
| Parallel | u × v = 0 ⟺ u ∥ v |
| Not associative | u × (v × w) ≠ (u × v) × w in general |
| Triple product identity | u × (v × w) = v(u·w) − w(u·v) |

## 2.6 Scalar triple product

**[u v w] = u · (v × w) = det of the 3×3 matrix with rows u, v, w**

| Meaning | Statement |
|---|---|
| Volume | \|[u v w]\| = volume of the parallelepiped on u, v, w |
| Coplanar test | [u v w] = 0 ⟺ u, v, w coplanar ⟺ linearly dependent |
| Cyclic | [u v w] = [v w u] = [w u v]; swapping two vectors flips the sign |

---

# 3. Linear Combination and Span

## 3.1 Linear combination

A vector **b** is a **linear combination** of v₁, …, vₖ if

**b = c₁v₁ + c₂v₂ + … + cₖvₖ** for some scalars c₁, …, cₖ.

**Test:** b is a linear combination of the columns of A ⟺ **Ax = b has a solution**.

## 3.2 Span

**span{v₁, …, vₖ}** = set of all linear combinations of v₁, …, vₖ.

| Fact | Statement |
|---|---|
| Span is a subspace | always contains 0 and is closed under addition and scaling |
| Smallest subspace | it is the smallest subspace containing v₁, …, vₖ |
| Geometric picture in ℝ³ | one nonzero vector → a line; two independent vectors → a plane; three independent vectors → all of ℝ³ |
| **Dimension of the span** | = number of **independent** vectors among them = rank of the matrix with these vectors as columns (or rows) |

**Spanning ℝⁿ:** vectors v₁, …, vₖ span ℝⁿ ⟺ the n×k matrix [v₁ … vₖ] has rank n (so k ≥ n).

---

# 4. Linear Independence and Dependence

## 4.1 Definition

v₁, …, vₖ are **linearly independent** if

**c₁v₁ + … + cₖvₖ = 0 ⟹ c₁ = … = cₖ = 0** (only the trivial combination gives 0).

Otherwise they are **linearly dependent** (some vector is a combination of the others).

## 4.2 Tests

| Situation | Test for independence |
|---|---|
| **General** | Form A = [v₁ … vₖ]; independent ⟺ **rank(A) = k** ⟺ Ax = 0 has only x = 0 |
| **n vectors in ℝⁿ** | independent ⟺ **det ≠ 0** |
| **Two vectors** | independent ⟺ neither is a scalar multiple of the other |
| **Three vectors in ℝ³** | independent ⟺ scalar triple product ≠ 0 |

## 4.3 Quick rules

| Rule | Statement |
|---|---|
| **Too many vectors** | More than n vectors in ℝⁿ are **always dependent** |
| **Zero vector** | Any set containing 0 is dependent |
| **Repeated vector** | A set with two equal (or parallel) vectors is dependent |
| **Subset** | A subset of an independent set is independent; a superset of a dependent set is dependent |
| **Orthogonal nonzero vectors** | Pairwise orthogonal nonzero vectors are **always independent** |
| **Eigenvectors** | Eigenvectors for distinct eigenvalues are independent |
| **Triangular matrix** | Columns are independent iff all diagonal entries are nonzero (for a square triangular matrix) |
| **Fewer than n vectors** | May be independent or dependent; test rank |

## 4.4 Worked insight

(1,2,3), (4,5,6), (7,8,9): rank = 2 < 3 ⟹ dependent. Indeed (7,8,9) = 2(4,5,6) − (1,2,3).

## 4.5 Independence of functions and polynomials

Convert to coordinates relative to a known basis (e.g., {1, x, x², x³}) and then test the rank of the coordinate matrix.
For functions, the **Wronskian** W ≠ 0 at some point ⟹ independent.

---

# 5. Vector Spaces

## 5.1 Definition

A **vector space V over ℝ** is a set with two operations (vector addition and scalar multiplication) satisfying 10 conditions:

| # | Axiom |
|---|---|
| 1 | **Closure under addition:** u, v ∈ V ⟹ u + v ∈ V |
| 2 | **Commutativity:** u + v = v + u |
| 3 | **Associativity:** (u + v) + w = u + (v + w) |
| 4 | **Zero vector:** there exists 0 ∈ V with v + 0 = v |
| 5 | **Additive inverse:** for each v there is −v with v + (−v) = 0 |
| 6 | **Closure under scalar multiplication:** c ∈ ℝ, v ∈ V ⟹ cv ∈ V |
| 7 | **Distributivity:** c(u + v) = cu + cv |
| 8 | **Distributivity:** (c + d)v = cv + dv |
| 9 | **Associativity of scalars:** c(dv) = (cd)v |
| 10 | **Identity:** 1·v = v |

## 5.2 Standard examples of vector spaces

| Space | Elements | Dimension |
|---|---|---|
| **ℝⁿ** | n-tuples | n |
| **Mₘₓₙ** | m×n real matrices | mn |
| **Pₙ** | polynomials of degree ≤ n | n + 1 |
| **C[a,b]** | continuous functions on [a,b] | infinite |
| **Solutions of Ax = 0** | null space of A | n − rank(A) |
| **{0}** | zero vector only | 0 |
| **Symmetric n×n matrices** | Aᵀ = A | n(n+1)/2 |
| **Skew-symmetric n×n matrices** | Aᵀ = −A | n(n−1)/2 |
| **Diagonal n×n matrices** | | n |
| **Upper (or lower) triangular n×n** | | n(n+1)/2 |
| **n×n matrices with trace 0** | | n² − 1 |

## 5.3 Non-examples (fail an axiom)

| Set | Why not a vector space |
|---|---|
| {(x, y) : x ≥ 0} | not closed under scalar multiplication by −1 |
| {(x, y) : xy = 0} (the two axes) | not closed under addition: (1,0) + (0,1) = (1,1) ∉ set |
| Polynomials of degree **exactly** n | no zero polynomial; not closed under addition |
| Invertible n×n matrices | no zero matrix; not closed under addition |
| Solutions of Ax = b, b ≠ 0 | does not contain 0 |
| {(x, y, z): x + y + z = 1} | does not contain 0 |

---

# 6. Subspaces

## 6.1 Definition and test

A subset W of a vector space V is a **subspace** if W itself is a vector space under the same operations.

**Subspace test (three conditions):**
1. **0 ∈ W** (W is non-empty and contains the zero vector)
2. **Closed under addition:** u, v ∈ W ⟹ u + v ∈ W
3. **Closed under scalar multiplication:** c ∈ ℝ, v ∈ W ⟹ cv ∈ W

*(Conditions 2 and 3 can be merged: au + bv ∈ W for all a, b.)*

## 6.2 Examples and non-examples in ℝ³

| Set | Subspace? | Reason |
|---|---|---|
| {(x,y,z): x + y + z = 0} | ✓ | plane through origin |
| {(x,y,z): x = y} | ✓ | plane through origin |
| {(x,y,z): z = 0} | ✓ | the xy-plane |
| {(t, 2t, 3t)} | ✓ | line through origin |
| {(x,y,z): x + y + z = 1} | ✗ | no zero vector |
| {(x,y,z): x ≥ 0} | ✗ | not closed under negative scalars |
| {(x,y,z): xy = 0} | ✗ | not closed under addition |
| {(x,y,z): x² + y² + z² ≤ 1} | ✗ | not closed under scaling |
| {(x,y,z): x, y, z integers} | ✗ | not closed under real scalar multiplication |
| {0} and ℝ³ itself | ✓ | trivial subspaces |

> **Quick test:** a subset defined by **homogeneous linear equations** (all of the form a₁x₁ + … + aₙxₙ = 0) is a subspace. Any **inequality, nonzero constant, product or square** usually breaks it.

## 6.3 Operations on subspaces

| Operation | Result | Subspace? |
|---|---|---|
| **Intersection** U ∩ W | vectors in both | **Always yes** |
| **Union** U ∪ W | vectors in either | **Only if one contains the other** |
| **Sum** U + W | {u + w : u ∈ U, w ∈ W} | **Always yes** (the smallest subspace containing both) |
| **Direct sum** U ⊕ W | U + W with U ∩ W = {0} | each vector of U + W has a unique decomposition u + w |

## 6.4 Dimension formula (Grassmann)

**dim(U + W) = dim U + dim W − dim(U ∩ W)**

| Consequence | Statement |
|---|---|
| Direct sum | dim(U ⊕ W) = dim U + dim W |
| Minimum intersection | In ℝⁿ: dim(U ∩ W) ≥ dim U + dim W − n |
| Two planes in ℝ³ | two distinct planes through the origin always meet in a line (dim 1) |

---

# 7. Basis and Dimension

## 7.1 Basis

A **basis** of V is a set of vectors that is
1. **linearly independent**, and
2. **spans V**.

Every vector in V is then a **unique** linear combination of the basis vectors.

## 7.2 Dimension

**dim V = number of vectors in any basis of V** (the same for every basis).

| Space | Standard basis | Dimension |
|---|---|---|
| ℝⁿ | e₁, …, eₙ | n |
| P₃ (degree ≤ 3) | 1, x, x², x³ | 4 |
| M₂ₓ₂ | E₁₁, E₁₂, E₂₁, E₂₂ | 4 |
| {(x,y,z): x + y + z = 0} | (1,−1,0), (0,1,−1) | 2 |
| {(x,y,z): x = y} | (1,1,0), (0,0,1) | 2 |
| Symmetric 3×3 | 6 matrices | 6 |
| Skew-symmetric 3×3 | 3 matrices | 3 |

## 7.3 Key theorems

| Theorem | Statement |
|---|---|
| **Same size** | Every basis of V has the same number of vectors |
| **n independent vectors** | In an n-dim space, any n independent vectors form a basis |
| **n spanning vectors** | In an n-dim space, any n vectors that span V form a basis |
| **> n vectors** | Always dependent |
| **< n vectors** | Cannot span |
| **Extension** | Any independent set can be extended to a basis |
| **Reduction** | Any spanning set can be reduced to a basis |
| **Subspace dimension** | W ⊆ V ⟹ dim W ≤ dim V; equality ⟹ W = V |

## 7.4 Coordinates relative to a basis

If B = {b₁, …, bₙ} is a basis and v = c₁b₁ + … + cₙbₙ, then **[v]_B = (c₁, …, cₙ)** are the coordinates of v in B.

**Finding coordinates:** solve **P·c = v**, where P = [b₁ … bₙ].

*Example:* v = (5, 7), B = {(1,1), (1,−1)}: c₁ + c₂ = 5, c₁ − c₂ = 7 ⟹ c₁ = 6, c₂ = −1.

**Change of basis:** if P = [b₁ … bₙ], then v = P[v]_B, so [v]_B = P⁻¹v.

## 7.5 Finding a basis: standard procedures

| Task | Method |
|---|---|
| **Basis of a span** | Put the vectors as **rows**, row-reduce; the nonzero rows form a basis. Or put them as columns, row-reduce, and take the **original** columns at pivot positions. |
| **Basis of column space C(A)** | Pivot columns of the **original** A |
| **Basis of row space R(A)** | Nonzero rows of the echelon form of A |
| **Basis of null space N(A)** | Solve Ax = 0; write the solution with free variables; one basis vector per free variable |
| **Basis of a subspace given by equations** | Solve the equations; parametrise by free variables |
| **Extending to a basis** | Add standard basis vectors one at a time, keeping independence |

---

# 8. The Four Fundamental Subspaces and Rank–Nullity

For an **m × n** matrix A with rank r:

| Subspace | Lives in | Dimension | Meaning |
|---|---|---|---|
| **Column space C(A)** | ℝᵐ | **r** | all possible Ax (all b for which Ax = b is solvable) |
| **Row space R(A) = C(Aᵀ)** | ℝⁿ | **r** | span of the rows |
| **Null space N(A)** | ℝⁿ | **n − r** | all x with Ax = 0 |
| **Left null space N(Aᵀ)** | ℝᵐ | **m − r** | all y with Aᵀy = 0 |

## 8.1 Orthogonality relations

| Relation | Statement |
|---|---|
| N(A) ⊥ R(A) | in ℝⁿ: the null space is the orthogonal complement of the row space |
| N(Aᵀ) ⊥ C(A) | in ℝᵐ: the left null space is the orthogonal complement of the column space |
| Dimensions add up | r + (n − r) = n in ℝⁿ; r + (m − r) = m in ℝᵐ |

## 8.2 Rank–Nullity Theorem

**rank(A) + nullity(A) = n** (n = number of **columns**)

| A | m×n | rank | nullity | dim C(A) | dim R(A) | dim N(Aᵀ) |
|---|---|---|---|---|---|---|
| example 1 | 4×6 | 3 | 3 | 3 | 3 | 1 |
| example 2 | 5×3 | 2 | 1 | 2 | 2 | 3 |
| example 3 | 3×3 | 3 | 0 | 3 | 3 | 0 |

## 8.3 Rank facts

| Fact | Statement |
|---|---|
| Row rank = column rank | always |
| Bounds | rank(A) ≤ min(m, n) |
| Transpose | rank(Aᵀ) = rank(A) |
| Product | rank(AB) ≤ min(rank A, rank B) |
| Sum | rank(A + B) ≤ rank A + rank B |
| Invertible multiplication | rank(PAQ) = rank(A) if P and Q are invertible |
| AᵀA | rank(AᵀA) = rank(A) |
| Square matrix | A invertible ⟺ rank n ⟺ det ≠ 0 ⟺ nullity 0 ⟺ columns independent ⟺ rows independent |
| Rank-one matrix | A = uvᵀ has rank 1 (if u, v ≠ 0) |
| Sylvester | rank(A) + rank(B) − n ≤ rank(AB) for A (m×n), B (n×p) |

## 8.4 How to compute the rank

1. Row-reduce to echelon form (Gaussian elimination).
2. Count the **nonzero rows** (equivalently, pivots). That is the rank.

---

# 9. Solving Ax = b: Structure of Solutions

## 9.1 Homogeneous system Ax = 0

| Case | Result |
|---|---|
| rank = n (full column rank) | **only the trivial solution** x = 0 |
| rank < n | **infinitely many solutions**; solution space has dimension n − r |
| m < n (fewer equations than unknowns) | **always** a nontrivial solution (rank ≤ m < n) |
| Square A, det = 0 | nontrivial solutions exist |

## 9.2 Non-homogeneous system Ax = b

**Consistency:** Ax = b is solvable ⟺ **b ∈ C(A)** ⟺ rank(A) = rank([A | b]).

| Condition | Number of solutions |
|---|---|
| rank(A) < rank([A \| b]) | **No solution** (inconsistent) |
| rank(A) = rank([A \| b]) = n | **Unique solution** |
| rank(A) = rank([A \| b]) < n | **Infinitely many solutions** (n − r free parameters) |

## 9.3 Structure of the solution set

**General solution = particular solution + general solution of Ax = 0**

x = x_p + x_h, with x_h ∈ N(A).

- The solution set is a **translated subspace** (an affine set); it is **not** a subspace unless b = 0.
- For m = n: unique solution iff det A ≠ 0 (x = A⁻¹b).

---

# 10. Inner Product Spaces, Orthogonality, Projection

## 10.1 Inner product axioms

A real **inner product** ⟨u, v⟩ on V satisfies:

1. ⟨u, v⟩ = ⟨v, u⟩ (symmetry)
2. ⟨au + bw, v⟩ = a⟨u,v⟩ + b⟨w,v⟩ (linearity)
3. ⟨v, v⟩ ≥ 0, and ⟨v, v⟩ = 0 ⟺ v = 0 (positive definiteness)

Examples: dot product on ℝⁿ; ⟨f, g⟩ = ∫ₐᵇ f(x)g(x) dx on C[a,b]; ⟨A, B⟩ = trace(AᵀB) on matrices.

## 10.2 Orthogonal and orthonormal sets

| Term | Meaning |
|---|---|
| **Orthogonal set** | vᵢ·vⱼ = 0 for i ≠ j |
| **Orthonormal set** | orthogonal **and** every ‖vᵢ‖ = 1 |
| **Independence** | nonzero orthogonal vectors are independent |
| **Orthonormal basis (ONB)** | basis that is orthonormal |

**Coordinates in an orthogonal basis (no linear system needed):**
- Orthonormal basis {q₁, …, qₙ}: **cᵢ = v·qᵢ**
- Orthogonal basis {b₁, …, bₙ}: **cᵢ = (v·bᵢ)/(bᵢ·bᵢ)**

## 10.3 Orthogonal complement

For a subspace W ⊆ ℝⁿ: **W⊥ = {v : v·w = 0 for all w ∈ W}**.

| Fact | Statement |
|---|---|
| W⊥ is a subspace | always |
| Dimension | **dim W + dim W⊥ = n** |
| Double complement | (W⊥)⊥ = W |
| Intersection | W ∩ W⊥ = {0} |
| Decomposition | ℝⁿ = W ⊕ W⊥ (every v = w + w⊥ uniquely) |
| Fundamental subspaces | R(A)⊥ = N(A); C(A)⊥ = N(Aᵀ) |

## 10.4 Projections

| Projection of u onto | Formula |
|---|---|
| **a vector v** | **proj_v(u) = (u·v / v·v) v** |
| **scalar component** | comp_v(u) = u·v / ‖v‖ |
| **a subspace W with orthogonal basis {w₁,…,wₖ}** | **proj_W(u) = Σ (u·wᵢ / wᵢ·wᵢ) wᵢ** |
| **column space of A (independent columns)** | **P = A(AᵀA)⁻¹Aᵀ**, so proj = Pb |

**Properties of an orthogonal projection matrix P:** P² = P (idempotent), Pᵀ = P (symmetric); eigenvalues are only 0 and 1; rank(P) = dim of the subspace; I − P projects onto the orthogonal complement.

**Error vector:** u − proj_W(u) ∈ W⊥ (perpendicular to W). The projection is the **closest point** in W to u (least-squares idea).

## 10.5 Least squares (short)

For an inconsistent system Ax = b, the best approximate solution x̂ satisfies the **normal equations**:

**AᵀA x̂ = Aᵀb**, and the projection of b onto C(A) is Ax̂.

## 10.6 Orthogonal matrices

A square matrix Q with **QᵀQ = I** (columns orthonormal) is orthogonal.

| Property | Statement |
|---|---|
| Inverse | Q⁻¹ = Qᵀ |
| Preserves length and angle | ‖Qx‖ = ‖x‖; (Qx)·(Qy) = x·y |
| Determinant | det Q = ±1 |
| Eigenvalues | all have absolute value 1 |
| Product | product of orthogonal matrices is orthogonal |
| Rows | also orthonormal |

---

# 11. Gram–Schmidt Process

**Goal:** convert an independent set {a₁, …, aₖ} into an orthogonal set {u₁, …, uₖ} with the same span at every stage.

| Step | Formula |
|---|---|
| 1 | u₁ = a₁ |
| 2 | u₂ = a₂ − (a₂·u₁ / u₁·u₁) u₁ |
| 3 | u₃ = a₃ − (a₃·u₁ / u₁·u₁) u₁ − (a₃·u₂ / u₂·u₂) u₂ |
| … | subtract the projection onto **all** earlier uᵢ |
| Normalise | eᵢ = uᵢ / ‖uᵢ‖ (orthonormal) |

**Result:** A = QR, where Q has orthonormal columns and R is upper triangular with positive diagonal (QR factorisation).

*Example:* a₁ = (1,1,0), a₂ = (1,0,1).
u₁ = (1,1,0); a₂·u₁ = 1, u₁·u₁ = 2 ⟹ u₂ = (1,0,1) − ½(1,1,0) = (½, −½, 1) ∥ (1, −1, 2).
Orthonormal: e₁ = (1,1,0)/√2, e₂ = (1,−1,2)/√6.

---

# 12. Linear Transformations (Brief)

## 12.1 Definition

T : V → W is **linear** if T(u + v) = T(u) + T(v) and T(cv) = cT(v).
Consequences: T(0) = 0; T(−v) = −T(v).

## 12.2 Kernel, image, rank–nullity

| Term | Definition | Subspace of |
|---|---|---|
| **Kernel (null space)** ker T | {v : T(v) = 0} | V |
| **Image (range)** im T | {T(v) : v ∈ V} | W |
| **Rank** | dim(im T) | |
| **Nullity** | dim(ker T) | |

**Rank–Nullity:** dim(ker T) + dim(im T) = dim V.

| Property | Test |
|---|---|
| **One-to-one (injective)** | ker T = {0} ⟺ nullity 0 |
| **Onto (surjective)** | im T = W ⟺ rank = dim W |
| **Isomorphism** | both; requires dim V = dim W |

## 12.3 Matrix of a transformation

T : ℝⁿ → ℝᵐ with T(x) = Ax has matrix A (m×n); column j is T(eⱼ).
**Composition** corresponds to **matrix multiplication**: (S∘T)(x) = S(T(x)) = BAx.

| Transformation in ℝ² | Matrix |
|---|---|
| Rotation by θ | [[cos θ, −sin θ], [sin θ, cos θ]] |
| Reflection in x-axis | [[1, 0], [0, −1]] |
| Scaling by k | [[k, 0], [0, k]] |
| Projection onto x-axis | [[1, 0], [0, 0]] |

---

# 13. Eigenvectors and Vector Spaces (Link)

| Fact | Statement |
|---|---|
| Definition | Av = λv, v ≠ 0 |
| **Eigenspace** | E_λ = N(A − λI) is a **subspace** (with 0 included) |
| Distinct eigenvalues | eigenvectors are **linearly independent** |
| Symmetric matrices | eigenvectors for **distinct** eigenvalues are **orthogonal**; A can be diagonalised by an orthogonal matrix |
| Diagonalisable | ⟺ A has n linearly independent eigenvectors |
| Geometric multiplicity | dim E_λ ≤ algebraic multiplicity |
| Trace and determinant | sum of eigenvalues = trace; product = det |
| Orthogonal matrix | all \|λ\| = 1 |
| Projection matrix | λ ∈ {0, 1} |

---

# 14. Common Errors and Misconceptions

| # | ✗ Misconception | ✓ Correct |
|---|---|---|
| 1 | Independent vectors must be orthogonal | **No.** Orthogonal ⟹ independent, but not the other way. (1,0) and (1,1) are independent, not orthogonal. |
| 2 | The union of two subspaces is a subspace | **Not in general.** The x-axis ∪ y-axis is not closed under addition. |
| 3 | Row space = column space | **No.** They have the same dimension, but live in different spaces (ℝⁿ vs ℝᵐ) and are different in general. |
| 4 | Any 3 vectors in ℝ³ form a basis | **Only if independent** (det ≠ 0). |
| 5 | A subset with 0 ∈ S is a subspace | **Not enough.** Must also be closed under + and scalar ×. |
| 6 | Solutions of Ax = b always form a subspace | **Only when b = 0.** |
| 7 | rank + nullity = number of rows | **Columns.** rank + nullity = n. |
| 8 | Nullity of A is dim of column space | Nullity = n − rank. |
| 9 | Basis of the column space = pivot columns of the **echelon** form | Use the **original** columns of A at the pivot positions. |
| 10 | det(A + B) = det A + det B | Determinant is **not** additive. |
| 11 | A set with fewer than n vectors in ℝⁿ is independent | Test the rank. |
| 12 | Polynomials of degree **exactly** n form a vector space | They do not (no zero polynomial; not closed under addition). |
| 13 | Dimension of symmetric n×n is n² / 2 | It is **n(n+1)/2**. |
| 14 | Orthogonal ≠ orthonormal | Orthonormal also requires **unit length**. |
| 15 | Rank of AB = rank A · rank B | rank(AB) ≤ min(rank A, rank B). |
| 16 | A⁻¹ exists for any square A | Only if det A ≠ 0. |
| 17 | dim(U + W) = dim U + dim W always | Subtract dim(U ∩ W). |
| 18 | u × v works in any dimension | The cross product is defined in **ℝ³** only (and ℝ⁷ in special treatments). |
| 19 | proj_v(u) is a scalar | It is a **vector**: (u·v/v·v)v. The scalar is comp_v(u). |
| 20 | Gram–Schmidt only subtracts the projection on the previous vector | Subtract the projection on **all** earlier vectors. |

---

# 15. Memory Tricks

| Trick | Helps you remember |
|---|---|
| **"R + N = n (Columns)"** | rank + nullity = number of columns |
| **"Row space ⊥ Null space"** | rows of A are dot-zero with every solution of Ax = 0 |
| **"Square matrix 'I-Q-D'":** Invertible ⟺ full rank ⟺ det ≠ 0 | all square-matrix tests are one statement |
| **"Homogeneous + Homeless"**: Ax = 0 *always has a home (x = 0)* | homogeneous systems are always consistent |
| **"More vectors than space = dependent"** | m > n vectors in ℝⁿ |
| **"Subspace = 0 + Plus + Times"** | zero vector, closure under addition, closure under scalar multiplication |
| **"Homogeneous equation ⟹ subspace; any constant or inequality ⟹ not"** | quick subspace test |
| **"Orthogonal ⟹ Independent (one-way street)"** | |
| **"Dim of symmetric: n(n+1)/2; skew: n(n−1)/2; sum = n²"** | symmetric + skew = all matrices |
| **"Pivot columns of the ORIGINAL"** | basis of column space |
| **"Free variables = nullity"** | each free variable gives one null-space basis vector |
| **"Proj = (u·v / v·v) v"** | denominator is v·v, not ‖v‖ (unless squared) |
| **"Union ✗, Intersection ✓, Sum ✓"** | operations on subspaces |

---

# 16. Solved Examples (Step-by-Step)

**S1. Are v₁ = (1,2,3), v₂ = (4,5,6), v₃ = (7,8,9) independent?**
Form A with these as columns. det A = 1(45−48) − 4(18−24) + 7(12−15) = −3 + 24 − 21 = 0.
Rank = 2 < 3, so they are **dependent**: v₃ = 2v₂ − v₁ (check: (8,10,12) − (1,2,3) = (7,8,9)).

**S2. Find the dimension and a basis of W = {(x,y,z) : x + y + z = 0}.**
Free variables: y, z. x = −y − z. So (x,y,z) = y(−1,1,0) + z(−1,0,1).
**Basis:** {(−1,1,0), (−1,0,1)}; **dim W = 2**.

**S3. A is 4 × 6 with rank 3. Find all four fundamental dimensions.**
dim C(A) = 3, dim R(A) = 3, dim N(A) = 6 − 3 = **3**, dim N(Aᵀ) = 4 − 3 = **1**.

**S4. Project u = (1,2,3) onto v = (1,1,1).**
u·v = 6, v·v = 3 ⟹ proj = (6/3)(1,1,1) = **(2,2,2)**. Error = u − proj = (−1,0,1) ⊥ v ✓.

**S5. Is W = {(x,y) : xy = 0} a subspace of ℝ²?**
(1,0) ∈ W and (0,1) ∈ W but (1,0) + (0,1) = (1,1) ∉ W. **Not closed under addition ⟹ not a subspace.**

**S6. Cross product and area.** u = (1,2,3), v = (4,5,6).
u × v = (2·6−3·5, 3·4−1·6, 1·5−2·4) = (−3, 6, −3).
Check: u·(u×v) = −3 + 12 − 9 = 0 ✓.
**Area** of parallelogram = ‖u × v‖ = √(9+36+9) = √54 = **3√6**.

**S7. Angle between (1,1,0) and (0,1,1).**
u·v = 1; ‖u‖ = ‖v‖ = √2 ⟹ cos θ = 1/2 ⟹ **θ = 60°**.

**S8. dim(U + W)** for U = span{(1,0,0),(0,1,0)}, W = span{(0,1,0),(0,0,1)}.
U ∩ W = span{(0,1,0)}, dim 1. dim(U + W) = 2 + 2 − 1 = **3** (U + W = ℝ³).

**S9. Polynomials: are 1+x, x+x², x²+x³, 1+x³ independent in P₃?**
Coordinates (1, x, x², x³): rows (1,1,0,0), (0,1,1,0), (0,0,1,1), (1,0,0,1).
(1,1,0,0) − (0,1,1,0) + (0,0,1,1) − (1,0,0,1) = (0,0,0,0).
Dependent; rank = **3**.

**S10. Solve and classify** Ax = b with
A = [[1,1,1],[1,2,3],[2,3,4]], b = (6, 14, 20).
Row 3 = Row 1 + Row 2 and b₃ = 6 + 14 = 20 ⟹ consistent; rank A = 2 < 3 ⟹ **infinitely many solutions**.
From x + y + z = 6 and y + 2z = 8: y = 8 − 2z, x = z − 2.
**General solution:** (−2, 8, 0) + t(1, −2, 1). The vector (1,−2,1) spans N(A).
(If b₃ were 21, rank [A|b] = 3 > 2 ⟹ **no solution**.)

**S11. Gram–Schmidt on a₁ = (1,1,0), a₂ = (1,0,1).**
u₁ = (1,1,0); u₂ = a₂ − ((a₂·u₁)/(u₁·u₁))u₁ = (1,0,1) − ½(1,1,0) = (½, −½, 1).
e₁ = (1,1,0)/√2; e₂ = (1,−1,2)/√6.

**S12. For which k are (1,0,1), (0,1,1), (1,1,k) dependent?**
det = 1(k−1) − 0 + 1(0−1) = k − 2. Dependent ⟺ det = 0 ⟺ **k = 2**.

**S13. dim of the space of 3×3 matrices with trace 0.**
All 3×3 matrices: 9. One linear condition (trace = 0). **dim = 8.**

**S14. Orthogonal complement of W = span{(1,0,1), (0,1,1)} in ℝ³.**
Need x·(1,0,1) = 0 and x·(0,1,1) = 0 ⟹ x₁ + x₃ = 0, x₂ + x₃ = 0 ⟹ x = t(−1,−1,1).
**W⊥ = span{(1,1,−1)}**, dim 1 (= 3 − 2 ✓).

---

# 17. Practice Sets (with explanations)

## SET A: Concept MCQs

**A1.** Which of the following is a subspace of ℝ³?
(a) {(x,y,z): x + y + z = 1}  (b) {(x,y,z): x = y}  (c) {(x,y,z): x ≥ 0}  (d) {(x,y,z): xy = 0}
**Ans: (b)** homogeneous linear condition. (a) has no zero; (c) fails scaling; (d) fails addition.

**A2.** The maximum number of linearly independent vectors in ℝ⁴ is
(a) 3  (b) 4  (c) 5  (d) infinite
**Ans: (b)** dim ℝ⁴ = 4.

**A3.** A is 5 × 3 with rank 2. The nullity of A is
(a) 0  (b) 1  (c) 2  (d) 3
**Ans: (b)** nullity = n − rank = 3 − 2 = 1.

**A4.** The vectors (1,0,1), (0,1,1), (1,1,k) are linearly dependent iff k =
(a) 0  (b) 1  (c) 2  (d) 3
**Ans: (c)** det = k − 2.

**A5.** The dimension of the space of 3 × 3 real matrices with trace zero is
(a) 6  (b) 7  (c) 8  (d) 9
**Ans: (c)** 9 − 1 = 8.

**A6.** The dimension of the space of real polynomials of degree ≤ 4 is
(a) 4  (b) 5  (c) 6  (d) infinite
**Ans: (b)** basis 1, x, x², x³, x⁴.

**A7.** The null space of A is orthogonal to
(a) the column space of A  (b) the row space of A  (c) both  (d) neither
**Ans: (b)** N(A) ⊥ R(A).

**A8.** A is m × n with m < n. The system Ax = 0
(a) has only the trivial solution  (b) always has a nontrivial solution  (c) has no solution  (d) cannot be decided
**Ans: (b)** rank ≤ m < n.

**A9.** U and W are subspaces of ℝ⁶ with dim U = 4, dim W = 3. The minimum possible dim(U ∩ W) is
(a) 0  (b) 1  (c) 2  (d) 3
**Ans: (b)** dim(U∩W) ≥ 4 + 3 − 6 = 1.

**A10.** u ⊥ v implies
(a) ‖u + v‖ = ‖u‖ + ‖v‖  (b) ‖u + v‖² = ‖u‖² + ‖v‖²  (c) ‖u − v‖ = 0  (d) u = v
**Ans: (b)** Pythagoras.

**A11.** The unit vector in the direction of (1, 2, 2) is
(a) (1,2,2)  (b) (1/3, 2/3, 2/3)  (c) (1/9, 2/9, 2/9)  (d) (1/√5, 2/√5, 2/√5)
**Ans: (b)** ‖(1,2,2)‖ = 3.

**A12.** If {v₁, v₂, v₃} is a basis of V, then {v₁ + v₂, v₂ + v₃, v₃ + v₁} is
(a) dependent  (b) a basis  (c) not spanning  (d) cannot be decided
**Ans: (b)** coefficient matrix [[1,1,0],[0,1,1],[1,0,1]] has det 2 ≠ 0.

**A13.** The nullity of A = [[1,1,1],[1,1,1],[1,1,1]] is
(a) 0  (b) 1  (c) 2  (d) 3
**Ans: (c)** rank 1, so nullity 3 − 1 = 2.

**A14.** In ℝ³, u × v = 0 implies
(a) u ⊥ v  (b) u, v are linearly dependent (parallel)  (c) u = v  (d) u·v = 0
**Ans: (b)**

**A15.** The set of solutions of Ax = b with b ≠ 0 (when it exists)
(a) is a subspace  (b) is not a subspace  (c) is always a single point  (d) is always empty
**Ans: (b)** it does not contain the zero vector.

**A16.** Three vectors u, v, w in ℝ³ are coplanar iff
(a) u·(v×w) = 0  (b) u·v = 0  (c) u × v = 0  (d) ‖u‖ = ‖v‖ = ‖w‖
**Ans: (a)** scalar triple product zero.

**A17.** rank(A) for A = [[1,2,3],[2,4,6],[3,6,9]] is
(a) 0  (b) 1  (c) 2  (d) 3
**Ans: (b)** every row is a multiple of (1,2,3).

**A18.** The dimension of the space of 4 × 4 symmetric matrices is
(a) 6  (b) 8  (c) 10  (d) 16
**Ans: (c)** 4·5/2 = 10.

**A19.** If Q is an orthogonal matrix, then det Q is
(a) 0  (b) any real number  (c) ±1  (d) only 1
**Ans: (c)** det(QᵀQ) = (det Q)² = 1.

**A20.** If dim U = 3, dim W = 4 and dim(U ∩ W) = 2, then dim(U + W) =
(a) 5  (b) 6  (c) 7  (d) 9
**Ans: (a)** 3 + 4 − 2 = 5.

---

## SET B: Numerical problems

**B1.** Find x such that (1, 2, x) ⊥ (3, −1, 4).
3 − 2 + 4x = 0 ⟹ **x = −1/4**.

**B2.** Projection of (3, 4) onto (1, 2).
(3 + 8)/5 = 11/5 ⟹ **(11/5, 22/5)**.

**B3.** Distance between (1,2,3) and (4,6,3).
√(9 + 16 + 0) = **5**.

**B4.** Area of the parallelogram on u = (1,2,3), v = (4,5,6).
‖u × v‖ = ‖(−3,6,−3)‖ = √54 = **3√6**.

**B5.** Volume of the parallelepiped on (1,0,0), (1,2,0), (1,1,3).
det [[1,0,0],[1,2,0],[1,1,3]] = 1·(6 − 0) = **6**.

**B6.** Rank of [[1,2,3],[4,5,6],[7,8,9]].
**2** (det = 0 and two rows are independent).

**B7.** Rank of [[1,2,0,1],[2,4,1,3],[3,6,1,4]].
R₃ = R₁ + R₂ and R₁, R₂ are independent ⟹ rank **2**.

**B8.** Nullity of the matrix in B7.
n − rank = 4 − 2 = **2**. A basis of N(A): (−2,1,0,0) and (−1,0,−1,1).

**B9.** Coordinates of (5, 7) in the basis {(1,1), (1,−1)}.
c₁ + c₂ = 5, c₁ − c₂ = 7 ⟹ **(6, −1)**.

**B10.** Dimension of span{(1,1,0), (0,1,1), (1,2,1)}.
(1,2,1) = (1,1,0) + (0,1,1) ⟹ dimension **2**.

**B11.** Norm of (1, −2, 2, −4).
√(1 + 4 + 4 + 16) = **5**.

**B12.** Angle between (1, 0) and (1, √3).
cos θ = 1/2 ⟹ **60°**.

**B13.** Basis of the orthogonal complement of span{(1,0,1), (0,1,1)}.
**(1, 1, −1)** (dim 1).

**B14.** Express (4, 2) in the orthogonal basis {(1,1), (1,−1)} using the projection formula.
c₁ = (4+2)/2 = 3, c₂ = (4−2)/2 = 1 ⟹ **(3, 1)**.

**B15.** Find the unit vector orthogonal to both (1,0,0) and (0,1,0).
**(0, 0, ±1)**.

---

## SET C: True or False

| # | Statement | Answer | Reason |
|---|---|---|---|
| C1 | The union of two subspaces is always a subspace. | **False** | x-axis ∪ y-axis is not closed under addition. |
| C2 | Any 4 vectors in ℝ³ are linearly dependent. | **True** | more vectors than dimension |
| C3 | A set containing the zero vector is linearly dependent. | **True** | 1·0 = 0 is a nontrivial combination. |
| C4 | If Ax = 0 has only the trivial solution, the columns of A are independent. | **True** | definition |
| C5 | Nonzero orthogonal vectors are linearly independent. | **True** | |
| C6 | Linearly independent vectors are orthogonal. | **False** | (1,0) and (1,1) |
| C7 | The row space and column space of A are the same set. | **False** | different spaces in general; only dimensions agree |
| C8 | The intersection of two subspaces is a subspace. | **True** | |
| C9 | The set of invertible 2×2 matrices is a subspace of M₂ₓ₂. | **False** | no zero matrix; I + (−I) = 0 is not invertible |
| C10 | Every subspace contains the zero vector. | **True** | |
| C11 | If det A = 0 for a square A, the columns of A are dependent. | **True** | |
| C12 | dim(U + W) = dim U + dim W for any subspaces. | **False** | subtract dim(U ∩ W) |

---

## SET D: Numerical Answer Type (NAT)

**D1.** The dimension of the subspace of ℝ⁵ defined by x₁ + x₂ = 0 and x₃ + x₄ = 0 is ______.
**Ans: 3** (5 variables − 2 independent equations).

**D2.** The dimension of the space of 4 × 4 symmetric matrices is ______.
**Ans: 10**

**D3.** A is 6 × 8 with rank 5. The dimension of its left null space is ______; of its null space ______.
**Ans: 1; 3** (m − r = 1; n − r = 3).

**D4.** ‖(2, 3, 6)‖ = ______.
**Ans: 7** (4 + 9 + 36 = 49).

**D5.** The scalar triple product of (1,0,0), (0,2,0), (0,0,3) is ______.
**Ans: 6**

**D6.** The vectors (1,2,3), (2,k,6), (1,1,1) are dependent for k = ______.
det = 8 − 2k = 0 ⟹ **k = 4**.

**D7.** The rank of [[1,0,0],[0,1,0],[1,1,0]] is ______.
**Ans: 2**

**D8.** If dim U = 3, dim W = 4 and dim(U ∩ W) = 2, then dim(U + W) = ______.
**Ans: 5**

---

## ✅ Quick Answer Key

| Set A | | | | Set C | | Set D | |
|---|---|---|---|---|---|---|---|
| A1 | b | A11 | b | C1 | F | D1 | 3 |
| A2 | b | A12 | b | C2 | T | D2 | 10 |
| A3 | b | A13 | c | C3 | T | D3 | 1; 3 |
| A4 | c | A14 | b | C4 | T | D4 | 7 |
| A5 | c | A15 | b | C5 | T | D5 | 6 |
| A6 | b | A16 | a | C6 | F | D6 | 4 |
| A7 | b | A17 | b | C7 | F | D7 | 2 |
| A8 | b | A18 | c | C8 | T | D8 | 5 |
| A9 | b | A19 | c | C9 | F | | |
| A10 | b | A20 | a | C10 | T | | |
| | | | | C11 | T | | |
| | | | | C12 | F | | |

---

# 18. One-Page Cheat Sheet

### Operations
- Dot: **u·v = Σ uᵢvᵢ = ‖u‖‖v‖cos θ**; norm **‖v‖ = √(v·v)**
- Cauchy–Schwarz: **|u·v| ≤ ‖u‖‖v‖**; triangle: **‖u+v‖ ≤ ‖u‖ + ‖v‖**
- Cross (ℝ³): ‖u×v‖ = area; **[u v w] = det** = volume; zero ⟺ coplanar/dependent

### Independence, span, basis
- Independent ⟺ **rank = number of vectors** ⟺ Ax = 0 only trivial
- n vectors in ℝⁿ: independent ⟺ **det ≠ 0**; more than n ⟹ dependent
- Basis = independent + spanning; **dim = number of basis vectors**
- n independent vectors in n-dim space ⟹ basis

### Subspace test
**0 ∈ W**, closed under **+**, closed under **scalar ×**. Homogeneous linear equations ⟹ subspace; constants/inequalities/products ⟹ not.
**∩ ✓, + ✓, ∪ ✗.** **dim(U+W) = dim U + dim W − dim(U∩W).**

### Dimensions
ℝⁿ: n · Pₙ: n+1 · Mₘₓₙ: mn · Symmetric: n(n+1)/2 · Skew: n(n−1)/2 · Trace 0: n²−1 · Upper triangular: n(n+1)/2

### Four subspaces (A is m×n, rank r)
**C(A): r (in ℝᵐ) · R(A): r (in ℝⁿ) · N(A): n−r · N(Aᵀ): m−r**
**rank + nullity = n.** N(A) ⊥ R(A); N(Aᵀ) ⊥ C(A).

### Ax = b
Consistent ⟺ rank A = rank[A|b]. If also = n: **unique**; if < n: **infinite**; otherwise **none**.
General solution = **particular + null space**.

### Orthogonality and projection
- Orthogonal nonzero ⟹ independent; ONB coordinates **cᵢ = v·qᵢ**
- **proj_v u = (u·v / v·v) v**; onto column space: **P = A(AᵀA)⁻¹Aᵀ**
- **dim W + dim W⊥ = n**; **QᵀQ = I**, det Q = ±1
- Gram–Schmidt: subtract projections on **all** earlier vectors

---

# 19. Exam Strategy

1. **Turn everything into a rank question.** Independence, span, dimension, basis, consistency and uniqueness all come from the rank after row reduction.
2. **Square matrix? Use the determinant.** det ≠ 0 ⟺ independent ⟺ basis ⟺ invertible ⟺ unique solution.
3. **Count vectors vs. dimension first.** More vectors than the dimension ⟹ dependent. Fewer ⟹ cannot span.
4. **Subspace questions:** check the zero vector first (fast elimination), then test closure with a quick counterexample.
5. **Use dimension formulas instead of computing bases:** rank–nullity, dim(U+W), dim W + dim W⊥ = n, standard dimensions of matrix spaces.
6. **Remember which space each subspace lives in:** column space and left null space in ℝᵐ; row space and null space in ℝⁿ.
7. **Orthogonal basis ⟹ no linear system.** Use cᵢ = (v·bᵢ)/(bᵢ·bᵢ).
8. **Projection:** use (u·v / v·v)v; verify by checking the error vector is orthogonal.
9. **Always check:** u·v = 0 (orthogonal), u × v = 0 (parallel), triple product = 0 (coplanar).
10. **NAT questions:** do the arithmetic twice; use a quick sanity check (e.g., dimension must be an integer between 0 and n).
11. **Time budget:** concept MCQs under 1 minute; computation questions 2 minutes. Skip and return if a determinant becomes long.

---

*Good luck with your preparation! 🎯*
