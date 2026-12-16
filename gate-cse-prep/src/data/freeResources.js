/**
 * Curated GATE CSE Free Resources Directory
 * Attributed to Anjali (GATE AIR 13) & Nikhil Dhama (AIR 8 GATE 2021)
 */

export const RESOURCE_CREDITS = {
  curator: 'Anjali (GATE AIR 13)',
  linkedin: 'https://www.linkedin.com/in/anjali-chauhan24/',
  youtube: 'https://www.youtube.com/@anjc24',
  chaptersCredit: 'Nikhil Dhama (AIR 8 GATE 2021)',
};

export const SUBJECT_RESOURCES = [
  {
    subject: 'Operating System (OS)',
    youtube: [
      { label: 'YouTube Lectures Playlist', url: 'https://youtube.com/playlist?list=PLG9aCp4uE-s17rFjWM8KchGlffXgOzzVP&si=ZMitdCTm8l32csO1' },
      { label: 'Revision & PYQs Video Solution', url: 'https://youtube.com/playlist?list=PLIPZ2_p3RNHixlIaarIXGPy-eggJQMxd_&si=RYjiG6Ewmyszn0Mv' },
      { label: 'NPTEL Lectures', url: 'https://youtube.com/playlist?list=PLyqSpQzTE6M9SYI5RqwFYtFYab94gJpWk&si=zMmUw6nYg5o4ZG0A' },
    ],
    textbooks: [
      {
        book: 'Operating Systems by Avi Silberschatz, Greg Gagne, and Peter Baer Galvin (International 9E)',
        chapters: 'ch 2.1–2.5, 3, 4.1–4.3, 4.6, 5.1–5.3, 6.1–6.10, 7, 8.1–8.6, 9.1–9.6, 9.9, 10, 11.1–11.5, 12.1–12.6',
      },
    ],
    pyqs: 'https://github.com/GATEOverflow/GO-PDFs/releases/tag/gatecse-2025',
    freeTests: [
      { label: 'GO 2017 OS-1', url: 'https://gateoverflow.in/exam/32/go2017-os-1' },
      { label: 'GO 2017 OS-2', url: 'https://gateoverflow.in/exam/32/go2017-os-2' },
      { label: 'GO 2017 OS-3', url: 'https://gateoverflow.in/exam/32/go2017-os-3' },
      { label: 'OS GATE 2020 Previous GATE-2', url: 'https://gateoverflow.in/exam/148/operating-systems-gate2020-previous-gate-2' },
    ],
  },
  {
    subject: 'Computer Organization & Architecture (COA)',
    youtube: [
      { label: 'YouTube Lectures Playlist', url: 'https://youtube.com/playlist?list=PLG9aCp4uE-s0xddCBjwMDnEVyc523WbA2&si=MhOhWHFeKSPLCc3D' },
      { label: 'Revision & PYQs Video Solution', url: 'https://youtube.com/playlist?list=PLG9aCp4uE-s2qCKKu2XD3zDK-NFEvE91n&si=3F_wVgi9yxcNRAGM' },
      { label: 'NPTEL Lectures (Set 1)', url: 'https://youtube.com/playlist?list=PLgHucKw979AvcnTpPNZMZyORdL5HvTr9m&si=45QV0I_l38BhQs8l' },
      { label: 'NPTEL Lectures (Set 2)', url: 'https://youtube.com/playlist?list=PL2F82ECDF8BB71B0C&si=odaLSm9J4S9SPlJf' },
    ],
    textbooks: [
      {
        book: 'Computer Organisation by Carl Hamacher',
        chapters: 'ch 1.6, 2.1–2.5, 2.9, 2.10, 4.1–4.2, 4.4–4.6, 5.1, 5.2, 5.4–5.8, 5.9.1, 6.1–6.4, 6.7.1, 7, 8.1–8.5, 8.8',
      },
      {
        book: 'Computer Organization and Design: Hardware/Software Interface by Patterson & Hennessy (5E)',
        chapters: 'ch 1, 2, 4.1–4.9, 4.14, 5.1–5.10',
      },
    ],
    pyqs: 'https://github.com/GATEOverflow/GO-PDFs/releases/tag/gatecse-2025',
    freeTests: [
      { label: 'Computer Architecture 1', url: 'https://gateoverflow.in/exam/46/computer-architecture' },
      { label: 'Computer Architecture 2', url: 'https://gateoverflow.in/exam/83/computer-architecture-2' },
      { label: 'COA GATE 2020 Previous 1', url: 'https://gateoverflow.in/exam/153/co-and-architecture-gate2020-previous-gate-1' },
      { label: 'COA GATE 2020 Previous 2', url: 'https://gateoverflow.in/exam/154/co-and-architecture-gate2020-previous-gate-2' },
      { label: 'COA GATE 2020 Previous 3', url: 'https://gateoverflow.in/exam/168/co-and-architecture-gate2020-previous-gate-3' },
      { label: 'COA GATE 2020 Previous 4', url: 'https://gateoverflow.in/exam/169/co-and-architecture-gate2020-previous-gate-4' },
    ],
  },
  {
    subject: 'Computer Networks (CN)',
    youtube: [
      { label: 'YouTube Lectures Playlist', url: 'https://youtube.com/playlist?list=PLC36xJgs4dxHT-TxTy3U1slr5RaBJGaLd&si=2NKdNOM8SCj7GV7m' },
      { label: 'Revision & PYQs Video Solution', url: 'https://youtube.com/playlist?list=PLIPZ2_p3RNHim3NUSNOb7ffyhaE5MSkmE&si=K_BGtR_91PzzpPRK' },
      { label: 'NPTEL Lectures', url: 'https://youtube.com/playlist?list=PLbRMhDVUMngf-peFloB7kyiA40EptH1up&si=DrRWF-OoBVLFpV4b' },
      { label: 'CN Videos by Jim Kurose (YouTube)', url: 'https://www.youtube.com/@JimKurose/videos' },
    ],
    textbooks: [
      {
        book: 'Data Communications and Networking by Behrouz A. Forouzan (5E)',
        chapters: '1.1–1.3, 2, 3.6, 8–10, 11.1–2, 12, 13.1–13.2, 17.1, 18–19.2, 20–21.2, 23–24.3, 25.1–25.2, 26',
      },
    ],
    pyqs: 'https://github.com/GATEOverflow/GO-PDFs/releases/tag/gatecse-2025',
    freeTests: [
      { label: 'Computer Networks', url: 'https://gateoverflow.in/exam/49/computer-networks' },
      { label: 'CN GATE 2020 Previous 1', url: 'https://gateoverflow.in/exam/143/computer-networks-gate2020-previous-gate-1' },
      { label: 'CN GATE 2020 Previous 2', url: 'https://gateoverflow.in/exam/144/computer-networks-gate2020-previous-gate-2' },
    ],
  },
  {
    subject: 'Compiler Design (CD)',
    youtube: [
      { label: 'YouTube Lectures (Set 1)', url: 'https://youtube.com/playlist?list=PLEbnTDJUr_IcPtUXFy2b1sGRPsLFMghhS&si=9gh9zkll_uPxONSj' },
      { label: 'YouTube Lectures (Set 2)', url: 'https://youtube.com/playlist?list=PLIPZ2_p3RNHj8kDhh1OCIzEha8qhzfe1f&si=3N0fjYSTe5c7nM5u' },
      { label: 'Revision & PYQs Video Solution', url: 'https://youtube.com/playlist?list=PLIPZ2_p3RNHjy3eH_qRImIs5dVUTpr9ga&si=5qmgBYDkFhvkZgZH' },
      { label: 'NPTEL Lectures', url: 'https://youtube.com/playlist?list=PL54i8TI-dREaHgsBFNalWnz-bC9CZkOBb&si=G65o3fHjR549Y2OJ' },
      { label: 'Compilers Course by Prof. Alex Aiken (edX)', url: 'https://www.edx.org/learn/computer-science/stanford-university-compilers' },
    ],
    textbooks: [
      {
        book: 'Compilers: Principles, Techniques, & Tools (Aho, Lam, Sethi, Ullman)',
        chapters: 'Standard Reference',
      },
    ],
    pyqs: 'https://github.com/GATEOverflow/GO-PDFs/releases/tag/gatecse-2025',
    freeTests: [
      { label: 'GO 2019 Compiler Parsing', url: 'https://gateoverflow.in/exam/139/go2019-compiler1-parsing' },
      { label: 'Compiler Design Test', url: 'https://gateoverflow.in/exam/47/compiler-design' },
      { label: 'CD GATE 2020 Previous 1', url: 'https://gateoverflow.in/exam/151/compilers-gate2020-previous-gate-1' },
      { label: 'CD GATE 2020 Previous 2', url: 'https://gateoverflow.in/exam/152/compilers-gate2020-previous-gate-2' },
      { label: 'CD GATE 2020 Previous 3', url: 'https://gateoverflow.in/exam/167/compilers-gate2020-previous-gate-3' },
    ],
  },
  {
    subject: 'Theory of Computation (TOC)',
    youtube: [
      { label: 'YouTube Lectures Playlist', url: 'https://youtube.com/playlist?list=PLC36xJgs4dxGvebewU4z2CZYo-8nB93E7&si=iKAopfWszFTAf1eL' },
      { label: 'Revision & PYQs Video Solution', url: 'https://youtube.com/playlist?list=PLIPZ2_p3RNHhXeEdbXsi34ePvUjL8I-Q9&si=xymd0FQXQQYK6idE' },
      { label: 'NPTEL Lectures', url: 'https://youtube.com/playlist?list=PLbRMhDVUMngcwWkzVTm_kFH6JW4JCtAUM&si=Vzf6zkHe9Ly7_NXi' },
    ],
    textbooks: [
      {
        book: 'An Introduction to Formal Languages and Automata by Peter Linz (6E)',
        chapters: 'ch 1.2, 1.3, 2–12, Appendix-A',
      },
    ],
    pyqs: 'https://github.com/GATEOverflow/GO-PDFs/releases/tag/gatecse-2025',
    freeTests: [
      { label: 'TOC Test 1', url: 'https://gateoverflow.in/exam/48/theory-of-computation' },
      { label: 'TOC Test 2', url: 'https://gateoverflow.in/exam/84/theory-of-computation-test-2' },
      { label: 'TOC Previous GATE 1', url: 'https://gateoverflow.in/exam/86/theory-of-computation-previous-gate-1' },
      { label: 'TOC GATE 2020 Previous 1', url: 'https://gateoverflow.in/exam/149/theory-of-computation-gate2020-previous-gate-1' },
      { label: 'TOC GATE 2020 Previous 2', url: 'https://gateoverflow.in/exam/150/theory-of-computation-gate2020-previous-gate-2' },
      { label: 'TOC GATE 2020 Previous 3', url: 'https://gateoverflow.in/exam/170/theory-of-computation-gate2020-previous-gate-3' },
      { label: 'TOC GATE 2020 Previous 4', url: 'https://gateoverflow.in/exam/171/theory-of-computation-gate2020-previous-gate-4' },
    ],
  },
  {
    subject: 'C-Programming',
    youtube: [
      { label: 'YouTube Lectures Playlist', url: 'https://youtube.com/playlist?list=PLbE3-5DBkMUkATaUFgDIpBDbfnym0qvsQ&si=tLgWVRmDfwlMCbvj' },
      { label: 'NPTEL Lectures', url: 'https://youtube.com/playlist?list=PLEAYkSg4uSQ2k6GwNhpgSHodGT8wfvgwu&si=3Yo1XGiLn7ZURbpm' },
    ],
    textbooks: [
      {
        book: 'The C Programming Language by Brian Kernighan and Dennis Ritchie (2E)',
        chapters: 'ch 1–8',
      },
    ],
    pyqs: 'https://github.com/GATEOverflow/GO-PDFs/releases/tag/gatecse-2025',
    freeTests: [
      { label: 'GO 2017 Programming 1', url: 'https://gateoverflow.in/exam/39/go2017-programming-1' },
      { label: 'GO Programming Test 2', url: 'https://gateoverflow.in/exam/80/go_programming-test-2' },
      { label: 'Programming GATE 2020 1', url: 'https://gateoverflow.in/exam/181/programming-gate2020-previous-gate-1' },
      { label: 'Programming GATE 2020 2', url: 'https://gateoverflow.in/exam/182/programming-gate2020-previous-gate-2' },
    ],
  },
  {
    subject: 'Data Structures (DS)',
    youtube: [
      { label: 'YouTube Lectures Playlist', url: 'https://youtube.com/playlist?list=PLIC0AxWOdm5BvHpI_AtPqqjoADnSqcYgp&si=q_Qps7uYmU2RjuLr' },
      { label: 'Revision & PYQs Video Solution', url: 'https://youtube.com/playlist?list=PLG9aCp4uE-s3Rs4AjzG0VcXQCggmOJJ6W&si=YgSf-sgQNlmT2tBd' },
      { label: 'NPTEL Lectures', url: 'https://youtube.com/playlist?list=PLBF3763AF2E1C572F&si=oiRSnIiN4ntMIPQL' },
    ],
    textbooks: [
      { book: 'Data Structures And Algorithms — Narasimha Karumanchi', chapters: 'Standard Reference' },
    ],
    pyqs: 'https://github.com/GATEOverflow/GO-PDFs/releases/tag/gatecse-2025',
    freeTests: [
      { label: 'Data Structure Set 2', url: 'https://gateoverflow.in/exam/52/data-structure-set-2' },
      { label: 'DS GATE 2020 Previous 1', url: 'https://gateoverflow.in/exam/177/data-structures-gate2020-previous-gate-1' },
      { label: 'DS GATE 2020 Previous 2', url: 'https://gateoverflow.in/exam/178/data-structures-gate2020-previous-gate-2' },
      { label: 'DS GATE 2020 Previous 3', url: 'https://gateoverflow.in/exam/179/data-structures-gate2020-previous-gate-3' },
      { label: 'DS GATE 2020 Previous 4', url: 'https://gateoverflow.in/exam/180/data-structures-gate2020-previous-gate-4' },
    ],
  },
  {
    subject: 'Algorithms',
    youtube: [
      { label: 'YouTube Lectures Playlist', url: 'https://youtube.com/playlist?list=PLAXnLdrLnQpRcveZTtD644gM9uzYqJCwr&si=U_A4tdPO33X3xV8I' },
      { label: 'Revision & PYQs Video Solution', url: 'https://youtube.com/playlist?list=PLIPZ2_p3RNHjUCHdJp-_soSSmhgmO4i0T&si=5LN5dM51DjRDMOJ1' },
      { label: 'NPTEL Lectures', url: 'https://youtube.com/playlist?list=PL7DC83C6B3312DF1E&si=pme4ZTL1jou81mt4' },
    ],
    textbooks: [
      { book: 'Introduction to Algorithms (CLRS 3E)', chapters: 'ch 1–4, 6–9, 10, 11.1–11.4, 12.1–21.3, 15, 16.1–16.3, 17, 21–25.2' },
      { book: 'Algorithm Design — Jon Kleinberg & Éva Tardos', chapters: 'ch 1–6' },
    ],
    pyqs: 'https://github.com/GATEOverflow/GO-PDFs/releases/tag/gatecse-2025',
    freeTests: [
      { label: 'GO 2017 Algorithms 1', url: 'https://gateoverflow.in/exam/37/go2017-algorithms-1' },
      { label: 'Algorithm Test 2', url: 'https://gateoverflow.in/exam/82/algorithm-test-2' },
      { label: 'Algorithms Previous GATE 1', url: 'https://gateoverflow.in/exam/66/algorithms-previous-gate-1' },
      { label: 'Algorithms GATE 2020 1', url: 'https://gateoverflow.in/exam/145/algorithms-gate2020-previous-gate-1' },
      { label: 'Algorithms GATE 2020 2', url: 'https://gateoverflow.in/exam/146/algorithms-gate2020-previous-gate-2' },
    ],
  },
  {
    subject: 'Digital Logic',
    youtube: [
      { label: 'YouTube Lectures Playlist', url: 'https://youtube.com/playlist?list=PLBlnK6fEyqRjMH3mWf6kwqiTbT798eAOm&si=4C0Z9de3YKT4zHeb' },
      { label: 'Revision & PYQs Video Solution', url: 'https://www.youtube.com/live/h-SDoV0_pwQ?si=PmwmIQ__UHWvUorW' },
      { label: 'NPTEL Lectures', url: 'https://youtube.com/playlist?list=PL803563859BF7ED8C&si=OXD8r2PBFbS6gbcC' },
    ],
    textbooks: [
      { book: 'Digital Logic and Computer Design by M. Morris Mano', chapters: 'ch 1.1–1.8, 2.1–2.7, 3–7' },
    ],
    pyqs: 'https://github.com/GATEOverflow/GO-PDFs/releases/tag/gatecse-2025',
    freeTests: [
      { label: 'GO 2017 Digital 1', url: 'https://gateoverflow.in/exam/33/go2017-digital-1' },
      { label: 'Digital Design Set 2', url: 'https://gateoverflow.in/exam/51/digital-design-set-2' },
      { label: 'DL GATE 2020 Previous 1', url: 'https://gateoverflow.in/exam/157/digital-logic-gate2020-previous-gate-1' },
      { label: 'DL GATE 2020 Previous 2', url: 'https://gateoverflow.in/exam/158/digital-logic-gate2020-previous-gate-2' },
      { label: 'DL GATE 2020 Previous 3', url: 'https://gateoverflow.in/exam/174/digital-logic-gate2020-previous-gate-3' },
      { label: 'DL GATE 2020 Previous 4', url: 'https://gateoverflow.in/exam/175/digital-logic-gate2020-previous-gate-4' },
    ],
  },
  {
    subject: 'Database Management System (DBMS)',
    youtube: [
      { label: 'YouTube Lectures Playlist', url: 'https://youtube.com/playlist?list=PLG9aCp4uE-s0bu-I8fgDXXhVLO4qVROGy&si=5Iies1OyzDGms31i' },
      { label: 'Revision & PYQs Video Solution', url: 'https://youtube.com/playlist?list=PLIPZ2_p3RNHh3otU-TnAK-GkqrvvOO33C&si=8Kazn74m30yhUDvh' },
      { label: 'NPTEL Lectures', url: 'https://youtube.com/playlist?list=PL-wVMhlYPDDkRQ0XrQ8IuslSiAWPpSfuJ&si=wEyZRgIxdNZgyqXE' },
    ],
    textbooks: [
      { book: 'Fundamentals of Database Systems by Elmasri & Navathe (7E)', chapters: 'ch 1.3–1.6, 2.1–2.3, 3, 5–8, 9.1, 14.1–14.5, 15.1–15.4, 16.1–16.7, 17.1–17.6, 20.1–20.5, 21.1–21.4, 21.7' },
    ],
    pyqs: 'https://github.com/GATEOverflow/GO-PDFs/releases/tag/gatecse-2025',
    freeTests: [
      { label: 'Database Systems', url: 'https://gateoverflow.in/exam/50/database-systems' },
      { label: 'DBMS Subject Test 2', url: 'https://gateoverflow.in/exam/85/dbms-subject-test-2' },
      { label: 'DBMS GATE 2020 1', url: 'https://gateoverflow.in/exam/155/databases-gate2020-previous-gate-1' },
      { label: 'DBMS GATE 2020 2', url: 'https://gateoverflow.in/exam/156/databases-gate2020-previous-gate-2' },
      { label: 'DBMS GATE 2020 3', url: 'https://gateoverflow.in/exam/172/databases-gate2020-previous-gate-3' },
      { label: 'DBMS GATE 2020 4', url: 'https://gateoverflow.in/exam/173/databases-gate2020-previous-gate-4' },
    ],
  },
  {
    subject: 'Discrete Mathematics',
    youtube: [
      { label: 'Propositional Logic', url: 'https://youtube.com/playlist?list=PLIPZ2_p3RNHillKxh1_iFeZhy9MftHeWW&si=4om73pMxQvuToQvh' },
      { label: 'Combinatorics', url: 'https://youtube.com/playlist?list=PLIPZ2_p3RNHgm_UqwqckMxM68HS4BkjYY&si=ksPAjkwm2cb28NVn' },
      { label: 'Recurrence Relations', url: 'https://youtube.com/playlist?list=PLIPZ2_p3RNHhhTH0o1JBMgscMUvxs4E_4&si=r3THjdW_19iFCAIm' },
      { label: 'Group Theory', url: 'https://youtube.com/playlist?list=PLIPZ2_p3RNHhXves0XVa8d5O6F4rUi3KR&si=8-C9TfTK2XjdG6Pt' },
      { label: 'Graph Theory & Generating Functions', url: 'https://youtube.com/playlist?list=PLIPZ2_p3RNHjQoj0k-BlI9zXE0QKdl-lI&si=GGNFwhNSHxhdcJOQ' },
      { label: 'Set Theory', url: 'https://youtube.com/playlist?list=PLIPZ2_p3RNHjHnhdkPWFAlcizVQJ8w4TX&si=aOl21dH2q3NjaDgx' },
      { label: 'Revision & PYQs Video Solution', url: 'https://youtube.com/playlist?list=PL3eEXnCBViH-WZfR3PRFfYs7WjUgcBlAZ&si=_QvuJAWFGK_Dswby' },
      { label: 'NPTEL Lectures', url: 'https://youtube.com/playlist?list=PLgMDNELGJ1Ca7hpEIYtWvMXKcTx88OD2O&si=1WcmQtcIG0sFqSlg' },
    ],
    textbooks: [
      { book: 'Discrete Mathematics and Its Applications — Kenneth H. Rosen (7E)', chapters: 'ch 1, 2, 4–8, 11.1–11.3' },
      { book: 'Discrete Mathematics with Applications — Susanna S. Epp (4E)', chapters: 'ch 1, 2.1–2.3, 3, 5.1, 5.5–5.7, 6–10' },
    ],
    pyqs: 'https://github.com/GATEOverflow/GO-PDFs/releases/tag/gatecse-2025',
    freeTests: [
      { label: 'Propositional Logic Quiz 5', url: 'https://gateoverflow.in/exam/601/go-classes-2025-weekly-quiz-5-propositional-logic' },
      { label: 'Set Theory Quiz 8', url: 'https://gateoverflow.in/exam/605/go-classes-2025-weekly-quiz-8-set-theory' },
      { label: 'Functions & Relations Quiz', url: 'https://gateoverflow.in/exam/614/go-classes-cs-2025-weekly-quiz-6-functions' },
      { label: 'Graph Theory Previous GATE', url: 'https://gateoverflow.in/exam/69/graph-theory-previous-gate-1' },
    ],
  },
  {
    subject: 'Linear Algebra, Probability & Calculus',
    youtube: [
      { label: 'Linear Algebra Playlist', url: 'https://youtube.com/playlist?list=PLIPZ2_p3RNHhGLQ1ZT37KLpBMAD90CM4_&si=VpylHczkW8ylqspx' },
      { label: 'Linear Algebra Intuition (3Blue1Brown)', url: 'https://youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab&si=YAaXZ9srWqvlpwz8' },
      { label: 'Probability Playlist', url: 'https://youtube.com/playlist?list=PLhLZ_zxDsyOIKbQfKFM05BLYRhUZ7JP-M&si=PhhEGh77ahUsqikf' },
      { label: 'Calculus Revision & PYQs', url: 'https://youtube.com/playlist?list=PLIPZ2_p3RNHi3R5H_NDKCB3aGvtLYlLrz&si=DGxz1haxSAbWSEsq' },
      { label: 'Khan Academy Calculus 1', url: 'https://www.khanacademy.org/math/calculus-1' },
    ],
    textbooks: [
      { book: 'Introduction to Probability Models — Sheldon M. Ross', chapters: 'Also see probabilitycourse.com' },
    ],
    pyqs: 'https://github.com/GATEOverflow/GO-PDFs/releases/tag/gatecse-2025',
    freeTests: [
      { label: 'Linear Algebra Quiz', url: 'https://gateoverflow.in/exam/600/go-classes-2025-weekly-quiz-4-linear-algebra' },
      { label: 'Probability Distributions Quiz', url: 'https://gateoverflow.in/exam/628/go-classes-2025-weekly-quiz-13-probability-distributions' },
      { label: 'Calculus Weekly Quiz', url: 'https://gateoverflow.in/exam/659/go-classes-2025-weekly-quiz-21-calculus' },
    ],
  },
  {
    subject: 'General Aptitude',
    youtube: [
      { label: 'Resources, Short Notes & Topic List', url: 'https://youtu.be/IADuDzccEOI?si=nNrS9v50ORGVxLgN' },
    ],
    textbooks: [],
    pyqs: 'https://github.com/GATEOverflow/GO-PDFs/releases/tag/gatecse-2025',
    freeTests: [
      { label: 'GA Monthly Quiz 1', url: 'https://gateoverflow.in/exam/610/go-classes-2025-monthly-quiz-1-general-aptitude' },
      { label: 'GA Monthly Quiz 2', url: 'https://gateoverflow.in/exam/631/go-classes-cs-da-2025-monthly-quiz-2-general-aptitude' },
      { label: 'GO 2017 Aptitude 1', url: 'https://gateoverflow.in/exam/36/go2017-aptitude-1' },
    ],
  },
];

export const FREE_MOCK_PAPERS = [
  { label: 'GO-17 Mock 1', url: 'https://gateoverflow.in/exam/70/go-17-mock-1' },
  { label: 'GO-17 Mock 2', url: 'https://gateoverflow.in/exam/73/go-17-mock-2' },
  { label: 'GO-17 Mock 3', url: 'https://gateoverflow.in/exam/74/go-17-mock-3' },
  { label: 'GO-18 Mock 4', url: 'https://gateoverflow.in/exam/79/go-18-mock-4' },
  { label: 'GATE CSE 2024 Set 1', url: 'https://gateoverflow.in/exam/594/gate-cse-2024-set-1-original-paper' },
  { label: 'GATE CSE 2024 Set 2', url: 'https://gateoverflow.in/exam/595/gate-cse-2024-set-2-original-paper' },
  { label: 'GATE CSE 2023 Original', url: 'https://gateoverflow.in/exam/430/gate-cse-2023-original-paper' },
  { label: 'GATE CSE 2022', url: 'https://gateoverflow.in/exam/298/gate-cse-2022' },
  { label: 'GATE 2021 Set 1', url: 'https://gateoverflow.in/exam/263/gate-2021' },
  { label: 'GATE 2021 Set 2', url: 'https://gateoverflow.in/exam/264/gate-cse-2021-set-2' },
  { label: 'GATE CSE 2020', url: 'https://gateoverflow.in/exam/218/gate-cse-2020' },
  { label: 'GATE 2019', url: 'https://gateoverflow.in/exam/141/gate2019' },
];

export const NOTES_REPOS = [
  { label: 'GATE & CSE Resources for Students (Full GitHub Repo)', url: 'https://github.com/baquer/GATE-and-CSE-Resources-for-Students' },
  { label: 'Notes from Standard Books (Google Drive)', url: 'https://drive.google.com/drive/folders/1oGCYictHLqXE1skdkJ8PnaefBnLrRXwG' },
  { label: 'Ankur Gupta Handwritten Notes — Compiler Design (GitHub)', url: 'https://github.com/baquer/GATE-and-CSE-Resources-for-Students/blob/master/AnkurGuptaNotes/CompilerDesign.pdf' },
  { label: 'Short Notes & Important Questions (Video)', url: 'https://youtu.be/9HAxjug36wA?si=IkgiP3lGFiZYKAl7' },
];

export const OFFICIAL_PYQ_PAPERS = [
  {
    id: 'gate-2023-cs',
    year: 2023,
    title: 'GATE 2023 CS (Shift 1)',
    institute: 'IIT Kanpur',
    stats: '65 Questions • 100 Marks',
    included: ['Complete Question Paper', 'Official Answer Key', 'Step-by-Step Solutions'],
    portalUrl: 'https://gate.iitk.ac.in/',
  },
  {
    id: 'gate-2024-cs1',
    year: 2024,
    title: 'GATE 2024 CS1 (Set 1)',
    institute: 'IISc Bengaluru',
    stats: '65 Questions • 100 Marks',
    included: ['Question Paper', 'Final Answer Key', 'Step-by-Step Solutions'],
    portalUrl: 'https://gate2024.iisc.ac.in/',
  },
  {
    id: 'gate-2024-cs2',
    year: 2024,
    title: 'GATE 2024 CS2 (Set 2)',
    institute: 'IISc Bengaluru',
    stats: '65 Questions • 100 Marks',
    included: ['Question Paper', 'Final Answer Key', 'Step-by-Step Solutions'],
    portalUrl: 'https://gate2024.iisc.ac.in/',
  },
];
