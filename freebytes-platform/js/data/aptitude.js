/**
 * Original GATE General Aptitude Dataset
 * Covers: Verbal Ability, Quantitative Aptitude, Analytical Aptitude, Spatial Aptitude
 * 100% Free & Open Access
 */

export const APTITUDE_SECTIONS = {
  'verbal-ability': {
    id: 'verbal-ability',
    title: 'Verbal Ability',
    description: 'Master GATE Verbal Ability: analogies, grammar rules, sentence completion, speech transformation, and contextual comprehension.',
    topics: [
      {
        id: 'verbal-analogies',
        name: 'Verbal Analogies',
        formulas: [
          'Identify the exact relationship bridge: Cause -> Effect, Part -> Whole, Tool -> Function, Degree of Intensity, or Antonym/Synonym.',
          'Preserve word order & part of speech (Noun:Verb must map to Noun:Verb, never Verb:Noun).',
          'Watch for secondary meanings (e.g., "scale" as climb vs. weight-measure vs. fish covering).'
        ],
        questions: [
          {
            id: 'va-an-1',
            difficulty: 'Easy',
            prompt: 'COMPILER : EXECUTABLE :: ARCHITECT : ?',
            options: ['Concrete', 'Blueprint', 'Building', 'Bricklayer'],
            answer: 1,
            explanation: 'A compiler translates source logic into an executable artifact/plan for the machine; similarly, an architect produces a blueprint (design specification) rather than physically laying bricks or manufacturing concrete.'
          },
          {
            id: 'va-an-2',
            difficulty: 'Medium',
            prompt: 'EPHEMERAL : PERMANENCE :: FRUGAL : ?',
            options: ['Extravagance', 'Parsimony', 'Prudence', 'Scarcity'],
            answer: 0,
            explanation: 'Ephemeral means short-lived, which is the opposite (lack) of permanence. Frugal means economical/sparing, which is the opposite of extravagance.'
          },
          {
            id: 'va-an-3',
            difficulty: 'Medium',
            prompt: 'SELECT the pair that exhibits the same relationship as: LATENT : MANIFEST',
            options: ['Dormant : Active', 'Transparent : Opaque', 'Candid : Honest', 'Rigid : Brittle'],
            answer: 0,
            explanation: 'Latent (hidden/potential) and Manifest (visible/evident) are opposites representing unexpressed vs. expressed states, matching Dormant (inactive/sleeping) : Active.'
          }
        ]
      },
      {
        id: 'verbal-classification',
        name: 'Verbal Classification (Odd One Out)',
        formulas: [
          'Test three candidate dimensions: semantic category, logical polarity (positive vs. negative connotation), and structural register.',
          'The correct odd-one-out leaves all remaining three tightly bound by one unambiguous rule.'
        ],
        questions: [
          {
            id: 'va-vc-1',
            difficulty: 'Easy',
            prompt: 'Choose the word that does NOT belong to the group:',
            options: ['Ambiguous', 'Equivocal', 'Vague', 'Explicit'],
            answer: 3,
            explanation: 'Ambiguous, Equivocal, and Vague all mean unclear or open to multiple interpretations. Explicit means stated clearly and unambiguously.'
          },
          {
            id: 'va-vc-2',
            difficulty: 'Medium',
            prompt: 'Choose the odd one out based on meaning:',
            options: ['Alleviate', 'Mitigate', 'Assuage', 'Exacerbate'],
            answer: 3,
            explanation: 'Alleviate, Mitigate, and Assuage all mean to lessen or make less severe. Exacerbate means to worsen a problem or negative feeling.'
          }
        ]
      },
      {
        id: 'sentence-completion',
        name: 'Sentence Completion',
        formulas: [
          'Look for contrast pivots ("although", "nevertheless", "despite", "yet") vs. continuation signals ("moreover", "consequently", "thus").',
          'For two-blank sentences, lock the stronger clause first and eliminate pairs whose second word breaks the tone.'
        ],
        questions: [
          {
            id: 'va-sc-1',
            difficulty: 'Easy',
            prompt: 'Although the algorithm has high worst-case time complexity, its ______ performance on real-world sparse graphs makes it ______ in practice.',
            options: [
              'abysmal ... indispensable',
              'typical ... viable',
              'erratic ... mandatory',
              'theoretical ... obsolete'
            ],
            answer: 1,
            explanation: '"Although" signals contrast between poor worst-case behavior and good practical behavior: "typical" performance makes it "viable" (workable/useful) in practice.'
          },
          {
            id: 'va-sc-2',
            difficulty: 'Medium',
            prompt: 'Far from ______ the committee\'s fears about budget overruns, the preliminary audit actually ______ them.',
            options: [
              'allaying ... substantiated',
              'confirming ... dispelled',
              'ignoring ... invented',
              'amplifying ... mitigated'
            ],
            answer: 0,
            explanation: '"Far from X, ... actually Y" requires opposing actions. Rather than calming ("allaying") fears, the audit backed them up ("substantiated").'
          }
        ]
      },
      {
        id: 'applied-grammar',
        name: 'Applied Grammar & Usage',
        formulas: [
          'Subject-Verb Agreement: Ignore prepositional phrases ("The set of all protocols IS..."). With "Neither A nor B", the verb agrees with B (the nearer subject).',
          'Subjunctive Mood: Use "were" after "If I were..." or "as though she were..." for hypothetical statements.',
          'Parallelism: Items joined by "and", "or", "not only... but also" must share identical grammatical form (gerund with gerund, infinitive with infinitive).'
        ],
        questions: [
          {
            id: 'va-ag-1',
            difficulty: 'Easy',
            prompt: 'Neither the primary server nor the backup nodes ______ responding to health probes.',
            options: ['is', 'are', 'was', 'has been'],
            answer: 1,
            explanation: 'In "Neither A nor B", the verb agrees with the nearer noun phrase ("backup nodes", plural), so "are" is correct.'
          },
          {
            id: 'va-ag-2',
            difficulty: 'Medium',
            prompt: 'Identify the grammatically correct sentence:',
            options: [
              'Each of the candidates have submitted their thesis before Friday.',
              'The number of applicants have risen sharply this year.',
              'One of the servers that host the archive is undergoing maintenance.',
              'Hardly he had compiled the kernel when the power failed.'
            ],
            answer: 2,
            explanation: 'In (C), "One ... is undergoing maintenance" correctly uses singular "is" for "One", while "that host" correctly takes plural "host" because its antecedent is "servers". (A) misuses plural "have" with "Each"; (B) misuses "have" with "The number"; (D) lacks subject-auxiliary inversion ("Hardly had he...").'
          }
        ]
      },
      {
        id: 'change-of-speech',
        name: 'Change of Speech & Voice',
        formulas: [
          'Direct -> Indirect (past reporting verb): Present Simple -> Past Simple, Present Continuous -> Past Continuous, Past Simple -> Past Perfect, will -> would, can -> could.',
          'Time/Place shifts: now -> then, today -> that day, tomorrow -> the next day, yesterday -> the previous day, here -> there.',
          'Questions: Drop "do/does/did" inversion and end with a period (Use "if/whether" for yes/no questions).'
        ],
        questions: [
          {
            id: 'va-cs-1',
            difficulty: 'Medium',
            prompt: 'Convert to indirect speech: The examiner said to the candidate, "Did you verify all edge cases yesterday?"',
            options: [
              'The examiner asked the candidate if he verified all edge cases yesterday.',
              'The examiner asked the candidate whether he had verified all edge cases the previous day.',
              'The examiner told the candidate that did he verify all edge cases the day before.',
              'The examiner asked the candidate whether had he verified all edge cases the previous day.'
            ],
            answer: 1,
            explanation: 'Simple past ("Did you verify") shifts to past perfect ("had verified"), "yesterday" shifts to "the previous day", and the clause follows statement word order ("whether he had verified").'
          }
        ]
      },
      {
        id: 'reading-comprehension',
        name: 'Reading & Cloze Comprehension',
        formulas: [
          'Distinguish between what is EXPLICITLY stated/entailed vs. unsupported real-world assumptions.',
          'Watch out for extreme qualifiers ("always", "never", "only", "proves") in trap choices.'
        ],
        questions: [
          {
            id: 'va-rc-1',
            difficulty: 'Medium',
            prompt: 'Passage: "While formal verification mathematically proves that an implementation satisfies its specification, it cannot guarantee that the specification itself captures every intended real-world safety requirement." Which of the following can be inferred from the passage?',
            options: [
              'Formally verified systems never fail in real-world deployments.',
              'Writing an accurate specification remains critical even when formal verification is used.',
              'Formal verification is less useful than manual unit testing.',
              'Specifications cannot be expressed using mathematics.'
            ],
            answer: 1,
            explanation: 'Since verification only checks conformance to the specification—and does not guarantee the specification captures all real-world safety requirements—crafting an accurate specification remains essential.'
          }
        ]
      }
    ]
  },

  'quantitative': {
    id: 'quantitative',
    title: 'Quantitative Aptitude',
    description: 'High-yield GATE numerical topics: percentages, compound interest, combinatorics, probability, time-work-pipes, and number theory.',
    topics: [
      {
        id: 'percentages-ci',
        name: 'Percentages, Profit & Compound Interest',
        formulas: [
          'Successive percentage changes a% and b%: Net change = a + b + (ab / 100) %',
          'Compound Interest (annual): A = P(1 + r/100)^n; Difference between CI and SI for 2 years = P(r/100)^2',
          'Markup m% and Discount d%: Profit% = m - d - (md / 100) %'
        ],
        questions: [
          {
            id: 'qa-ci-1',
            difficulty: 'Easy',
            prompt: 'The difference between compound interest (compounded annually) and simple interest on a sum of money at 10% per annum for 2 years is Rs. 250. Find the principal sum.',
            options: ['Rs. 20,000', 'Rs. 22,500', 'Rs. 25,000', 'Rs. 30,000'],
            answer: 2,
            explanation: 'For 2 years, CI - SI = P * (r / 100)^2. Substituting r = 10 and CI - SI = 250: 250 = P * (0.1)^2 = 0.01 * P => P = 250 / 0.01 = Rs. 25,000.'
          },
          {
            id: 'qa-ci-2',
            difficulty: 'Medium',
            prompt: 'A cloud storage vendor increases its per-GB price by 25%, and then offers a 20% festive discount on the new price. What is the net percentage change from the original price?',
            options: ['+5% increase', '0% (No change)', '-5% decrease', '+2.5% increase'],
            answer: 1,
            explanation: 'Using successive percentage formula: +25 - 20 + (25 * -20)/100 = 5 - 5 = 0%. Or 100 -> 125 -> 125 * 0.8 = 100.'
          }
        ]
      },
      {
        id: 'pipes-work',
        name: 'Time, Work & Pipes/Cisterns',
        formulas: [
          'Use LCM of individual times as total work units to avoid fractions.',
          'If A fills in x hrs and B empties in y hrs, net rate = (1/x - 1/y) tank/hr.',
          'Efficiency is inversely proportional to time taken for equal work.'
        ],
        questions: [
          {
            id: 'qa-pw-1',
            difficulty: 'Easy',
            prompt: 'Pipe A can fill a tank in 12 hours, Pipe B can fill it in 15 hours, and Drain C can empty the full tank in 20 hours. If all three are opened together, how long will it take to fill the tank?',
            options: ['8 hours', '10 hours', '12 hours', '15 hours'],
            answer: 1,
            explanation: 'Let total capacity = LCM(12, 15, 20) = 60 units. Rates: A = +5 units/hr, B = +4 units/hr, C = -3 units/hr. Net rate = 5 + 4 - 3 = 6 units/hr. Time = 60 / 6 = 10 hours.'
          }
        ]
      },
      {
        id: 'perm-prob',
        name: 'Permutations, Combinations & Probability',
        formulas: [
          'P(n, r) = n! / (n - r)! ; C(n, r) = n! / (r! (n - r)!)',
          'Derangements D(n) = n! * sum_{k=0..n} (-1)^k / k!  (D(3)=2, D(4)=9, D(5)=44)',
          'Conditional Probability: P(A|B) = P(A ∩ B) / P(B); Bayes: P(A|B) = P(B|A)P(A) / P(B)'
        ],
        questions: [
          {
            id: 'qa-pp-1',
            difficulty: 'Medium',
            prompt: 'In how many ways can 4 distinct tasks be assigned to 4 distinct workers such that NO worker receives their own originally designated task?',
            options: ['6', '9', '12', '15'],
            answer: 1,
            explanation: 'This is the number of derangements D(4) = 4! * (1 - 1 + 1/2! - 1/3! + 1/4!) = 24 * (1/2 - 1/6 + 1/24) = 12 - 4 + 1 = 9.'
          },
          {
            id: 'qa-pp-2',
            difficulty: 'Medium',
            prompt: 'Two fair six-sided dice are rolled independently. What is the probability that the sum of the two outcomes is at least 9, given that the first die shows an even number?',
            options: ['1/3', '1/4', '5/18', '7/18'],
            answer: 0,
            explanation: 'First die is even ∈ {2, 4, 6} -> 3 * 6 = 18 equally likely outcomes. Sums >= 9: (4,5),(4,6),(6,3),(6,4),(6,5),(6,6) -> 6 outcomes. (With first die=2, max sum is 8). Conditional probability = 6 / 18 = 1/3.'
          }
        ]
      },
      {
        id: 'tsd-races',
        name: 'Time, Speed, Distance & Relative Motion',
        formulas: [
          'Average speed for equal distances at v1, v2 = 2*v1*v2 / (v1 + v2) (Harmonic Mean).',
          'Boats & Streams: Downstream = b + s, Upstream = b - s.',
          'Circular track: First meeting time (opposite dir) = L / (v1 + v2); (same dir) = L / |v1 - v2|.'
        ],
        questions: [
          {
            id: 'qa-tsd-1',
            difficulty: 'Easy',
            prompt: 'A cyclist travels from Town A to Town B at 20 km/h and returns along the same route at 30 km/h. What is the average speed for the entire round trip?',
            options: ['24 km/h', '25 km/h', '26 km/h', '22.5 km/h'],
            answer: 0,
            explanation: 'Equal forward and return distances use the harmonic mean: 2 * 20 * 30 / (20 + 30) = 1200 / 50 = 24 km/h.'
          }
        ]
      },
      {
        id: 'number-system',
        name: 'Number System, Remainder & Logarithms',
        formulas: [
          'Fermat\'s Little Theorem: If p is prime and gcd(a, p) = 1, then a^(p-1) ≡ 1 (mod p).',
          'Euler Totient: a^φ(n) ≡ 1 (mod n) whenever gcd(a, n) = 1.',
          'Logarithm change of base: log_b(x) = ln(x) / ln(b); log_b(x) * log_x(b) = 1.'
        ],
        questions: [
          {
            id: 'qa-ns-1',
            difficulty: 'Medium',
            prompt: 'What is the remainder when 3^2025 is divided by 7?',
            options: ['1', '3', '5', '6'],
            answer: 3,
            explanation: 'Since 7 is prime and gcd(3, 7) = 1, by Fermat\'s Little Theorem 3^6 ≡ 1 (mod 7). Dividing exponent 2025 by 6: 2025 = 6 * 337 + 3. Thus 3^2025 ≡ 3^3 = 27 ≡ 6 (mod 7).'
          }
        ]
      }
    ]
  },

  'analytical': {
    id: 'analytical',
    title: 'Analytical Aptitude',
    description: 'Deduction, syllogisms, statements & assumptions, coding-decoding, and logical puzzles tailored for GATE Section GA.',
    topics: [
      {
        id: 'syllogisms',
        name: 'Syllogisms & Venn Logic',
        formulas: [
          'Draw minimal overlap first: "All A are B" means A ⊆ B (does NOT imply All B are A).',
          '"Some A are not B" cannot be refuted by drawing A inside B; test with counterexample diagrams.',
          'A conclusion is valid ONLY if it holds in EVERY valid Venn diagram satisfying all premises.'
        ],
        questions: [
          {
            id: 'aa-sy-1',
            difficulty: 'Medium',
            prompt: 'Statements: (1) All deterministic automata are finite automata. (2) Some finite automata are not pushdown automata. Which conclusion(s) MUST follow? I. Some pushdown automata are deterministic automata. II. Not all finite automata are deterministic automata.',
            options: ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither I nor II follows'],
            answer: 3,
            explanation: 'Counterexample for I: Make Deterministic Automata and Pushdown Automata disjoint inside Finite Automata; then (1) and (2) still hold while I is false. Counterexample for II: All Finite Automata could equal Deterministic Automata (leaving some outside Pushdown Automata), making II false.'
          }
        ]
      },
      {
        id: 'statement-assumption',
        name: 'Statements, Arguments & Assumptions',
        formulas: [
          'An implicit assumption must be taken for granted by the speaker for the statement to make logical sense.',
          'Avoid jumping beyond the scope of the text (e.g., turning "helpful" into "the only solution").'
        ],
        questions: [
          {
            id: 'aa-sa-1',
            difficulty: 'Easy',
            prompt: 'Statement: "To reduce data-center cooling power without slowing servers down, engineers should adopt liquid immersion cooling." Which assumption is implicit?',
            options: [
              'Liquid immersion cooling can maintain or improve thermal transfer compared to air cooling.',
              'Air conditioning will be banned in all data centers next year.',
              'Liquid cooling is less expensive to install than building a new data center.',
              'Servers consume zero electricity when immersed in fluid.'
            ],
            answer: 0,
            explanation: 'Recommending liquid cooling to cut cooling power without throttling server speed assumes it keeps processors adequately cool (effective thermal transfer).'
          }
        ]
      },
      {
        id: 'series-coding',
        name: 'Number Series, Coding & Seating Logic',
        formulas: [
          'Check first differences, second differences, alternating sub-series, squares/cubes ± k, and prime gaps.',
          'For letter shifts, map A=1..Z=26 and check forward/reverse offsets modulo 26.'
        ],
        questions: [
          {
            id: 'aa-sc-1',
            difficulty: 'Easy',
            prompt: 'Find the missing term in the series: 2, 6, 12, 20, 30, ?, 56',
            options: ['40', '42', '44', '48'],
            answer: 1,
            explanation: 'Differences are +4, +6, +8, +10, so next is +12 -> 30 + 12 = 42 (or n*(n+1) for n=1..7: 6*7 = 42).'
          },
          {
            id: 'aa-sc-2',
            difficulty: 'Medium',
            prompt: 'If LOGIC is coded as MQJMH (shifts +1, +2, +3, +4, +5), how is STACK coded using the same pattern?',
            options: ['TVDFP', 'TVDGP', 'TUDGP', 'TVEHP'],
            answer: 1,
            explanation: 'Apply +1, +2, +3, +4, +5 to each letter: S(+1)=T, T(+2)=V, A(+3)=D, C(+4)=G, K(+5)=P, giving TVDGP.'
          }
        ]
      }
    ]
  },

  'spatial': {
    id: 'spatial',
    title: 'Spatial Aptitude',
    description: 'Visual reasoning introduced in GATE: paper folding & punching, 2D/3D rotations, mirror symmetry, and cube nets.',
    topics: [
      {
        id: 'paper-folding',
        name: 'Paper Folding & Punching',
        formulas: [
          'Each unfold reflects all existing holes across the fold crease line (mirror symmetry across crease).',
          'If folded k times cleanly without overlap mismatch, 1 interior punch can yield up to 2^k holes.'
        ],
        questions: [
          {
            id: 'sa-pf-1',
            difficulty: 'Easy',
            prompt: 'A square sheet is folded in half vertically (left onto right), then folded in half horizontally (top onto bottom), and a single circular hole is punched near the center-top-left corner of the folded quadrant (away from the outer edges, near the 4-way center corner). When fully unfolded, how many holes appear and in what arrangement?',
            svg: `<svg viewBox="0 0 260 90" width="260" height="90" xmlns="http://www.w3.org/2000/svg">
              <rect x="10" y="10" width="70" height="70" fill="none" stroke="#60a5fa" stroke-width="2"/>
              <line x1="45" y1="10" x2="45" y2="80" stroke="#94a3b8" stroke-dasharray="4 3"/>
              <text x="45" y="88" font-size="9" fill="#94a3b8" text-anchor="middle">1. Fold L->R</text>
              <rect x="100" y="10" width="35" height="70" fill="none" stroke="#60a5fa" stroke-width="2"/>
              <line x1="100" y1="45" x2="135" y2="45" stroke="#94a3b8" stroke-dasharray="4 3"/>
              <text x="118" y="88" font-size="9" fill="#94a3b8" text-anchor="middle">2. Fold T->B</text>
              <rect x="165" y="45" width="35" height="35" fill="#1e293b" stroke="#60a5fa" stroke-width="2"/>
              <circle cx="173" cy="53" r="4" fill="#fbbf24"/>
              <text x="182" y="88" font-size="9" fill="#94a3b8" text-anchor="middle">3. Punch near inner corner</text>
            </svg>`,
            options: [
              '4 holes arranged in a tight 2x2 square cluster around the center of the sheet',
              '4 holes at the four outer corners of the unfolded sheet',
              '2 holes along the horizontal midline',
              '1 single hole in the exact middle (edge-merged)'
            ],
            answer: 0,
            explanation: 'Because the punch is strictly inside the quadrant near the central folded corner (not crossing the crease), unfolding bottom->top reflects it vertically, and unfolding right->left reflects both horizontally, producing 4 distinct holes forming a 2x2 cluster near the center.'
          }
        ]
      },
      {
        id: 'rotation-symmetry',
        name: '2D Rotation & Mirror Reflection',
        formulas: [
          'Counter-clockwise (CCW) 90° rotation maps (x, y) -> (-y, x); Clockwise 90° maps (x, y) -> (y, -x).',
          'Track an asymmetric landmark (like an arrow head + side dot) to eliminate 2-3 options immediately.'
        ],
        questions: [
          {
            id: 'sa-rs-1',
            difficulty: 'Medium',
            prompt: 'An asymmetric L-shaped bracket lies in the first quadrant with its vertical stem along the +Y axis (pointing Up) and its short foot pointing Right (+X). If it is reflected across the Y-axis and then rotated 90° clockwise about the origin, which direction do the stem and foot point?',
            svg: `<svg viewBox="0 0 120 100" width="120" height="100" xmlns="http://www.w3.org/2000/svg">
              <line x1="60" y1="5" x2="60" y2="95" stroke="#475569" stroke-width="1"/>
              <line x1="10" y1="50" x2="110" y2="50" stroke="#475569" stroke-width="1"/>
              <polyline points="60,50 60,18 78,18" fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
              <text x="64" y="14" font-size="9" fill="#94a3b8">+Y</text>
              <text x="98" y="46" font-size="9" fill="#94a3b8">+X</text>
            </svg>`,
            options: [
              'Stem points Right (+X), foot points Down (-Y)',
              'Stem points Right (+X), foot points Up (+Y)',
              'Stem points Left (-X), foot points Down (-Y)',
              'Stem points Down (-Y), foot points Right (+X)'
            ],
            answer: 1,
            explanation: 'Step 1 (Reflect across Y-axis): Stem stays along +Y (top at (0,32)) and foot points Left to (-18,32). Step 2 (Rotate 90° clockwise: (x,y)->(y,-x)): (0,32) maps to (32,0) (stem pointing Right along +X) and (-18,32) maps to (32,+18) (foot pointing Up in +Y).'
          }
        ]
      }
    ]
  }
};
