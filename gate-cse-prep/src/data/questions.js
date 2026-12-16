/**
 * GATE CSE Question Bank (MCQ, MSQ, NAT)
 * Includes 18+ curated authentic GATE-level problems across all core subjects
 * plus a deterministic full-65-question (100-mark) exam builder for Full-Length Timed Mock Mode.
 */

export const SAMPLE_QUESTIONS = [
  {
    id: 'q-ga-1',
    subjectId: 'ga',
    subtopicId: 'ga-verbal',
    type: 'MCQ',
    marks: 1,
    year: 'GATE 2025 CS1',
    prompt:
      'Ravi had ______ younger brother who taught at ______ university. He was widely regarded as ______ honorable man. Select the option with the correct sequence of articles.',
    options: ['a; a; an', 'the; an; a', 'a; an; a', 'an; an; a'],
    answer: 0,
    explanation:
      'Articles depend on initial phonetic sound: "younger" (/j/) takes "a", "university" (/juː/) takes "a", and "honorable" (silent h, vowel sound /ɒ/) takes "an".',
  },
  {
    id: 'q-ga-2',
    subjectId: 'ga',
    subtopicId: 'ga-quant',
    type: 'MCQ',
    marks: 2,
    year: 'GATE 2025 CS1',
    prompt:
      'A shop has 4 distinct flavors of ice-cream. One can purchase any number of scoops of any flavor, and order is inconsequential. In how many ways can one purchase 3 scoops?',
    options: ['4', '20', '24', '48'],
    answer: 1,
    explanation:
      'Combinations with repetition (Stars and Bars): C(4 + 3 - 1, 3) = C(6, 3) = (6 × 5 × 4) / 6 = 20.',
  },
  {
    id: 'q-ga-3',
    subjectId: 'ga',
    subtopicId: 'ga-quant',
    type: 'MCQ',
    marks: 1,
    year: 'GATE 2024 CS1',
    prompt:
      'For positive non-zero real variables p and q, if log(p² + q²) = log(p) + log(q) + 2 log(3), then the value of (p⁴ + q⁴) / (p²q²) is:',
    options: ['79', '81', '9', '83'],
    answer: 0,
    explanation:
      'log(p² + q²) = log(9pq) => p² + q² = 9pq => p/q + q/p = 9. Squaring both sides gives p²/q² + q²/p² + 2 = 81 => (p⁴ + q⁴)/(p²q²) = 79.',
  },
  {
    id: 'q-em-1',
    subjectId: 'em',
    subtopicId: 'em-discrete',
    type: 'NAT',
    marks: 1,
    year: 'GATE 2025 CS1',
    prompt:
      'Let S be the set of all ternary strings over {a, b, c}. How many strings of length 5 contain at least one occurrence of two consecutive identical symbols ("aa", "bb", or "cc")?',
    answer: 195,
    range: [195, 195],
    explanation:
      'Total ternary strings of length 5 = 3⁵ = 243. Complement (no consecutive equal symbols) = 3 × 2⁴ = 48. Desired count = 243 - 48 = 195.',
  },
  {
    id: 'q-em-2',
    subjectId: 'em',
    subtopicId: 'em-discrete',
    type: 'NAT',
    marks: 1,
    year: 'GATE 2024 CS1',
    prompt:
      'The number of spanning trees in a complete graph of 4 vertices labelled A, B, C, and D is ______.',
    answer: 16,
    range: [16, 16],
    explanation:
      "By Cayley's Formula, the number of labelled spanning trees in K_n is n^(n - 2). For n = 4: 4^(4 - 2) = 16.",
  },
  {
    id: 'q-dl-1',
    subjectId: 'dl',
    subtopicId: 'dl-bool',
    type: 'MSQ',
    marks: 1,
    year: 'GATE 2025 CS1',
    prompt:
      'The number -6 can be represented as 1010 in 4-bit 2’s complement representation. Which of the following is/are CORRECT 2’s complement representation(s) of -6?',
    options: [
      '1000 1010 in 8-bits',
      '1111 1010 in 8-bits',
      '1000 0000 0000 1010 in 16-bits',
      '1111 1111 1111 1010 in 16-bits',
    ],
    answer: [1, 3],
    explanation:
      'Sign extension replicates the MSB (1 for negative -6) into all upper bit positions: 1111 1010 in 8 bits and 1111 1111 1111 1010 in 16 bits.',
  },
  {
    id: 'q-coa-1',
    subjectId: 'coa',
    subtopicId: 'coa-cache',
    type: 'MCQ',
    marks: 1,
    year: 'GATE 2025 CS1',
    prompt:
      'A non-pipelined single-processor system receives an asynchronous external interrupt. Steps: (i) Save PC; (ii) Load PC with ISR start address; (iii) Finish present instruction. Which ONE is the CORRECT sequence?',
    options: ['(iii), (i), (ii)', '(i), (iii), (ii)', '(i), (ii), (iii)', '(iii), (ii), (i)'],
    answer: 0,
    explanation:
      'The processor first finishes the current instruction (iii), saves the return Program Counter (i), and then loads the ISR start address into PC (ii).',
  },
  {
    id: 'q-coa-2',
    subjectId: 'coa',
    subtopicId: 'coa-pipeline',
    type: 'NAT',
    marks: 2,
    year: 'GATE Practice',
    prompt:
      'A 5-stage instruction pipeline has stage delays of 150, 120, 160, 140, and 110 ps, with a pipeline register delay of 10 ps after each stage. What is the clock cycle time (in ps) of this pipeline?',
    answer: 170,
    range: [170, 170],
    explanation:
      'Pipeline clock cycle time = max(stage delays) + register overhead = max(150, 120, 160, 140, 110) + 10 = 160 + 10 = 170 ps.',
  },
  {
    id: 'q-pds-1',
    subjectId: 'pds',
    subtopicId: 'pds-trees',
    type: 'MSQ',
    marks: 1,
    year: 'GATE 2025 CS1',
    prompt:
      'Which of the following statement(s) is/are TRUE for any binary search tree (BST) having n distinct integers?',
    options: [
      'The maximum length of a path from the root node to any other node is (n - 1).',
      'An inorder traversal will always produce a sorted sequence of elements.',
      'Finding an element takes O(log2 n) time in the worst case.',
      'Every BST is also a Min-Heap.',
    ],
    answer: [0, 1],
    explanation:
      '(A) holds in a skewed BST of n nodes. (B) holds by the BST invariant. (C) is false since worst-case search is O(n). (D) is false because left child < root violates Min-Heap.',
  },
  {
    id: 'q-pds-2',
    subjectId: 'pds',
    subtopicId: 'pds-c',
    type: 'NAT',
    marks: 1,
    year: 'GATE 2024 CS1',
    prompt:
      'Consider integer operator precedence & associativity: `+` (Highest, Left), `-` (High, Right), `*` (Medium, Right), `/` (Low, Right). Evaluate: 3 + 1 + 5 * 2 / 7 + 2 - 4 - 7 - 6 / 2',
    answer: 6,
    range: [6, 6],
    explanation:
      '1) + first: 9 * 2 / 9 - 4 - 7 - 6 / 2. 2) - right-assoc: 9 - (4 - (7 - 6)) = 9 - 3 = 6 => 9 * 2 / 6 / 2. 3) * next: 18 / 6 / 2. 4) / right-assoc: 18 / (6 / 2) = 18 / 3 = 6.',
  },
  {
    id: 'q-algo-1',
    subjectId: 'algo',
    subtopicId: 'algo-asymp',
    type: 'MCQ',
    marks: 1,
    year: 'GATE 2024 CS1',
    prompt:
      'Given an integer array of size N, an algorithm checks whether it is sorted (ascending or descending) by making a single pass comparing adjacent elements. Its worst-case time complexity is:',
    options: [
      'both O(N) and Ω(N)',
      'O(N) but not Ω(N)',
      'Ω(N) but not O(N)',
      'neither O(N) nor Ω(N)',
    ],
    answer: 0,
    explanation:
      'In the worst case (when the array is sorted), the algorithm inspects all N - 1 adjacent pairs, taking Θ(N) time—which is both O(N) and Ω(N).',
  },
  {
    id: 'q-toc-1',
    subjectId: 'toc',
    subtopicId: 'toc-reg-cfg',
    type: 'MSQ',
    marks: 1,
    year: 'GATE 2025 CS1',
    prompt:
      'A regular language L is accepted by an NFA with n states. Which of the following statement(s) is/are FALSE?',
    options: [
      'L may have an accepting NFA with < n states.',
      'L may have an accepting DFA with < n states.',
      'There exists a DFA with <= 2^n states that accepts L.',
      'Every DFA that accepts L has > 2^n states.',
    ],
    answer: [3],
    explanation:
      'Subset construction guarantees an equivalent DFA with at most 2^n states (so C is true), making D ("Every DFA has > 2^n states") strictly false.',
  },
  {
    id: 'q-cd-1',
    subjectId: 'cd',
    subtopicId: 'cd-parsing',
    type: 'MCQ',
    marks: 1,
    year: 'GATE 2025 CS1',
    prompt: 'Which ONE of the following statements is FALSE regarding the symbol table?',
    options: [
      'Symbol table is responsible for keeping track of the scope of variables.',
      'Symbol table can be implemented using a binary search tree.',
      'Symbol table is not required after the parsing phase.',
      'Symbol table is created during the lexical analysis phase.',
    ],
    answer: 2,
    explanation:
      'The symbol table is required well after parsing—during semantic analysis (type checking), intermediate code generation, and final code generation/register allocation.',
  },
  {
    id: 'q-os-1',
    subjectId: 'os',
    subtopicId: 'os-mem',
    type: 'MCQ',
    marks: 1,
    year: 'GATE 2025 CS1',
    prompt:
      'A demand paging system has a 32-bit logical address, 20-bit physical address, and page size of 2048 bytes (byte-addressable). What is the maximum number of entries in the page table?',
    options: ['2²¹', '2²⁰', '2²²', '2²⁴'],
    answer: 0,
    explanation:
      'Page size = 2048 B = 2¹¹ B => 11 offset bits. Virtual Page Number (VPN) bits = 32 - 11 = 21 bits => maximum page table entries = 2²¹.',
  },
  {
    id: 'q-os-2',
    subjectId: 'os',
    subtopicId: 'os-proc-sync',
    type: 'NAT',
    marks: 1,
    year: 'GATE 2025 CS1',
    prompt:
      'A process calls scanf() once before a for-loop that executes printf() 20 times. Each I/O triggers a context switch to the I/O queue and back to the ready queue upon completion. How many times does the process enter the ready queue during its lifetime (excluding initial arrival)?',
    answer: 21,
    range: [21, 21],
    explanation:
      '1 return from scanf() + 20 returns from printf() inside the loop = 21 ready-queue re-entries.',
  },
  {
    id: 'q-dbms-1',
    subjectId: 'dbms',
    subtopicId: 'dbms-er-sql',
    type: 'NAT',
    marks: 1,
    year: 'GATE 2024 CS1',
    prompt:
      'Consider R(A,B) = {(10,20),(20,30),(30,40),(30,50),(50,95)} and S(A,C) = {(10,90),(30,45),(40,80)}. How many tuples are in σ_{B < C}(R ⋈_{R.A = S.A} S)?',
    answer: 2,
    range: [2, 2],
    explanation:
      'Equijoin matches A=10 -> (10,20,90) [20<90: keep] and A=30 -> (30,40,45) [40<45: keep], (30,50,45) [50<45: discard]. Total = 2 tuples.',
  },
  {
    id: 'q-cn-1',
    subjectId: 'cn',
    subtopicId: 'cn-tcp-app',
    type: 'MCQ',
    marks: 2,
    year: 'GATE 2024 CS1',
    prompt:
      'On path P — Q — R, P sends a 10⁶-byte file as 10³-byte chunks back-to-back (negligible headers/propagation/queueing). Each link has 10⁶ bps bandwidth and Q receives/transmits simultaneously. Starting at t = 0, when (in seconds) does R receive all chunks?',
    options: ['8.000', '8.008', '15.992', '16.000'],
    answer: 1,
    explanation:
      '1000 chunks, each takes (1000 × 8) / 10⁶ = 0.008s per link. Pipelined delivery finishes at 1000 × 0.008 + 0.008 = 8.008 s.',
  },
  {
    id: 'q-cn-2',
    subjectId: 'cn',
    subtopicId: 'cn-dll-net',
    type: 'NAT',
    marks: 2,
    year: 'GATE Practice',
    prompt:
      'A /25 IPv4 subnet mask is used for a network block. How many usable host IP addresses are available in each subnet?',
    answer: 126,
    range: [126, 126],
    explanation:
      'Host bits = 32 - 25 = 7. Usable hosts = 2⁷ - 2 = 128 - 2 = 126 (subtracting network and broadcast addresses).',
  },
];

/**
 * Builds a complete 65-question (100-mark) GATE CSE Timed Mock Test:
 * - Q1–Q5: GA (1M each = 5M)
 * - Q6–Q10: GA (2M each = 10M)
 * - Q11–Q35: Core CS (1M each = 25M)
 * - Q36–Q65: Core CS (2M each = 60M)
 * Total = 65 questions, 100 marks.
 */
export function buildFullGateMockPaper() {
  const paper = [];
  const gaPool = SAMPLE_QUESTIONS.filter((q) => q.subjectId === 'ga');
  const csPool = SAMPLE_QUESTIONS.filter((q) => q.subjectId !== 'ga');

  // Q1..Q5 (GA 1-mark)
  for (let i = 0; i < 5; i++) {
    const base = gaPool[i % gaPool.length];
    paper.push({ ...base, id: `full-q-${i + 1}`, qNumber: i + 1, marks: 1, section: 'General Aptitude' });
  }
  // Q6..Q10 (GA 2-mark)
  for (let i = 5; i < 10; i++) {
    const base = gaPool[i % gaPool.length];
    paper.push({ ...base, id: `full-q-${i + 1}`, qNumber: i + 1, marks: 2, section: 'General Aptitude' });
  }
  // Q11..Q35 (CS 1-mark)
  for (let i = 10; i < 35; i++) {
    const base = csPool[(i - 10) % csPool.length];
    paper.push({ ...base, id: `full-q-${i + 1}`, qNumber: i + 1, marks: 1, section: 'Computer Science & IT' });
  }
  // Q36..Q65 (CS 2-mark)
  for (let i = 35; i < 65; i++) {
    const base = csPool[(i - 35) % csPool.length];
    paper.push({ ...base, id: `full-q-${i + 1}`, qNumber: i + 1, marks: 2, section: 'Computer Science & IT' });
  }
  return paper;
}
