/**
 * Verified GATE CSE Questions (2023–2025) + Preparation Roadmaps
 * Covers MCQ (with negative marking), MSQ (no negative marking), and NAT (range/exact).
 * 100% Free & Open for All Aspirants.
 */

export const GATE_ROADMAPS = {
  phases: [
    {
      phase: 'Phase 1: Core Foundations (Days 1–35)',
      focus: 'Discrete Math, C Programming & Data Structures, Digital Logic, General Aptitude',
      target: 'Build rock-solid basics (~40 marks weightage) and solve 10 years of topic-wise PYQs.'
    },
    {
      phase: 'Phase 2: Systems & Theory (Days 36–68)',
      focus: 'Algorithms, Operating Systems, COA, DBMS, Theory of Computation, Compiler Design, Computer Networks',
      target: 'Complete standard derivations (paging, pipelining, TCP congestion, B+-trees, LL/LR parsing) and short notes.'
    },
    {
      phase: 'Phase 3: Full-Length Mocks & Revision (Days 69–90)',
      focus: 'Timed 3-hour CBT Simulations, Error Log Analysis, Engineering Mathematics Formulas',
      target: 'Take 12–15 full mocks in virtual-calculator environment; eliminate silly calculation errors.'
    }
  ],
  weightage: [
    { subject: 'General Aptitude (GA)', marks: '15 Marks (Fixed)', priority: 'Critical' },
    { subject: 'Engineering Mathematics & Discrete Math', marks: '13–15 Marks', priority: 'Critical' },
    { subject: 'Data Structures & Algorithms', marks: '12–15 Marks', priority: 'High' },
    { subject: 'Operating Systems', marks: '8–10 Marks', priority: 'High' },
    { subject: 'Computer Networks', marks: '7–10 Marks', priority: 'High' },
    { subject: 'Database Management Systems (DBMS)', marks: '7–9 Marks', priority: 'High' },
    { subject: 'Computer Organization & Architecture (COA)', marks: '7–9 Marks', priority: 'Medium-High' },
    { subject: 'Theory of Computation (TOC)', marks: '6–8 Marks', priority: 'Medium-High' },
    { subject: 'Digital Logic', marks: '5–6 Marks', priority: 'Medium' },
    { subject: 'Compiler Design', marks: '4–6 Marks', priority: 'Medium' }
  ],
  twoPaperCombos: [
    { primary: 'CS (Computer Science & IT)', secondary: 'DA (Data Science & AI)', overlap: '~55% (Probability, Linear Algebra, Python/DS/Algo, DBMS)' },
    { primary: 'CS (Computer Science & IT)', secondary: 'EC / EE (Selected Interdisciplinary)', overlap: '~25% (Digital Logic, Engineering Math, Signals/Aptitude)' },
    { primary: 'EC (Electronics & Comm.)', secondary: 'EE / IN', overlap: '~65% (Networks, Signals, Control, Analog/Digital, Math)' }
  ]
};

export const GATE_QUESTIONS = [
  {
    id: 'gate-2025-cs1-q1',
    year: 2025,
    set: 'CS1',
    qno: 'Q.1',
    subject: 'General Aptitude',
    marks: 1,
    type: 'MCQ',
    prompt: 'Ravi had ______ younger brother who taught at ______ university. He was widely regarded as ______ honorable man. Select the option with the correct sequence of articles to fill in the blanks.',
    options: ['a; a; an', 'the; an; a', 'a; an; a', 'an; an; a'],
    answer: 0,
    explanation: 'Articles depend on initial phonetic sound: "younger" (/j/) takes "a", "university" (/juː/) takes "a", and "honorable" (silent h, vowel sound /ɒ/) takes "an".'
  },
  {
    id: 'gate-2025-cs1-q3',
    year: 2025,
    set: 'CS1',
    qno: 'Q.3',
    subject: 'General Aptitude',
    marks: 1,
    type: 'MCQ',
    prompt: 'The average marks obtained by a class in an examination were calculated as 30.8. However, while checking the marks entered, the teacher found that the marks of one student were entered incorrectly as 24 instead of 42. After correcting the marks, the average becomes 31.4. How many students does the class have?',
    options: ['25', '28', '30', '32'],
    answer: 2,
    explanation: 'Difference added = 42 - 24 = 18. Let class size be n: 31.4n - 30.8n = 18 => 0.6n = 18 => n = 30.'
  },
  {
    id: 'gate-2025-cs1-q10',
    year: 2025,
    set: 'CS1',
    qno: 'Q.10',
    subject: 'General Aptitude',
    marks: 2,
    type: 'MCQ',
    prompt: 'A shop has 4 distinct flavors of ice-cream. One can purchase any number of scoops of any flavor. The order in which the scoops are purchased is inconsequential. If one wants to purchase 3 scoops of ice-cream, in how many ways can one make that purchase?',
    options: ['4', '20', '24', '48'],
    answer: 1,
    explanation: 'Combinations with repetition (Stars and Bars): C(4 + 3 - 1, 3) = C(6, 3) = 20.'
  },
  {
    id: 'gate-2025-cs1-q11',
    year: 2025,
    set: 'CS1',
    qno: 'Q.11',
    subject: 'COA',
    marks: 1,
    type: 'MCQ',
    prompt: 'Suppose a program is running on a non-pipelined single processor computer system connected to an external device that can interrupt the processor asynchronously. Steps: (i) The processor saves the content of the program counter. (ii) The program counter is loaded with the start address of the ISR. (iii) The processor finishes the present instruction. Which ONE is the CORRECT sequence?',
    options: ['(iii), (i), (ii)', '(i), (iii), (ii)', '(i), (ii), (iii)', '(iii), (ii), (i)'],
    answer: 0,
    explanation: 'First finish the current instruction (iii), then save the return PC onto stack/register (i), then jump to the ISR start address by loading PC (ii).'
  },
  {
    id: 'gate-2025-cs1-q12',
    year: 2025,
    set: 'CS1',
    qno: 'Q.12',
    subject: 'Compiler Design',
    marks: 1,
    type: 'MCQ',
    prompt: 'Which ONE of the following statements is FALSE regarding the symbol table?',
    options: [
      'Symbol table is responsible for keeping track of the scope of variables.',
      'Symbol table can be implemented using a binary search tree.',
      'Symbol table is not required after the parsing phase.',
      'Symbol table is created during the lexical analysis phase.'
    ],
    answer: 2,
    explanation: 'The symbol table is heavily needed after parsing during semantic analysis (type checking), intermediate code generation, and final code generation.'
  },
  {
    id: 'gate-2025-cs1-q14',
    year: 2025,
    set: 'CS1',
    qno: 'Q.14',
    subject: 'Operating Systems',
    marks: 1,
    type: 'MCQ',
    prompt: 'Consider a demand paging memory management system with 32-bit logical address, 20-bit physical address, and page size of 2048 bytes. Assuming byte-addressable memory, what is the maximum number of entries in the page table?',
    options: ['2^21', '2^20', '2^22', '2^24'],
    answer: 0,
    explanation: 'Page size = 2048 B = 2^11 B => 11 offset bits. Logical address = 32 bits => Virtual Page Number (VPN) bits = 32 - 11 = 21 bits. Max entries = 2^21.'
  },
  {
    id: 'gate-2025-cs1-q25',
    year: 2025,
    set: 'CS1',
    qno: 'Q.25',
    subject: 'Digital Logic',
    marks: 1,
    type: 'MSQ',
    prompt: 'The number -6 can be represented as 1010 in 4-bit 2\'s complement representation. Which of the following is/are CORRECT 2\'s complement representation(s) of -6? (Select all that apply)',
    options: [
      '1000 1010 in 8-bits',
      '1111 1010 in 8-bits',
      '1000 0000 0000 1010 in 16-bits',
      '1111 1111 1111 1010 in 16-bits'
    ],
    answer: [1, 3],
    explanation: 'Sign extension replicates the MSB (1 for negative -6) into all upper bit positions: 1111 1010 in 8 bits and 1111 1111 1111 1010 in 16 bits.'
  },
  {
    id: 'gate-2025-cs1-q26',
    year: 2025,
    set: 'CS1',
    qno: 'Q.26',
    subject: 'Data Structures & Algorithms',
    marks: 1,
    type: 'MSQ',
    prompt: 'Which of the following statement(s) is/are TRUE for any binary search tree (BST) having n distinct integers? (Select all that apply)',
    options: [
      'The maximum length of a path from the root node to any other node is (n - 1).',
      'An inorder traversal will always produce a sorted sequence of elements.',
      'Finding an element takes O(log2 n) time in the worst case.',
      'Every BST is also a Min-Heap.'
    ],
    answer: [0, 1],
    explanation: '(A) holds for a completely skewed BST of n nodes (n-1 edges). (B) holds by the BST invariant. (C) is false because worst-case search in an unbalanced BST is O(n). (D) is false because left child < root violates Min-Heap.'
  },
  {
    id: 'gate-2025-cs1-q28',
    year: 2025,
    set: 'CS1',
    qno: 'Q.28',
    subject: 'Theory of Computation',
    marks: 1,
    type: 'MSQ',
    prompt: 'A regular language L is accepted by a non-deterministic finite automaton (NFA) with n states. Which of the following statement(s) is/are FALSE? (Select all that apply)',
    options: [
      'L may have an accepting NFA with < n states.',
      'L may have an accepting DFA with < n states.',
      'There exists a DFA with <= 2^n states that accepts L.',
      'Every DFA that accepts L has > 2^n states.'
    ],
    answer: [3],
    explanation: 'By subset construction, every n-state NFA has an equivalent DFA with <= 2^n states (C is true), which directly contradicts (D) claiming every DFA has > 2^n states.'
  },
  {
    id: 'gate-2025-cs1-q29',
    year: 2025,
    set: 'CS1',
    qno: 'Q.29',
    subject: 'Operating Systems',
    marks: 1,
    type: 'NAT',
    prompt: 'In a multiprogramming environment, a process enters the I/O queue on every I/O operation (context switch on I/O request and return). How many times does the process enter the ready queue during its lifetime (excluding the initial entry)?',
    code: `int main() {\n  int x = 0, i = 0;\n  scanf("%d", &x);\n  for (i = 0; i < 20; i++) {\n    x = x + 20;\n    printf("%d\\n", x);\n  }\n  return 0;\n}`,
    answer: 21,
    range: [21, 21],
    explanation: 'scanf performs 1 I/O wait/return (+1 ready queue entry) and the loop runs 20 times executing printf each iteration (+20 ready queue entries). Total = 1 + 20 = 21.'
  },
  {
    id: 'gate-2025-cs1-q30',
    year: 2025,
    set: 'CS1',
    qno: 'Q.30',
    subject: 'Discrete Mathematics',
    marks: 1,
    type: 'NAT',
    prompt: 'Let S be the set of all ternary strings over {a, b, c}. How many strings of length 5 contain at least one occurrence of two consecutive identical symbols ("aa", "bb", or "cc")?',
    answer: 195,
    range: [195, 195],
    explanation: 'Total strings = 3^5 = 243. Complement (no consecutive equal letters) = 3 * 2 * 2 * 2 * 2 = 48. Desired count = 243 - 48 = 195.'
  },
  {
    id: 'gate-2024-cs1-q5',
    year: 2024,
    set: 'CS1',
    qno: 'Q.5',
    subject: 'General Aptitude',
    marks: 1,
    type: 'MCQ',
    prompt: 'For positive non-zero real variables p and q, if log(p^2 + q^2) = log(p) + log(q) + 2*log(3), then the value of (p^4 + q^4) / (p^2 * q^2) is:',
    options: ['79', '81', '9', '83'],
    answer: 0,
    explanation: 'log(p^2 + q^2) = log(9pq) => p^2 + q^2 = 9pq => (p/q + q/p) = 9. Squaring both sides: p^2/q^2 + q^2/p^2 + 2 = 81 => (p^4 + q^4)/(p^2 q^2) = 79.'
  },
  {
    id: 'gate-2024-cs1-q18',
    year: 2024,
    set: 'CS1',
    qno: 'Q.18',
    subject: 'C Programming',
    marks: 1,
    type: 'MCQ',
    prompt: 'Which one of the following statements is CORRECT for the given C program?',
    code: `#include <stdio.h>\nint main() {\n  int a = 6, b = 0;\n  while (a < 10) {\n    a = a / 12 + 1;\n    a += b;\n  }\n  printf("%d", a);\n  return 0;\n}`,
    options: [
      'The program prints 9 as output',
      'The program prints 10 as output',
      'The program gets stuck in an infinite loop',
      'The program prints 6 as output'
    ],
    answer: 2,
    explanation: 'Integer division 6 / 12 evaluates to 0, so a becomes 0 + 1 = 1. Thereafter 1 / 12 + 1 always equals 1, keeping a < 10 true forever.'
  },
  {
    id: 'gate-2024-cs1-q33',
    year: 2024,
    set: 'CS1',
    qno: 'Q.33',
    subject: 'C Programming',
    marks: 1,
    type: 'NAT',
    prompt: 'Precedence & Associativity: `+` (Highest, Left), `-` (High, Right), `*` (Medium, Right), `/` (Low, Right). Evaluate the integer expression: 3 + 1 + 5 * 2 / 7 + 2 - 4 - 7 - 6 / 2',
    answer: 6,
    range: [6, 6],
    explanation: '1) + first: 9 * 2 / 9 - 4 - 7 - 6 / 2. 2) - right-assoc: 9 - (4 - (7 - 6)) = 9 - 3 = 6 => 9 * 2 / 6 / 2. 3) * next: 18 / 6 / 2. 4) / right-assoc: 18 / (6 / 2) = 18 / 3 = 6.'
  },
  {
    id: 'gate-2024-cs1-q34',
    year: 2024,
    set: 'CS1',
    qno: 'Q.34',
    subject: 'Discrete Mathematics',
    marks: 1,
    type: 'NAT',
    prompt: 'The number of spanning trees in a complete graph of 4 vertices labelled A, B, C, and D is ______.',
    answer: 16,
    range: [16, 16],
    explanation: 'By Cayley\'s Formula, K_n has n^(n-2) labelled spanning trees. For n = 4: 4^(4-2) = 4^2 = 16.'
  },
  {
    id: 'gate-2024-cs1-q35',
    year: 2024,
    set: 'CS1',
    qno: 'Q.35',
    subject: 'DBMS',
    marks: 1,
    type: 'NAT',
    prompt: 'Consider R(A,B) = {(10,20),(20,30),(30,40),(30,50),(50,95)} and S(A,C) = {(10,90),(30,45),(40,80)}. The total number of tuples obtained by evaluating sigma_{B < C}(R join_{R.A = S.A} S) is ______.',
    answer: 2,
    range: [2, 2],
    explanation: 'Equijoin matches on A=10 -> (10,20,90) [20<90: keep] and A=30 -> (30,40,45) [40<45: keep], (30,50,45) [50<45: discard]. Total = 2 tuples.'
  },
  {
    id: 'gate-2024-cs1-q36',
    year: 2024,
    set: 'CS1',
    qno: 'Q.36',
    subject: 'Computer Networks',
    marks: 2,
    type: 'MCQ',
    prompt: 'Consider path P — Q — R. P sends a 10^6-byte file split into 10^3-byte chunks back-to-back (negligible headers/propagation/queueing). Each link is 10^6 bits/sec and Q transmits immediately while receiving simultaneously. Starting at t = 0, when (in seconds, rounded to 3 decimals) does R receive all chunks?',
    options: ['8.000', '8.008', '15.992', '16.000'],
    answer: 1,
    explanation: '1000 chunks, each takes (1000*8)/10^6 = 0.008s per link. Pipelined across 2 hops: total = 1000*0.008 + 0.008 = 8.008 seconds.'
  },
  {
    id: 'gate-2023-cs-q3',
    year: 2023,
    set: 'CS',
    qno: 'Q.3',
    subject: 'General Aptitude',
    marks: 1,
    type: 'MCQ',
    prompt: 'A series of natural numbers F1, F2, F3, ... obeys F_{n+1} = F_n + F_{n-1} for all integers n >= 2. If F6 = 37 and F7 = 60, then what is F1?',
    options: ['4', '5', '8', '9'],
    answer: 0,
    explanation: 'Work backwards: F5 = 60 - 37 = 23; F4 = 37 - 23 = 14; F3 = 23 - 14 = 9; F2 = 14 - 9 = 5; F1 = 9 - 5 = 4.'
  },
  {
    id: 'gate-2023-cs-q4',
    year: 2023,
    set: 'CS',
    qno: 'Q.4',
    subject: 'General Aptitude',
    marks: 1,
    type: 'MCQ',
    prompt: 'A survey found that 90% of pregnant women received medical care at least once before giving birth. Of these women, 60% received medical care from doctors, while 40% received care from other providers. Which statement can be inferred with certainty?',
    options: [
      'More than half of the pregnant women received medical care at least once from a doctor.',
      'Less than half of the pregnant women received medical care at least once from a doctor.',
      'More than half of the pregnant women received medical care at most once from a doctor.',
      'Less than half of the pregnant women received medical care at most once from a doctor.'
    ],
    answer: 0,
    explanation: '60% of 90% = 0.60 * 0.90 = 54% of all pregnant women received care at least once from a doctor, which is strictly more than half (50%).'
  }
];
