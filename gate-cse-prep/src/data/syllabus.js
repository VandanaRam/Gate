/**
 * Complete 11-Subject Official GATE CSE Syllabus + Curated Free Resources
 * Every sub-topic includes YouTube playlist links, concise articles, textbook references,
 * downloadable/printable short notes, and built-in distraction-free study notes.
 */

export const GATE_SUBJECTS = [
  {
    id: 'ga',
    code: 'GA',
    name: 'General Aptitude',
    marks: '15 Marks',
    color: 'emerald',
    subtopics: [
      {
        id: 'ga-verbal',
        title: 'Verbal Aptitude (Grammar, Analogies & Comprehension)',
        resources: {
          youtube: { label: 'GATE Wallah — Verbal Ability One-Shot', url: 'https://www.youtube.com/results?search_query=GATE+Verbal+Ability+Lecture' },
          article: { label: 'GeeksforGeeks — GATE Verbal Ability Notes', url: 'https://www.geeksforgeeks.org/gate-cs-notes-gq/' },
          textbook: 'Word Power Made Easy — Norman Lewis; Wren & Martin',
          pdfNotes: 'GA_Verbal_Rules_Cheatsheet.md',
        },
        builtInNotes: `# Verbal Aptitude Quick Notes\n\n- **Subject-Verb Agreement:** With *Neither A nor B*, the verb agrees with **B** (the nearer subject).\n- **Articles (a / an):** Depend on **phonetic sound**, not spelling (*an honorable man*, *a university*).\n- **Analogies:** Preserve exact part-of-speech and direction (Cause → Effect, Tool → Function).\n- **Inference:** Never assume outside facts; eliminate choices with extreme words (*always*, *never*, *only*).`,
      },
      {
        id: 'ga-quant',
        title: 'Quantitative Aptitude (Combinatorics, Probability & Ratios)',
        resources: {
          youtube: { label: 'NPTEL / GATE Academy — Quant Aptitude', url: 'https://www.youtube.com/results?search_query=GATE+Quantitative+Aptitude+Playlist' },
          article: { label: 'GeeksforGeeks — Aptitude Formulas & Shortcuts', url: 'https://www.geeksforgeeks.org/aptitude-questions-and-answers/' },
          textbook: 'Quantitative Aptitude — R.S. Aggarwal; Arun Sharma',
          pdfNotes: 'GA_Quant_Formulas.md',
        },
        builtInNotes: `# Quantitative Aptitude Formulas\n\n- **Stars & Bars:** Non-negative integer solutions to $x_1 + \\dots + x_n = r$ is $\\binom{n+r-1}{r}$.\n- **Derangements:** $D(n) = n! \\sum_{k=0}^n \\frac{(-1)^k}{k!}$ ($D(3)=2, D(4)=9$).\n- **Successive % Change:** $a + b + \\frac{ab}{100}\\%$.\n- **Harmonic Mean Speed:** $\\frac{2 v_1 v_2}{v_1 + v_2}$ for equal distances.`,
      },
      {
        id: 'ga-spatial',
        title: 'Analytical & Spatial Aptitude (Folding, Rotation & Syllogisms)',
        resources: {
          youtube: { label: 'GATE Spatial Aptitude Visual Tricks', url: 'https://www.youtube.com/results?search_query=GATE+Spatial+Aptitude+Paper+Folding+Rotation' },
          article: { label: 'GeeksforGeeks — Spatial & Analytical Reasoning', url: 'https://www.geeksforgeeks.org/analytical-reasoning/' },
          textbook: 'A Modern Approach to Verbal & Non-Verbal Reasoning — R.S. Aggarwal',
          pdfNotes: 'GA_Spatial_Visual_Guide.md',
        },
        builtInNotes: `# Analytical & Spatial Aptitude\n\n- **Paper Unfolding:** Every unfold reflects punched holes across the fold crease.\n- **2D Rotation (90° CW):** $(x, y) \\to (y, -x)$.\n- **2D Rotation (90° CCW):** $(x, y) \\to (-y, x)$.\n- **Syllogisms:** Test every candidate conclusion against *minimal-overlap* counterexample Venn diagrams.`,
      },
    ],
  },
  {
    id: 'em',
    code: 'EM',
    name: 'Engineering Mathematics',
    marks: '13–15 Marks',
    color: 'blue',
    subtopics: [
      {
        id: 'em-discrete',
        title: 'Discrete Mathematics (Propositional/FOL, Sets, Relations & Graph Theory)',
        resources: {
          youtube: { label: 'Gate Smashers / Trevor Bazett — Discrete Math', url: 'https://www.youtube.com/results?search_query=GATE+Discrete+Mathematics+Full+Playlist' },
          article: { label: 'GeeksforGeeks — Discrete Mathematics Tutorials', url: 'https://www.geeksforgeeks.org/discrete-mathematics-tutorial/' },
          textbook: 'Discrete Mathematics and Its Applications — Kenneth H. Rosen',
          pdfNotes: 'EM_Discrete_Math_Cheatsheet.md',
        },
        builtInNotes: `# Discrete Mathematics Essentials\n\n- **Handshaking Lemma:** $\\sum \\deg(v) = 2|E|$.\n- **Euler's Planar Formula:** $V - E + F = 2$ (connected planar graph).\n- **Cayley's Formula:** Number of labelled spanning trees in $K_n$ is $n^{n-2}$.\n- **Equivalence Relations:** Reflexive, Symmetric, and Transitive; number of partitions of $n$ elements is Bell number $B_n$.`,
      },
      {
        id: 'em-linalg',
        title: 'Linear Algebra (Matrices, Rank, Eigenvalues & Systems)',
        resources: {
          youtube: { label: '3Blue1Brown + GATE Linear Algebra', url: 'https://www.youtube.com/results?search_query=GATE+CSE+Linear+Algebra+Eigenvalues' },
          article: { label: 'Gate Vidyalay — Linear Algebra Notes', url: 'https://www.gatevidyalay.com/' },
          textbook: 'Introduction to Linear Algebra — Gilbert Strang',
          pdfNotes: 'EM_Linear_Algebra.md',
        },
        builtInNotes: `# Linear Algebra Key Identities\n\n- **Trace & Determinant:** $\\text{tr}(A) = \\sum \\lambda_i$, $\\det(A) = \\prod \\lambda_i$.\n- **Rank-Nullity Theorem:** $\\text{rank}(A) + \\text{nullity}(A) = n$ (number of columns).\n- **Cayley-Hamilton:** Every square matrix satisfies its own characteristic polynomial $p(\\lambda) = 0$.`,
      },
      {
        id: 'em-calc-prob',
        title: 'Calculus & Probability (Limits, Derivatives, Bayes & Distributions)',
        resources: {
          youtube: { label: 'NPTEL — Probability & Calculus for CS', url: 'https://www.youtube.com/results?search_query=GATE+CSE+Probability+Statistics+Calculus' },
          article: { label: 'GeeksforGeeks — Engineering Mathematics', url: 'https://www.geeksforgeeks.org/engineering-mathematics-tutorials/' },
          textbook: 'Higher Engineering Mathematics — B.S. Grewal; Sheldon Ross',
          pdfNotes: 'EM_Calc_Prob_Summary.md',
        },
        builtInNotes: `# Calculus & Probability\n\n- **Bayes' Theorem:** $P(A|B) = \\frac{P(B|A)P(A)}{P(B)}$.\n- **Expectation Linearity:** $E[aX + bY] = aE[X] + bE[Y]$ (always holds, even if dependent).\n- **Variance:** $\\text{Var}(X) = E[X^2] - (E[X])^2$.\n- **Binomial:** $E[X] = np$, $\\text{Var}(X) = np(1-p)$.`,
      },
    ],
  },
  {
    id: 'dl',
    code: 'DL',
    name: 'Digital Logic',
    marks: '5–6 Marks',
    color: 'violet',
    subtopics: [
      {
        id: 'dl-bool',
        title: 'Boolean Algebra, K-Maps & Number Systems (2s Complement, IEEE-754)',
        resources: {
          youtube: { label: 'Neso Academy — Digital Electronics', url: 'https://www.youtube.com/results?search_query=Neso+Academy+Digital+Electronics+K+Map' },
          article: { label: 'Gate Vidyalay — Digital Logic & K-Map', url: 'https://www.gatevidyalay.com/digital-design/' },
          textbook: 'Digital Design — M. Morris Mano',
          pdfNotes: 'DL_Boolean_KMap.md',
        },
        builtInNotes: `# Boolean Algebra & Number Systems\n\n- **Sign Extension:** Replicate the MSB (sign bit) to widen 2's complement numbers.\n- **n-bit 2's Complement Range:** $[-2^{n-1}, 2^{n-1}-1]$.\n- **IEEE-754 Single Precision (32-bit):** 1 Sign + 8 Exponent (bias 127) + 23 Mantissa.\n- **Consensus Theorem:** $XY + X'Z + YZ = XY + X'Z$.`,
      },
      {
        id: 'dl-comb-seq',
        title: 'Combinational & Sequential Circuits (MUX, Flip-Flops, Counters & FSM)',
        resources: {
          youtube: { label: 'Neso Academy — Flip-Flops & Counters', url: 'https://www.youtube.com/results?search_query=Neso+Academy+Sequential+Circuits+Counters' },
          article: { label: 'GeeksforGeeks — Digital Logic Notes', url: 'https://www.geeksforgeeks.org/digital-electronics-logic-design-tutorials/' },
          textbook: 'Digital Design — Morris Mano & Michael Ciletti',
          pdfNotes: 'DL_Sequential_Circuits.md',
        },
        builtInNotes: `# Combinational & Sequential Circuits\n\n- **MUX Universality:** An $n$-select-line ($2^n:1$) MUX can implement any $(n+1)$-variable Boolean function.\n- **JK Flip-Flop Characteristic:** $Q_{next} = JQ' + K'Q$.\n- **Mod-N Counter:** Requires $\\lceil \\log_2 N \\rceil$ flip-flops.\n- **Setup/Hold Time:** $T_{clk} \\ge t_{pd,FF} + t_{comb,max} + t_{setup}$.`,
      },
    ],
  },
  {
    id: 'coa',
    code: 'COA',
    name: 'Computer Organization & Architecture',
    marks: '7–9 Marks',
    color: 'amber',
    subtopics: [
      {
        id: 'coa-pipeline',
        title: 'Pipelining, Hazards & Instruction Formats',
        resources: {
          youtube: { label: 'Vishvadeep Gothi — COA Pipelining', url: 'https://www.youtube.com/results?search_query=Vishvadeep+Gothi+COA+Pipelining' },
          article: { label: 'Gate Vidyalay — Pipelining in COA', url: 'https://www.gatevidyalay.com/pipelining-in-computer-architecture/' },
          textbook: 'Computer Organization and Design — Patterson & Hennessy',
          pdfNotes: 'COA_Pipelining.md',
        },
        builtInNotes: `# Pipelining & Performance\n\n- **Ideal Speedup:** $S = \\frac{k \\cdot n}{k + n - 1} \\to k$ as $n \\to \\infty$.\n- **Cycle Time:** $T_p = \\max(\\text{stage delays}) + \\text{latch overhead}$.\n- **Hazards:** Structural (hardware conflict), Data (RAW/WAR/WAW), Control (branch stalls).`,
      },
      {
        id: 'coa-cache',
        title: 'Cache Mapping, AMAT & Memory Hierarchy',
        resources: {
          youtube: { label: 'Gate Smashers — Cache Memory Mapping', url: 'https://www.youtube.com/results?search_query=Cache+Mapping+GATE+COA' },
          article: { label: 'GeeksforGeeks — Cache Memory & AMAT', url: 'https://www.geeksforgeeks.org/cache-memory-in-computer-organization/' },
          textbook: 'Computer Organization — Carl Hamacher',
          pdfNotes: 'COA_Cache_Memory.md',
        },
        builtInNotes: `# Cache Memory & AMAT\n\n- **Direct Mapped:** Tag | Index | Block Offset.\n- **Set-Associative ($k$-way):** $\\text{Sets} = \\frac{\\text{Cache Lines}}{k}$; Index bits = $\\log_2(\\text{Sets})$.\n- **AMAT:** $T_{hit} + \\text{Miss Rate} \\times \\text{Miss Penalty}$.\n- **Interrupt Sequence:** Finish current instruction → Save PC → Load ISR address.`,
      },
    ],
  },
  {
    id: 'pds',
    code: 'PDS',
    name: 'Programming & Data Structures',
    marks: '10–12 Marks',
    color: 'cyan',
    subtopics: [
      {
        id: 'pds-c',
        title: 'C Programming (Pointers, Recursion, Storage Classes & Precedence)',
        resources: {
          youtube: { label: 'GATE CSE C Programming Pointers & Recursion', url: 'https://www.youtube.com/results?search_query=GATE+C+Programming+Pointers+Recursion' },
          article: { label: 'GeeksforGeeks — C Programming for GATE', url: 'https://www.geeksforgeeks.org/c-programming-language/' },
          textbook: 'The C Programming Language — Kernighan & Ritchie',
          pdfNotes: 'PDS_C_Pointers.md',
        },
        builtInNotes: `# C Programming Traps\n\n- **Static Local Variables:** Initialized once, persist across function calls.\n- **Pointer Arithmetic:** \`p + 1\` advances by \`sizeof(*p)\` bytes.\n- **Operator Precedence:** Always trace custom precedence/associativity tables explicitly when given in GATE!`,
      },
      {
        id: 'pds-trees',
        title: 'Stacks, Queues, Trees, BST, AVL & Binary Heaps',
        resources: {
          youtube: { label: 'Abdul Bari — Data Structures & Trees', url: 'https://www.youtube.com/results?search_query=Abdul+Bari+BST+AVL+Heap' },
          article: { label: 'GeeksforGeeks — Data Structures', url: 'https://www.geeksforgeeks.org/data-structures/' },
          textbook: 'Data Structures Using C — Tenenbaum; CLRS',
          pdfNotes: 'PDS_Trees_Heaps.md',
        },
        builtInNotes: `# Trees, BSTs & Heaps\n\n- **BST Inorder:** Always yields sorted keys; worst-case search is $O(n)$ (skewed).\n- **AVL Trees:** $|h_L - h_R| \\le 1$; guaranteed $O(\\log n)$ search/insert/delete.\n- **Build-Heap:** Bottom-up heapify runs in $\\Theta(n)$ time.`,
      },
    ],
  },
  {
    id: 'algo',
    code: 'ALGO',
    name: 'Algorithms',
    marks: '8–10 Marks',
    color: 'indigo',
    subtopics: [
      {
        id: 'algo-asymp',
        title: 'Asymptotic Analysis, Recurrences & Divide-and-Conquer',
        resources: {
          youtube: { label: 'Abdul Bari — Algorithms & Master Theorem', url: 'https://www.youtube.com/results?search_query=Abdul+Bari+Algorithms+Master+Theorem' },
          article: { label: 'GeeksforGeeks — Master Theorem & Recurrences', url: 'https://www.geeksforgeeks.org/master-theorem-for-divide-and-conquer-recurrences/' },
          textbook: 'Introduction to Algorithms — Cormen, Leiserson, Rivest, Stein (CLRS)',
          pdfNotes: 'ALGO_Asymptotics.md',
        },
        builtInNotes: `# Asymptotic Analysis & Master Theorem\n\nFor $T(n) = aT(n/b) + f(n)$:\n1. If $f(n) = O(n^{\\log_b a - \\epsilon}) \\implies T(n) = \\Theta(n^{\\log_b a})$.\n2. If $f(n) = \\Theta(n^{\\log_b a} \\log^k n) \\implies T(n) = \\Theta(n^{\\log_b a} \\log^{k+1} n)$.\n3. If $f(n) = \\Omega(n^{\\log_b a + \\epsilon})$ and regularity holds $\\implies T(n) = \\Theta(f(n))$.`,
      },
      {
        id: 'algo-graph-dp',
        title: 'Greedy, Dynamic Programming & Graph Algorithms (MST, Shortest Paths)',
        resources: {
          youtube: { label: 'Abdul Bari — DP, Dijkstra, Kruskal & Prim', url: 'https://www.youtube.com/results?search_query=Abdul+Bari+Dynamic+Programming+Dijkstra' },
          article: { label: 'GeeksforGeeks — Graph & DP Algorithms', url: 'https://www.geeksforgeeks.org/fundamentals-of-algorithms/' },
          textbook: 'Algorithm Design — Kleinberg & Tardos; CLRS',
          pdfNotes: 'ALGO_Graphs_DP.md',
        },
        builtInNotes: `# Graph & DP Algorithms\n\n- **Dijkstra's:** $O((V + E)\\log V)$ with binary heap; fails on negative edge weights.\n- **Bellman-Ford:** $O(VE)$; detects negative cycles.\n- **Floyd-Warshall:** $O(V^3)$ all-pairs shortest path.\n- **Kruskal's MST:** $O(E \\log E)$ using Union-Find with path compression.`,
      },
    ],
  },
  {
    id: 'toc',
    code: 'TOC',
    name: 'Theory of Computation',
    marks: '6–8 Marks',
    color: 'fuchsia',
    subtopics: [
      {
        id: 'toc-reg-cfg',
        title: 'Regular Languages, DFA/NFA, Pumping Lemma & CFGs/PDAs',
        resources: {
          youtube: { label: 'Deeba Kannan / Gate Smashers — TOC', url: 'https://www.youtube.com/results?search_query=GATE+TOC+DFA+NFA+CFG+PDA' },
          article: { label: 'Gate Vidyalay — Theory of Computation', url: 'https://www.gatevidyalay.com/theory-of-computation/' },
          textbook: 'Introduction to Automata Theory — Hopcroft, Motwani, Ullman',
          pdfNotes: 'TOC_Automata.md',
        },
        builtInNotes: `# Automata & Formal Languages\n\n- **Subset Construction:** Any $n$-state NFA has an equivalent DFA with $\\le 2^n$ states.\n- **Myhill-Nerode Theorem:** Exact minimal DFA state count = number of equivalence classes of $R_L$.\n- **CFL Closure:** Closed under Union, Concatenation, Kleene Star, Reversal; NOT closed under Intersection or Complement.`,
      },
      {
        id: 'toc-decidability',
        title: 'Turing Machines, Decidability & Rice’s Theorem',
        resources: {
          youtube: { label: 'GATE TOC — Decidability & Undecidability', url: 'https://www.youtube.com/results?search_query=GATE+TOC+Decidability+Rice+Theorem' },
          article: { label: 'GeeksforGeeks — Decidability & Closure Table', url: 'https://www.geeksforgeeks.org/decidable-and-undecidable-problems-in-theory-of-computation/' },
          textbook: 'Introduction to the Theory of Computation — Michael Sipser',
          pdfNotes: 'TOC_Decidability.md',
        },
        builtInNotes: `# Decidability & Undecidability\n\n- **Recursive (Decidable):** Closed under complement.\n- **Recursively Enumerable (RE):** $L$ and $\\bar{L}$ both RE $\\iff L$ is Decidable.\n- **Rice's Theorem:** Any non-trivial semantic property of the language recognized by a TM is undecidable.`,
      },
    ],
  },
  {
    id: 'cd',
    code: 'CD',
    name: 'Compiler Design',
    marks: '4–6 Marks',
    color: 'rose',
    subtopics: [
      {
        id: 'cd-parsing',
        title: 'Lexical Analysis, LL(1), LR(0), SLR(1), LALR(1) & CLR(1)',
        resources: {
          youtube: { label: 'Ravindrababu Ravula / Gate Smashers — Compiler Design', url: 'https://www.youtube.com/results?search_query=GATE+Compiler+Design+LL1+LR+Parsing' },
          article: { label: 'Gate Vidyalay — Compiler Design Parsers', url: 'https://www.gatevidyalay.com/compiler-design/' },
          textbook: 'Compilers: Principles, Techniques, and Tools (Dragon Book) — Aho et al.',
          pdfNotes: 'CD_Parsing.md',
        },
        builtInNotes: `# Parsing Hierarchy & Symbol Tables\n\n- **Power Hierarchy:** $\\text{LL}(1) \\subset \\text{CLR}(1)$, $\\text{LR}(0) \\subset \\text{SLR}(1) \\subset \\text{LALR}(1) \\subset \\text{CLR}(1)$.\n- **Symbol Table:** Created in lexical phase and used throughout semantic analysis, IR gen, and register allocation.\n- **FIRST & FOLLOW:** LL(1) requires pairwise disjoint FIRST sets (and FOLLOW if nullable).`,
      },
      {
        id: 'cd-ir-opt',
        title: 'SDT, Three-Address Code, SSA & Live Variable Analysis',
        resources: {
          youtube: { label: 'GATE Compiler — SDT, TAC & Liveness', url: 'https://www.youtube.com/results?search_query=GATE+Compiler+SDT+Live+Variable+Analysis' },
          article: { label: 'GeeksforGeeks — Code Optimization & SDT', url: 'https://www.geeksforgeeks.org/compiler-design-tutorials/' },
          textbook: 'Engineering a Compiler — Cooper & Torczon',
          pdfNotes: 'CD_SDT_Optimization.md',
        },
        builtInNotes: `# SDT & Optimization\n\n- **S-attributed SDD:** Only synthesized attributes (bottom-up LR).\n- **L-attributed SDD:** Synthesized + restricted inherited attributes (left-to-right).\n- **Live Variable Analysis:** Backward dataflow analysis used directly for **Register Allocation** (graph coloring).`,
      },
    ],
  },
  {
    id: 'os',
    code: 'OS',
    name: 'Operating Systems',
    marks: '8–10 Marks',
    color: 'emerald',
    subtopics: [
      {
        id: 'os-proc-sync',
        title: 'Processes, CPU Scheduling, Semaphores & Deadlocks',
        resources: {
          youtube: { label: 'Gate Smashers / Neso Academy — Operating Systems', url: 'https://www.youtube.com/results?search_query=GATE+OS+Scheduling+Semaphores+Deadlocks' },
          article: { label: 'GeeksforGeeks — Operating Systems Notes', url: 'https://www.geeksforgeeks.org/operating-systems/' },
          textbook: 'Operating System Concepts — Silberschatz, Galvin, Gagne',
          pdfNotes: 'OS_Process_Deadlock.md',
        },
        builtInNotes: `# Processes, Sync & Deadlocks\n\n- **Ready Queue Transitions:** Running $\\xrightarrow{\\text{I/O}}$ Waiting $\\xrightarrow{\\text{I/O Done}}$ Ready.\n- **fork() Calls:** $n$ sequential \`fork()\` calls create $2^n - 1$ child processes ($2^n$ total).\n- **Deadlock Conditions:** Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait.`,
      },
      {
        id: 'os-mem',
        title: 'Virtual Memory, Paging, Page Tables & Page Replacement',
        resources: {
          youtube: { label: 'Vishvadeep Gothi — OS Virtual Memory & Paging', url: 'https://www.youtube.com/results?search_query=GATE+OS+Paging+Virtual+Memory' },
          article: { label: 'Gate Vidyalay — Paging & TLB Numericals', url: 'https://www.gatevidyalay.com/paging-in-os/' },
          textbook: 'Operating Systems: Three Easy Pieces (OSTEP — Free Online!)',
          pdfNotes: 'OS_Virtual_Memory.md',
        },
        builtInNotes: `# Paging & Virtual Memory\n\n- **Page Table Entries:** Determined by **Virtual Address** bits minus Page Offset bits ($2^{\\text{VPN bits}}$).\n- **Effective Access Time (TLB):** $h(t_{TLB} + t_m) + (1-h)(t_{TLB} + 2t_m)$ (single-level page table).\n- **Belady's Anomaly:** Occurs in FIFO; never in LRU or Optimal (stack algorithms).`,
      },
    ],
  },
  {
    id: 'dbms',
    code: 'DBMS',
    name: 'Database Management Systems',
    marks: '7–9 Marks',
    color: 'orange',
    subtopics: [
      {
        id: 'dbms-er-sql',
        title: 'ER Model, Relational Algebra, SQL & Normalization (1NF–BCNF)',
        resources: {
          youtube: { label: 'Gate Smashers — DBMS Normalization & SQL', url: 'https://www.youtube.com/results?search_query=GATE+DBMS+Normalization+BCNF+Relational+Algebra' },
          article: { label: 'Gate Vidyalay — DBMS Tutorials', url: 'https://www.gatevidyalay.com/dbms/' },
          textbook: 'Database System Concepts — Silberschatz, Korth, Sudarshan',
          pdfNotes: 'DBMS_Norm_RA.md',
        },
        builtInNotes: `# Normalization & Relational Algebra\n\n- **Lossless Join ($R_1, R_2$):** $(R_1 \\cap R_2) \\to R_1$ OR $(R_1 \\cap R_2) \\to R_2$ must hold in $F^+$.\n- **BCNF:** Every non-trivial FD $X \\to Y$ has $X$ as a superkey (always lossless, not always dependency-preserving).\n- **3NF:** Always both lossless AND dependency-preserving.`,
      },
      {
        id: 'dbms-tx-index',
        title: 'Transactions, Conflict Serializability, 2PL & B+-Trees',
        resources: {
          youtube: { label: 'GATE DBMS — Serializability & B+ Trees', url: 'https://www.youtube.com/results?search_query=GATE+DBMS+Conflict+Serializability+B+Tree' },
          article: { label: 'GeeksforGeeks — DBMS Transactions & Indexing', url: 'https://www.geeksforgeeks.org/dbms/' },
          textbook: 'Fundamentals of Database Systems — Elmasri & Navathe',
          pdfNotes: 'DBMS_Transactions_BPlus.md',
        },
        builtInNotes: `# Transactions & B+-Trees\n\n- **Conflict Serializability:** Precedence graph has **no cycles**.\n- **Cascadeless Schedule:** No transaction reads uncommitted writes (prevents dirty reads / cascading aborts).\n- **B+-Tree Order:** Internal node has up to $p$ pointers and $p-1$ keys; all data pointers live in leaves.`,
      },
    ],
  },
  {
    id: 'cn',
    code: 'CN',
    name: 'Computer Networks',
    marks: '7–10 Marks',
    color: 'teal',
    subtopics: [
      {
        id: 'cn-dll-net',
        title: 'Flow/Error Control (SW/GBN/SR), IPv4 Subnetting & Routing',
        resources: {
          youtube: { label: 'Gate Smashers / Ravindrababu — Computer Networks', url: 'https://www.youtube.com/results?search_query=GATE+Computer+Networks+Subnetting+Sliding+Window' },
          article: { label: 'Gate Vidyalay — Computer Networks Numericals', url: 'https://www.gatevidyalay.com/computer-networks/' },
          textbook: 'Computer Networking: A Top-Down Approach — Kurose & Ross',
          pdfNotes: 'CN_Subnetting_ARQ.md',
        },
        builtInNotes: `# Data Link & Network Layer\n\n- **Efficiency (Stop-and-Wait):** $\\eta = \\frac{1}{1 + 2a}$, where $a = \\frac{T_p}{T_t}$.\n- **Optimal Window Size:** $W = 1 + 2a$.\n- **Sequence Numbers:** GBN needs $W + 1$; Selective Repeat needs $2W$.\n- **Subnet Hosts:** $2^{32 - \\text{prefix}} - 2$.`,
      },
      {
        id: 'cn-tcp-app',
        title: 'TCP Congestion Control, Sockets, DNS & HTTP',
        resources: {
          youtube: { label: 'GATE CN — TCP Congestion Control & RTT', url: 'https://www.youtube.com/results?search_query=GATE+TCP+Congestion+Control+Slow+Start' },
          article: { label: 'GeeksforGeeks — Computer Networks', url: 'https://www.geeksforgeeks.org/computer-network-tutorials/' },
          textbook: 'Data Communications and Networking — Behrouz A. Forouzan',
          pdfNotes: 'CN_TCP_App.md',
        },
        builtInNotes: `# TCP & Application Layer\n\n- **Slow Start:** \`cwnd\` doubles every RTT (exponential) until reaching \`ssthresh\`.\n- **Congestion Avoidance:** \`cwnd\` grows by +1 MSS per RTT (linear).\n- **Timeout Event:** \`ssthresh = cwnd / 2\`, \`cwnd = 1 MSS\`.\n- **3-Dup ACK:** \`ssthresh = cwnd / 2\`, \`cwnd = ssthresh\` (Fast Recovery).`,
      },
    ],
  },
];
