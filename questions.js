export const TEST_CONFIG = {
  totalDurationSeconds: 50 * 60,
  numPrepDurationSeconds: 20 * 60,
  absPrepDurationSeconds: 25 * 60,
  allowPause: false,
  allowJump: false,
  sections: {
    verbal: {
      id: "verbal",
      number: 1,
      title: "Verbal Reasoning",
      subtitle: "Evaluate each statement strictly from the passage provided.",
    },
    numerical: {
      id: "numerical",
      number: 2,
      title: "Numerical Reasoning",
      subtitle: "Analyze the figures and select the accurate calculation.",
    },
    abstract: {
      id: "abstract",
      number: 3,
      title: "Abstract Reasoning",
      subtitle: "Identify the underlying visual pattern or sequence rule.",
    },
  },
};

export const TEST_QUESTION_BANKS = {
  "1": [
    {
      "id": "t1_v1",
      "section": "verbal",
      "passage": "Although it was discovered in the 19th century that birds were closely related to dinosaurs, the current scientific consensus is that birds were, and always have been dinosaurs themselves. Fossil evidence demonstrates similarities between birds and other feathered dinosaurs, including hollow bones, nest building and similar brooding behaviours. Although the dinosaurian lineage of birds is largely undisputed, the evolution of powered flight in birds is still debated. Two theories of flight in birds are the \"ground-up\" theory, and the \"trees-down\" theory. Ground-up theorists suggest birds evolved powered flight from ground dwelling dinosaurs, and trees-down theorists suggest birds evolved from tree dwelling, gliding dinosaurs. Further research is required to conclusively verify the process in which birds evolved powered flight.",
      "question": "The \"ground-up\" and \"trees-down\" theories are the only theories explaining flight in birds.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "Cannot say",
      "explanation": "Although both theories are stated to be theories of flight in birds, they are not stated to be the only two theories."
    },
    {
      "id": "t1_v2",
      "section": "verbal",
      "passage": "Although it was discovered in the 19th century that birds were closely related to dinosaurs, the current scientific consensus is that birds were, and always have been dinosaurs themselves. Fossil evidence demonstrates similarities between birds and other feathered dinosaurs, including hollow bones, nest building and similar brooding behaviours. Although the dinosaurian lineage of birds is largely undisputed, the evolution of powered flight in birds is still debated. Two theories of flight in birds are the \"ground-up\" theory, and the \"trees-down\" theory. Ground-up theorists suggest birds evolved powered flight from ground dwelling dinosaurs, and trees-down theorists suggest birds evolved from tree dwelling, gliding dinosaurs. Further research is required to conclusively verify the process in which birds evolved powered flight.",
      "question": "All dinosaurs had hollow bones.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "Cannot say",
      "explanation": "The passage states that birds and other feathered dinosaurs had hollow bones, not all dinosaurs."
    },
    {
      "id": "t1_v3",
      "section": "verbal",
      "passage": "Although it was discovered in the 19th century that birds were closely related to dinosaurs, the current scientific consensus is that birds were, and always have been dinosaurs themselves. Fossil evidence demonstrates similarities between birds and other feathered dinosaurs, including hollow bones, nest building and similar brooding behaviours. Although the dinosaurian lineage of birds is largely undisputed, the evolution of powered flight in birds is still debated. Two theories of flight in birds are the \"ground-up\" theory, and the \"trees-down\" theory. Ground-up theorists suggest birds evolved powered flight from ground dwelling dinosaurs, and trees-down theorists suggest birds evolved from tree dwelling, gliding dinosaurs. Further research is required to conclusively verify the process in which birds evolved powered flight.",
      "question": "There is no scientific consensus regarding how birds evolved powered flight.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "True",
      "explanation": "The passage states the evolution of powered flight is still debated and requires further research."
    },
    {
      "id": "t1_v4",
      "section": "verbal",
      "passage": "Although it was discovered in the 19th century that birds were closely related to dinosaurs, the current scientific consensus is that birds were, and always have been dinosaurs themselves. Fossil evidence demonstrates similarities between birds and other feathered dinosaurs, including hollow bones, nest building and similar brooding behaviours. Although the dinosaurian lineage of birds is largely undisputed, the evolution of powered flight in birds is still debated. Two theories of flight in birds are the \"ground-up\" theory, and the \"trees-down\" theory. Ground-up theorists suggest birds evolved powered flight from ground dwelling dinosaurs, and trees-down theorists suggest birds evolved from tree dwelling, gliding dinosaurs. Further research is required to conclusively verify the process in which birds evolved powered flight.",
      "question": "The dinosaurian origins of birds is widely rejected.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "False",
      "explanation": "The passage states that the dinosaurian lineage of birds is largely undisputed."
    },
    {
      "id": "t1_v5",
      "section": "verbal",
      "passage": "A feral cat is a domestic cat that was raised in the wild, without having experienced significant human contact. Feral cats differ from stray cats, in that strays were previously pets which became nomadic. Unlike strays, feral cats initially show hostility towards humans, particularly upon first contact. Feral cats may become invasive to ecosystems, particularly on insular islands, resulting in a decline in biodiversity. Non-indigenous feral cats often have few natural predators, and prey on local species unaccustomed to defending against cats. Ground nesting birds, small native mammals and even amphibian species are often impacted by invasive populations of feral cats, and have led to extinctions of these species in some cases.",
      "question": "Both stray and feral cats exhibit hostility when first encountering humans.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "False",
      "explanation": "The passage explicitly contrasts feral cats with strays: 'Unlike strays, feral cats initially show hostility towards humans'."
    },
    {
      "id": "t1_v6",
      "section": "verbal",
      "passage": "A feral cat is a domestic cat that was raised in the wild, without having experienced significant human contact. Feral cats differ from stray cats, in that strays were previously pets which became nomadic. Unlike strays, feral cats initially show hostility towards humans, particularly upon first contact. Feral cats may become invasive to ecosystems, particularly on insular islands, resulting in a decline in biodiversity. Non-indigenous feral cats often have few natural predators, and prey on local species unaccustomed to defending against cats. Ground nesting birds, small native mammals and even amphibian species are often impacted by invasive populations of feral cats, and have led to extinctions of these species in some cases.",
      "question": "Biodiversity can be affected by feral cat populations.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "True",
      "explanation": "Feral cats can become invasive, resulting in a decline in biodiversity."
    },
    {
      "id": "t1_v7",
      "section": "verbal",
      "passage": "A feral cat is a domestic cat that was raised in the wild, without having experienced significant human contact. Feral cats differ from stray cats, in that strays were previously pets which became nomadic. Unlike strays, feral cats initially show hostility towards humans, particularly upon first contact. Feral cats may become invasive to ecosystems, particularly on insular islands, resulting in a decline in biodiversity. Non-indigenous feral cats often have few natural predators, and prey on local species unaccustomed to defending against cats. Ground nesting birds, small native mammals and even amphibian species are often impacted by invasive populations of feral cats, and have led to extinctions of these species in some cases.",
      "question": "Feral cats are rarely preyed upon.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "Cannot say",
      "explanation": "Having few natural predators when non-indigenous does not mean all feral cats are rarely preyed upon."
    },
    {
      "id": "t1_v8",
      "section": "verbal",
      "passage": "A feral cat is a domestic cat that was raised in the wild, without having experienced significant human contact. Feral cats differ from stray cats, in that strays were previously pets which became nomadic. Unlike strays, feral cats initially show hostility towards humans, particularly upon first contact. Feral cats may become invasive to ecosystems, particularly on insular islands, resulting in a decline in biodiversity. Non-indigenous feral cats often have few natural predators, and prey on local species unaccustomed to defending against cats. Ground nesting birds, small native mammals and even amphibian species are often impacted by invasive populations of feral cats, and have led to extinctions of these species in some cases.",
      "question": "Domestic cats can be raised in the wild.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "True",
      "explanation": "The opening sentence defines a feral cat as a domestic cat raised in the wild."
    },
    {
      "id": "t1_n1",
      "section": "numerical",
      "tableData": {
        "caption": "Calewall Casino Revenue (£100,000s) & Attendance (100,000s)",
        "headers": [
          "Category",
          "2006",
          "2007",
          "2008",
          "2009"
        ],
        "rows": [
          [
            "Slot machines (£100k)",
            "1.3",
            "1.4",
            "1.8",
            "1.5"
          ],
          [
            "Roulette (£100k)",
            "0.8",
            "0.6",
            "0.6",
            "0.7"
          ],
          [
            "Other table games (£100k)",
            "4.4",
            "4.2",
            "4.5",
            "4.8"
          ],
          [
            "Attendance (100k people)",
            "14.6",
            "15.2",
            "15.8",
            "16.1"
          ]
        ]
      },
      "question": "How much did the combined revenue from Slot machines and Roulette differ from that of Other table games between 2006–2009 inclusive (in £millions)?",
      "options": [
        "0.9",
        "9.0",
        "9.2",
        "0.92",
        "None of these"
      ],
      "answer": "0.92",
      "explanation": "Slot machines (6.0) + Roulette (2.7) = 8.7 (£100k). Other table games = 17.9 (£100k). Difference = 9.2 (£100k) = £0.92 million."
    },
    {
      "id": "t1_n2",
      "section": "numerical",
      "tableData": {
        "caption": "Calewall Casino Revenue (£100,000s) & Attendance (100,000s)",
        "headers": [
          "Category",
          "2006",
          "2007",
          "2008",
          "2009"
        ],
        "rows": [
          [
            "Slot machines (£100k)",
            "1.3",
            "1.4",
            "1.8",
            "1.5"
          ],
          [
            "Roulette (£100k)",
            "0.8",
            "0.6",
            "0.6",
            "0.7"
          ],
          [
            "Other table games (£100k)",
            "4.4",
            "4.2",
            "4.5",
            "4.8"
          ],
          [
            "Attendance (100k people)",
            "14.6",
            "15.2",
            "15.8",
            "16.1"
          ]
        ]
      },
      "question": "What was the average amount gambled on Slot machines in 2007 by each individual who attended Calewall casino?",
      "options": [
        "£90.00",
        "£9.00",
        "£0.90",
        "£900.00",
        "£0.09"
      ],
      "answer": "£0.09",
      "explanation": "£140,000 / 1,520,000 people ≈ £0.09 per person."
    },
    {
      "id": "t1_n3",
      "section": "numerical",
      "tableData": {
        "caption": "Calewall Casino Revenue (£100,000s) & Attendance (100,000s)",
        "headers": [
          "Category",
          "2006",
          "2007",
          "2008",
          "2009"
        ],
        "rows": [
          [
            "Slot machines (£100k)",
            "1.3",
            "1.4",
            "1.8",
            "1.5"
          ],
          [
            "Roulette (£100k)",
            "0.8",
            "0.6",
            "0.6",
            "0.7"
          ],
          [
            "Other table games (£100k)",
            "4.4",
            "4.2",
            "4.5",
            "4.8"
          ],
          [
            "Attendance (100k people)",
            "14.6",
            "15.2",
            "15.8",
            "16.1"
          ]
        ]
      },
      "question": "There is a £15 entrance fee for each person gambling at Calewall casino. In which year, or years, was the entrance fee revenue less than £23 million?",
      "options": [
        "2006, 2007",
        "2007, 2008",
        "2007",
        "2006",
        "None of these"
      ],
      "answer": "2006, 2007",
      "explanation": "2006: 1.46M × £15 = £21.9M (< £23M). 2007: 1.52M × £15 = £22.8M (< £23M)."
    },
    {
      "id": "t1_n4",
      "section": "numerical",
      "tableData": {
        "caption": "Calewall Casino Revenue (£100,000s) & Attendance (100,000s)",
        "headers": [
          "Category",
          "2006",
          "2007",
          "2008",
          "2009"
        ],
        "rows": [
          [
            "Slot machines (£100k)",
            "1.3",
            "1.4",
            "1.8",
            "1.5"
          ],
          [
            "Roulette (£100k)",
            "0.8",
            "0.6",
            "0.6",
            "0.7"
          ],
          [
            "Other table games (£100k)",
            "4.4",
            "4.2",
            "4.5",
            "4.8"
          ],
          [
            "Attendance (100k people)",
            "14.6",
            "15.2",
            "15.8",
            "16.1"
          ]
        ]
      },
      "question": "What percentage of total gaming revenue in 2008 came from Slot machines (to 1 decimal place)?",
      "options": [
        "26.1%",
        "24.5%",
        "28.3%",
        "21.8%",
        "25.0%"
      ],
      "answer": "26.1%",
      "explanation": "2008 total = 1.8 + 0.6 + 4.5 = 6.9. Slot share = 1.8 / 6.9 = 26.09% ≈ 26.1%."
    },
    {
      "id": "t1_a1",
      "section": "abstract",
      "patternPrompt": "Sequence: [ ▲ ] → [ ▲▲ ] → [ ▲▲▲ ] → [ ? ]",
      "question": "Which figure logically completes the sequence?",
      "options": [
        "[ ▲▲▲▲ ]",
        "[ ▲▲ ]",
        "[ ▼▼▼▼ ]",
        "[ ▲ ]"
      ],
      "answer": "[ ▲▲▲▲ ]",
      "explanation": "Each step adds one upright triangle (+1)."
    },
    {
      "id": "t1_a2",
      "section": "abstract",
      "patternPrompt": "Clockwise Rotation (90° per step): [ ⬆ ] → [ ➡ ] → [ ⬇ ] → [ ? ]",
      "question": "Which arrow completes the rotation series?",
      "options": [
        "[ ⬅ ]",
        "[ ⬆ ]",
        "[ ↗ ]",
        "[ ⬇ ]"
      ],
      "answer": "[ ⬅ ]",
      "explanation": "Rotating 90° clockwise from Down (⬇) points Left (⬅)."
    },
    {
      "id": "t1_a3",
      "section": "abstract",
      "patternPrompt": "Alternating Shading & Sides: [ ○ ] → [ ● ] → [ △ ] → [ ▲ ] → [ □ ] → [ ? ]",
      "question": "Which shape continues the alternating rule?",
      "options": [
        "[ ■ ]",
        "[ ○ ]",
        "[ ▲ ]",
        "[ ◇ ]"
      ],
      "answer": "[ ■ ]",
      "explanation": "Shapes increase sides (circle, triangle, square) in unshaded/shaded pairs."
    },
    {
      "id": "t1_a4",
      "section": "abstract",
      "patternPrompt": "45° Clockwise Step: [ ↑ ] → [ ↗ ] → [ → ] → [ ↘ ] → [ ? ]",
      "question": "Which arrow comes next in the sequence?",
      "options": [
        "[ ↓ ]",
        "[ ↙ ]",
        "[ ← ]",
        "[ ↑ ]"
      ],
      "answer": "[ ↓ ]",
      "explanation": "Each step rotates 45° clockwise; 45° clockwise from ↘ is ↓."
    }
  ],
  "2": [
    {
      "id": "t2_v1",
      "section": "verbal",
      "passage": "Work-related stress is one of the biggest causes of sick leave in the UK. If you've noticed you always seem to be rushing about, or miss meal breaks, take work home or don't have enough time for relaxation, seeing your family or for exercise, then you may well find yourself under stress, especially at work. There is often no single cause of work-related stress, but it can be caused by poor working conditions, long hours, relationship problems with colleagues, or lack of job security. Stress is often the result of a combination of these factors that builds up over time. Work-related stress can result in both physical problems such as headaches, muscular tension, back or neck pain, tiredness, digestive problems and sweating; or emotional problems, such as a lower sex drive, feelings of inadequacy, irritability and lack of concentration. According to recent surveys, one in six of the UK working population said their job is very stressful, and thirty percent of men said that the demands of their job interfere with their private lives.",
      "question": "Stress at work is often caused by relationship problems with your partner.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "Cannot say",
      "explanation": "The passage only mentions relationship problems with colleagues, not partners."
    },
    {
      "id": "t2_v2",
      "section": "verbal",
      "passage": "Work-related stress is one of the biggest causes of sick leave in the UK. If you've noticed you always seem to be rushing about, or miss meal breaks, take work home or don't have enough time for relaxation, seeing your family or for exercise, then you may well find yourself under stress, especially at work. There is often no single cause of work-related stress, but it can be caused by poor working conditions, long hours, relationship problems with colleagues, or lack of job security. Stress is often the result of a combination of these factors that builds up over time. Work-related stress can result in both physical problems such as headaches, muscular tension, back or neck pain, tiredness, digestive problems and sweating; or emotional problems, such as a lower sex drive, feelings of inadequacy, irritability and lack of concentration. According to recent surveys, one in six of the UK working population said their job is very stressful, and thirty percent of men said that the demands of their job interfere with their private lives.",
      "question": "Work-related stress can result in tiredness and a lack of concentration.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "True",
      "explanation": "Tiredness is listed under physical problems and lack of concentration under emotional problems."
    },
    {
      "id": "t2_v3",
      "section": "verbal",
      "passage": "Work-related stress is one of the biggest causes of sick leave in the UK. If you've noticed you always seem to be rushing about, or miss meal breaks, take work home or don't have enough time for relaxation, seeing your family or for exercise, then you may well find yourself under stress, especially at work. There is often no single cause of work-related stress, but it can be caused by poor working conditions, long hours, relationship problems with colleagues, or lack of job security. Stress is often the result of a combination of these factors that builds up over time. Work-related stress can result in both physical problems such as headaches, muscular tension, back or neck pain, tiredness, digestive problems and sweating; or emotional problems, such as a lower sex drive, feelings of inadequacy, irritability and lack of concentration. According to recent surveys, one in six of the UK working population said their job is very stressful, and thirty percent of men said that the demands of their job interfere with their private lives.",
      "question": "One in six working men say their job is very stressful.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "Cannot say",
      "explanation": "The one in six figure applies to the UK working population overall, not specifically men."
    },
    {
      "id": "t2_v4",
      "section": "verbal",
      "passage": "Work-related stress is one of the biggest causes of sick leave in the UK. If you've noticed you always seem to be rushing about, or miss meal breaks, take work home or don't have enough time for relaxation, seeing your family or for exercise, then you may well find yourself under stress, especially at work. There is often no single cause of work-related stress, but it can be caused by poor working conditions, long hours, relationship problems with colleagues, or lack of job security. Stress is often the result of a combination of these factors that builds up over time. Work-related stress can result in both physical problems such as headaches, muscular tension, back or neck pain, tiredness, digestive problems and sweating; or emotional problems, such as a lower sex drive, feelings of inadequacy, irritability and lack of concentration. According to recent surveys, one in six of the UK working population said their job is very stressful, and thirty percent of men said that the demands of their job interfere with their private lives.",
      "question": "If you spend more time with your family, you will not suffer from stress.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "Cannot say",
      "explanation": "Not having enough time with family can contribute to stress, but spending more time does not guarantee immunity from stress."
    },
    {
      "id": "t2_v5",
      "section": "verbal",
      "passage": "For many years the hunt has been on to find an effective way to treat cancerous tumours using physical rather than chemical means. That hunt may now be over with the latest breakthrough made by Dr Jennifer West at Rice University in Houston, Texas. West has done tests on animals using a non-chemical procedure known as Photothermal Ablation. She injected millions of nanoparticles, which can absorb infrared light, into the animals' bloodstreams. These particles go straight to the tumours because, unlike healthy tissue, tumours have abnormal blood capillaries that will let them through. A few hours later an optical fibre is inserted into the tumour and a blast of infrared light is passed down the fibre, which heats the particles and effectively cooks the tumour.",
      "question": "Photothermal Ablation is the latest breakthrough in chemical treatment for cancer.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "False",
      "explanation": "The passage describes Photothermal Ablation as a 'non-chemical procedure'."
    },
    {
      "id": "t2_v6",
      "section": "verbal",
      "passage": "For many years the hunt has been on to find an effective way to treat cancerous tumours using physical rather than chemical means. That hunt may now be over with the latest breakthrough made by Dr Jennifer West at Rice University in Houston, Texas. West has done tests on animals using a non-chemical procedure known as Photothermal Ablation. She injected millions of nanoparticles, which can absorb infrared light, into the animals' bloodstreams. These particles go straight to the tumours because, unlike healthy tissue, tumours have abnormal blood capillaries that will let them through. A few hours later an optical fibre is inserted into the tumour and a blast of infrared light is passed down the fibre, which heats the particles and effectively cooks the tumour.",
      "question": "Nanoparticles are objects whose dimensions are measured in nanometres, or billionths of a metre.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "Cannot say",
      "explanation": "The dimensions of nanoparticles are not stated in the passage."
    },
    {
      "id": "t2_v7",
      "section": "verbal",
      "passage": "For many years the hunt has been on to find an effective way to treat cancerous tumours using physical rather than chemical means. That hunt may now be over with the latest breakthrough made by Dr Jennifer West at Rice University in Houston, Texas. West has done tests on animals using a non-chemical procedure known as Photothermal Ablation. She injected millions of nanoparticles, which can absorb infrared light, into the animals' bloodstreams. These particles go straight to the tumours because, unlike healthy tissue, tumours have abnormal blood capillaries that will let them through. A few hours later an optical fibre is inserted into the tumour and a blast of infrared light is passed down the fibre, which heats the particles and effectively cooks the tumour.",
      "question": "Nanoparticles can absorb infrared light.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "True",
      "explanation": "The passage explicitly states 'nanoparticles, which can absorb infrared light'."
    },
    {
      "id": "t2_v8",
      "section": "verbal",
      "passage": "O3b Networks (O3b being short for the other three billion who lack internet access) is a company in Jersey set up by Greg Wyler, former owner of Rwanda's national telephone company. His company intends to provide cheap, high-speed internet access to remote areas in developing countries, which up to now has been the reserve of developed countries. Mr Wyler plans to charge $500 per megabit per month, compared with the $4,000 charged by existing companies. Mr Wyler has so far raised €40m from investors, but this seems like a risky investment, especially as billions were lost on similar projects in the past. So why are people investing in the hope of finding customers in the world's poorest regions? The reason is that previous projects were over-ambitious and set out to provide global coverage, whereas O3b's project is far more modest in its optimism and its services will be available only to a 100km wide corridor around the equator, which happens to cover most developing countries. It will initially use just five satellites circling 8,000km above the equator and further expansion will be determined by customer appetite.",
      "question": "Greg Wyler had a background in telecoms.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "True",
      "explanation": "He is described as the former owner of Rwanda's national telephone company."
    },
    {
      "id": "t2_n1",
      "section": "numerical",
      "tableData": {
        "caption": "2009 R&D Expenditure Breakdown (£thousands)",
        "headers": [
          "Department",
          "2009 Spend (£k)",
          "2010 Projected Change"
        ],
        "rows": [
          [
            "Biotech Research",
            "425.9",
            "+2.0%"
          ],
          [
            "Materials Lab",
            "672.8",
            "+1.5%"
          ],
          [
            "Software Systems",
            "215.5",
            "+3.0%"
          ],
          [
            "Clean Energy",
            "1056.0",
            "+0.8%"
          ],
          [
            "Logistics & QA",
            "156.4",
            "-1.0%"
          ]
        ]
      },
      "question": "What was the total R&D spend across all five departments in 2009?",
      "options": [
        "£2,526,600",
        "£2,483,400",
        "£2,513,200",
        "£2,370,200",
        "£2,610,000"
      ],
      "answer": "£2,526,600",
      "explanation": "425.9 + 672.8 + 215.5 + 1056.0 + 156.4 = 2,526.6 (£thousands) = £2,526,600."
    },
    {
      "id": "t2_n2",
      "section": "numerical",
      "tableData": {
        "caption": "2009 R&D Expenditure Breakdown (£thousands)",
        "headers": [
          "Department",
          "2009 Spend (£k)",
          "2010 Projected Change"
        ],
        "rows": [
          [
            "Biotech Research",
            "425.9",
            "+2.0%"
          ],
          [
            "Materials Lab",
            "672.8",
            "+1.5%"
          ],
          [
            "Software Systems",
            "215.5",
            "+3.0%"
          ],
          [
            "Clean Energy",
            "1056.0",
            "+0.8%"
          ],
          [
            "Logistics & QA",
            "156.4",
            "-1.0%"
          ]
        ]
      },
      "question": "If R&D overheads in 2009 were 12% of total spend (£2,526,600), how much remained after overheads?",
      "options": [
        "£2,223,408",
        "£303,192",
        "£2,211,915",
        "£2,198,400",
        "£2,250,000"
      ],
      "answer": "£2,223,408",
      "explanation": "88% of £2,526,600 = £2,223,408."
    },
    {
      "id": "t2_n3",
      "section": "numerical",
      "tableData": {
        "caption": "2009 R&D Expenditure Breakdown (£thousands)",
        "headers": [
          "Department",
          "2009 Spend (£k)",
          "2010 Projected Change"
        ],
        "rows": [
          [
            "Biotech Research",
            "425.9",
            "+2.0%"
          ],
          [
            "Materials Lab",
            "672.8",
            "+1.5%"
          ],
          [
            "Software Systems",
            "215.5",
            "+3.0%"
          ],
          [
            "Clean Energy",
            "1056.0",
            "+0.8%"
          ],
          [
            "Logistics & QA",
            "156.4",
            "-1.0%"
          ]
        ]
      },
      "question": "What is the projected 2010 spend for Software Systems (to the nearest £100)?",
      "options": [
        "£222,000",
        "£221,500",
        "£218,500",
        "£220,000",
        "£223,200"
      ],
      "answer": "£222,000",
      "explanation": "£215,500 × 1.03 = £221,965 ≈ £222,000."
    },
    {
      "id": "t2_n4",
      "section": "numerical",
      "tableData": {
        "caption": "2009 R&D Expenditure Breakdown (£thousands)",
        "headers": [
          "Department",
          "2009 Spend (£k)",
          "2010 Projected Change"
        ],
        "rows": [
          [
            "Biotech Research",
            "425.9",
            "+2.0%"
          ],
          [
            "Materials Lab",
            "672.8",
            "+1.5%"
          ],
          [
            "Software Systems",
            "215.5",
            "+3.0%"
          ],
          [
            "Clean Energy",
            "1056.0",
            "+0.8%"
          ],
          [
            "Logistics & QA",
            "156.4",
            "-1.0%"
          ]
        ]
      },
      "question": "What is the ratio of Clean Energy spend to Biotech Research spend in 2009 (to 2 decimal places)?",
      "options": [
        "2.48 : 1",
        "2.15 : 1",
        "1.57 : 1",
        "3.12 : 1",
        "2.62 : 1"
      ],
      "answer": "2.48 : 1",
      "explanation": "1056.0 / 425.9 = 2.479 ≈ 2.48 : 1."
    },
    {
      "id": "t2_a1",
      "section": "abstract",
      "patternPrompt": "Subtraction Matrix: [ ■■■■ ] − [ ■■ ] = [ □□ ]   |   [ ■■■■■ ] − [ ■■ ] = [ ? ]",
      "question": "Applying the same horizontal rule, which block completes the second row?",
      "options": [
        "[ □□□ ]",
        "[ ■■■ ]",
        "[ □□ ]",
        "[ ■■■■■ ]"
      ],
      "answer": "[ □□□ ]",
      "explanation": "Subtracting the second count from the first leaves unshaded squares (5 − 2 = 3 unshaded)."
    },
    {
      "id": "t2_a2",
      "section": "abstract",
      "patternPrompt": "Inner/Outer Swap: [ (■) ] → [ [●] ] → [ (▲) ] → [ ? ]",
      "question": "Which pair follows the alternating bracket and inner-shape rule?",
      "options": [
        "[ [◆] ]",
        "[ (●) ]",
        "[ [■] ]",
        "[ (□) ]"
      ],
      "answer": "[ [◆] ]",
      "explanation": "Outer brackets alternate ( ) and [ ], while inner shaded shapes gain 1 side per step (4→circle/0→3→4 diamond)."
    },
    {
      "id": "t2_a3",
      "section": "abstract",
      "patternPrompt": "Count Conservation (6 shapes per box): [ ■ ●●●●● ] → [ □ ●●●● ] → [ ■ ●●● ] → [ ? ]",
      "question": "If a black square requires an odd number of circles and a white square requires an even number, which box is valid?",
      "options": [
        "[ □ ●● ]",
        "[ ■ ●● ]",
        "[ □ ●●● ]",
        "[ ■ ●●●● ]"
      ],
      "answer": "[ □ ●● ]",
      "explanation": "White square pairs with an even number of circles (2), continuing the −1 circle progression."
    },
    {
      "id": "t2_a4",
      "section": "abstract",
      "patternPrompt": "Grid Row Rule: Row 1: [ ○ | ⊗ | ● ]   Row 2: [ △ | ▲ | ◬ ]   Row 3: [ □ | ■ | ? ]",
      "question": "Each row contains one plain, one shaded, and one crossed/patterned shape. Which completes Row 3?",
      "options": [
        "[ ⊞ ]",
        "[ □ ]",
        "[ ■ ]",
        "[ ○ ]"
      ],
      "answer": "[ ⊞ ]",
      "explanation": "Row 3 already has plain (□) and shaded (■), so it needs the patterned square (⊞)."
    }
  ],
  "3": [
    {
      "id": "t3_v1",
      "section": "verbal",
      "passage": "A common difficulty faced by business managers is when the behaviour of a team-member conflicts with established desirable practice. How does a good leader handle such an issue? One effective angle is to lead by example: instead of waiting for a problem to develop, take a proactive approach in heading it off with reference to clearly laid out guidelines. If a problematic situation does develop, controlling it can be made simpler by invoking existing values from a mission statement which has been set out in advance. A good team will always put the needs of the organisation first.\n\nTaking such an approach gives the team a sense of personal involvement which encourages them to feel part of the organisation's mission, internalising the needs of the group rather than feeling a sense of externally imposed obligation. It provides team members with a greater sense of personal control, the sense that they have contributed individually, and by choice, to the well-being of their organisation.\n\nTo achieve this, a manager must have a good understanding of the way individual people communicate – a flexible approach is essential, using real-life practical examples relevant to each team-member's particular experience.",
      "question": "Leading by example is an effective approach in dealing with problematic behaviour from employees.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "True",
      "explanation": "The passage states that when behaviour conflicts with desirable practice, 'one effective angle is to lead by example'."
    },
    {
      "id": "t3_v2",
      "section": "verbal",
      "passage": "A common difficulty faced by business managers is when the behaviour of a team-member conflicts with established desirable practice. How does a good leader handle such an issue? One effective angle is to lead by example: instead of waiting for a problem to develop, take a proactive approach in heading it off with reference to clearly laid out guidelines. If a problematic situation does develop, controlling it can be made simpler by invoking existing values from a mission statement which has been set out in advance. A good team will always put the needs of the organisation first.\n\nTaking such an approach gives the team a sense of personal involvement which encourages them to feel part of the organisation's mission, internalising the needs of the group rather than feeling a sense of externally imposed obligation. It provides team members with a greater sense of personal control, the sense that they have contributed individually, and by choice, to the well-being of their organisation.\n\nTo achieve this, a manager must have a good understanding of the way individual people communicate – a flexible approach is essential, using real-life practical examples relevant to each team-member's particular experience.",
      "question": "A manager who understands how people communicate is able to take a flexible approach in dealing with problems.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "Cannot say",
      "explanation": "Both understanding communication and being flexible are recommended, but one is not stated to cause the other."
    },
    {
      "id": "t3_v3",
      "section": "verbal",
      "passage": "A common difficulty faced by business managers is when the behaviour of a team-member conflicts with established desirable practice. How does a good leader handle such an issue? One effective angle is to lead by example: instead of waiting for a problem to develop, take a proactive approach in heading it off with reference to clearly laid out guidelines. If a problematic situation does develop, controlling it can be made simpler by invoking existing values from a mission statement which has been set out in advance. A good team will always put the needs of the organisation first.\n\nTaking such an approach gives the team a sense of personal involvement which encourages them to feel part of the organisation's mission, internalising the needs of the group rather than feeling a sense of externally imposed obligation. It provides team members with a greater sense of personal control, the sense that they have contributed individually, and by choice, to the well-being of their organisation.\n\nTo achieve this, a manager must have a good understanding of the way individual people communicate – a flexible approach is essential, using real-life practical examples relevant to each team-member's particular experience.",
      "question": "In a good team, the needs of the organisation are secondary to the needs of the individual.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "False",
      "explanation": "The passage explicitly states: 'A good team will always put the needs of the organisation first.'"
    },
    {
      "id": "t3_v4",
      "section": "verbal",
      "passage": "An effective PR campaign requires precise, clear communication between the client and PR officer. The client should disclose detailed information to the PR officer, including the company's history, goals, and current business plan. It is especially important to disclose any potentially problematic issues. The company should be prepared to dedicate the necessary time and resources of its senior management, as well as sufficient finances, to the campaign.\n\nThe perfect PR message will be consistent, with each new approach reinforcing the key objectives of the company. If new developments do arise, the PR officer should be fully briefed as soon as possible. It is essential to keep to a clear schedule, leaving adequate time available for approval of copy. Seizing opportunities when they arise is key to the success of the campaign.",
      "question": "The best approach to PR is to be flexible, regularly changing the company's goals to keep the public interested.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "False",
      "explanation": "The passage states the perfect PR message will be consistent, reinforcing the key objectives."
    },
    {
      "id": "t3_v5",
      "section": "verbal",
      "passage": "An effective PR campaign requires precise, clear communication between the client and PR officer. The client should disclose detailed information to the PR officer, including the company's history, goals, and current business plan. It is especially important to disclose any potentially problematic issues. The company should be prepared to dedicate the necessary time and resources of its senior management, as well as sufficient finances, to the campaign.\n\nThe perfect PR message will be consistent, with each new approach reinforcing the key objectives of the company. If new developments do arise, the PR officer should be fully briefed as soon as possible. It is essential to keep to a clear schedule, leaving adequate time available for approval of copy. Seizing opportunities when they arise is key to the success of the campaign.",
      "question": "Not disclosing a full company history to the PR officer will result in a failed campaign.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "Cannot say",
      "explanation": "Disclosing company history is advised, but the passage does not state non-disclosure guarantees failure."
    },
    {
      "id": "t3_v6",
      "section": "verbal",
      "passage": "An effective PR campaign requires precise, clear communication between the client and PR officer. The client should disclose detailed information to the PR officer, including the company's history, goals, and current business plan. It is especially important to disclose any potentially problematic issues. The company should be prepared to dedicate the necessary time and resources of its senior management, as well as sufficient finances, to the campaign.\n\nThe perfect PR message will be consistent, with each new approach reinforcing the key objectives of the company. If new developments do arise, the PR officer should be fully briefed as soon as possible. It is essential to keep to a clear schedule, leaving adequate time available for approval of copy. Seizing opportunities when they arise is key to the success of the campaign.",
      "question": "It is recommended to wait before taking advantage of any new opportunities, to make certain they would be of benefit to the campaign.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "False",
      "explanation": "The passage states: 'Seizing opportunities when they arise is key to the success of the campaign.'"
    },
    {
      "id": "t3_v7",
      "section": "verbal",
      "passage": "The secret to success in business is entrepreneurial spirit at all levels of the company. Employees who are identified as entrepreneurs in their own right are more motivated – their own financial success becomes integrated with the company's. Those who are oriented towards personal entrepreneurship will work long hours to develop their own tried-and-tested business practices and strategies, contributing as willing partners to the achievements of the company as a whole.\n\nOrientation and value-formation training can induce this kind of thinking in new staff recruits, inculcating the notion of how quickly it is possible to achieve financial security through hard work and innovative business approaches, combined with the impression that to miss out on opportunities for such rapid economic and social advancement would be at best unwise and at worst catastrophic.",
      "question": "Employees instilled with the idea of personal entrepreneurship will be less willing to contribute to the success of the company as a whole.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "False",
      "explanation": "They contribute 'as willing partners to the achievements of the company as a whole'."
    },
    {
      "id": "t3_v8",
      "section": "verbal",
      "passage": "The secret to success in business is entrepreneurial spirit at all levels of the company. Employees who are identified as entrepreneurs in their own right are more motivated – their own financial success becomes integrated with the company's. Those who are oriented towards personal entrepreneurship will work long hours to develop their own tried-and-tested business practices and strategies, contributing as willing partners to the achievements of the company as a whole.\n\nOrientation and value-formation training can induce this kind of thinking in new staff recruits, inculcating the notion of how quickly it is possible to achieve financial security through hard work and innovative business approaches, combined with the impression that to miss out on opportunities for such rapid economic and social advancement would be at best unwise and at worst catastrophic.",
      "question": "New staff members can be indoctrinated with the virtues of entrepreneurship.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "True",
      "explanation": "Orientation and value-formation training can induce this thinking in new staff recruits."
    },
    {
      "id": "t3_n1",
      "section": "numerical",
      "tableData": {
        "caption": "Regional Sales & Staffing Summary (Q1–Q4)",
        "headers": [
          "Region",
          "Annual Revenue ($M)",
          "Staff Count",
          "Operating Margin"
        ],
        "rows": [
          [
            "North",
            "48.0",
            "160",
            "15%"
          ],
          [
            "South",
            "62.5",
            "250",
            "12%"
          ],
          [
            "East",
            "36.0",
            "120",
            "18%"
          ],
          [
            "West",
            "53.5",
            "200",
            "10%"
          ]
        ]
      },
      "question": "Which region generates the highest revenue per staff member?",
      "options": [
        "North",
        "East",
        "West",
        "South",
        "North and East tie"
      ],
      "answer": "North and East tie",
      "explanation": "North: $48.0M / 160 = $300k/staff. East: $36.0M / 120 = $300k/staff."
    },
    {
      "id": "t3_n2",
      "section": "numerical",
      "tableData": {
        "caption": "Regional Sales & Staffing Summary (Q1–Q4)",
        "headers": [
          "Region",
          "Annual Revenue ($M)",
          "Staff Count",
          "Operating Margin"
        ],
        "rows": [
          [
            "North",
            "48.0",
            "160",
            "15%"
          ],
          [
            "South",
            "62.5",
            "250",
            "12%"
          ],
          [
            "East",
            "36.0",
            "120",
            "18%"
          ],
          [
            "West",
            "53.5",
            "200",
            "10%"
          ]
        ]
      },
      "question": "What is the combined operating profit across all four regions?",
      "options": [
        "$26.53M",
        "$25.00M",
        "$27.48M",
        "$24.15M",
        "$28.10M"
      ],
      "answer": "$26.53M",
      "explanation": "North ($7.20M) + South ($7.50M) + East ($6.48M) + West ($5.35M) = $26.53M."
    },
    {
      "id": "t3_n3",
      "section": "numerical",
      "tableData": {
        "caption": "Regional Sales & Staffing Summary (Q1–Q4)",
        "headers": [
          "Region",
          "Annual Revenue ($M)",
          "Staff Count",
          "Operating Margin"
        ],
        "rows": [
          [
            "North",
            "48.0",
            "160",
            "15%"
          ],
          [
            "South",
            "62.5",
            "250",
            "12%"
          ],
          [
            "East",
            "36.0",
            "120",
            "18%"
          ],
          [
            "West",
            "53.5",
            "200",
            "10%"
          ]
        ]
      },
      "question": "If West region increases revenue by 20% while keeping its 10% operating margin unchanged, what will its new operating profit be?",
      "options": [
        "$6.42M",
        "$5.89M",
        "$6.00M",
        "$6.75M",
        "$5.35M"
      ],
      "answer": "$6.42M",
      "explanation": "$53.5M × 1.20 = $64.2M revenue; 10% margin = $6.42M."
    },
    {
      "id": "t3_n4",
      "section": "numerical",
      "tableData": {
        "caption": "Regional Sales & Staffing Summary (Q1–Q4)",
        "headers": [
          "Region",
          "Annual Revenue ($M)",
          "Staff Count",
          "Operating Margin"
        ],
        "rows": [
          [
            "North",
            "48.0",
            "160",
            "15%"
          ],
          [
            "South",
            "62.5",
            "250",
            "12%"
          ],
          [
            "East",
            "36.0",
            "120",
            "18%"
          ],
          [
            "West",
            "53.5",
            "200",
            "10%"
          ]
        ]
      },
      "question": "What percentage of total company staff works in the South region (to 1 decimal place)?",
      "options": [
        "34.2%",
        "31.3%",
        "36.5%",
        "29.8%",
        "33.3%"
      ],
      "answer": "34.2%",
      "explanation": "Total staff = 160 + 250 + 120 + 200 = 730. 250 / 730 = 34.25% ≈ 34.2%."
    },
    {
      "id": "t3_a1",
      "section": "abstract",
      "patternPrompt": "Sequence: [ ▲ ] → [ ▲▲ ] → [ ▲▲▲ ] → [ ? ]",
      "question": "Which figure logically completes the sequence?",
      "options": [
        "[ ▲▲▲▲ ]",
        "[ ▲▲ ]",
        "[ ▼▼▼▼ ]",
        "[ ▲ ]"
      ],
      "answer": "[ ▲▲▲▲ ]",
      "explanation": "Each step adds one upright triangle (+1)."
    },
    {
      "id": "t3_a2",
      "section": "abstract",
      "patternPrompt": "Clockwise Rotation (90° per step): [ ⬆ ] → [ ➡ ] → [ ⬇ ] → [ ? ]",
      "question": "Which arrow completes the rotation series?",
      "options": [
        "[ ⬅ ]",
        "[ ⬆ ]",
        "[ ↗ ]",
        "[ ⬇ ]"
      ],
      "answer": "[ ⬅ ]",
      "explanation": "Rotating 90° clockwise from Down (⬇) points Left (⬅)."
    },
    {
      "id": "t3_a3",
      "section": "abstract",
      "patternPrompt": "Alternating Shading & Sides: [ ○ ] → [ ● ] → [ △ ] → [ ▲ ] → [ □ ] → [ ? ]",
      "question": "Which shape continues the alternating rule?",
      "options": [
        "[ ■ ]",
        "[ ○ ]",
        "[ ▲ ]",
        "[ ◇ ]"
      ],
      "answer": "[ ■ ]",
      "explanation": "Shapes increase sides (circle, triangle, square) in unshaded/shaded pairs."
    },
    {
      "id": "t3_a4",
      "section": "abstract",
      "patternPrompt": "45° Clockwise Step: [ ↑ ] → [ ↗ ] → [ → ] → [ ↘ ] → [ ? ]",
      "question": "Which arrow comes next in the sequence?",
      "options": [
        "[ ↓ ]",
        "[ ↙ ]",
        "[ ← ]",
        "[ ↑ ]"
      ],
      "answer": "[ ↓ ]",
      "explanation": "Each step rotates 45° clockwise; 45° clockwise from ↘ is ↓."
    }
  ],
  "4": [
    {
      "id": "t4_v1",
      "section": "verbal",
      "passage": "Open-source software should not be confused with freeware, or software that is available to install free of charge. While most open-source software is free, there are many other criteria – namely that the source code must be available to the general public via an open-source license, and that anyone is allowed to modify it. Any modifications made must also be distributed under the same terms as the original software. Proponents of the open-source movement believe this collaborative development methodology results in quicker improvements and software that can be easily adapted to users' needs. Financial savings are another main benefit of open-source software. Because numerous programmers are able to identify and fix problems, advocates believe open-source software is more reliable than proprietary software.\n\nThe majority of commercial software protects its source code to prevent competitors from developing a competing product. By only making a compiled, ready-to-run version available, software manufacturers retain full control over their product, which they argue ensures higher levels of quality and security. End-users must purchase a license fee, and typically benefit from a warranty and technical support. Although open-source software does not charge license fees to fund its development, it does not follow that it cannot be commercially viable. Developers charge for installation, training and technical support. Alternatively, licenses for add-ons and additional software may be sold.",
      "question": "Open-source software is free, and is not released under a license.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "False",
      "explanation": "Most (not all) is free, and it is released via an open-source license."
    },
    {
      "id": "t4_v2",
      "section": "verbal",
      "passage": "Open-source software should not be confused with freeware, or software that is available to install free of charge. While most open-source software is free, there are many other criteria – namely that the source code must be available to the general public via an open-source license, and that anyone is allowed to modify it. Any modifications made must also be distributed under the same terms as the original software. Proponents of the open-source movement believe this collaborative development methodology results in quicker improvements and software that can be easily adapted to users' needs. Financial savings are another main benefit of open-source software. Because numerous programmers are able to identify and fix problems, advocates believe open-source software is more reliable than proprietary software.\n\nThe majority of commercial software protects its source code to prevent competitors from developing a competing product. By only making a compiled, ready-to-run version available, software manufacturers retain full control over their product, which they argue ensures higher levels of quality and security. End-users must purchase a license fee, and typically benefit from a warranty and technical support. Although open-source software does not charge license fees to fund its development, it does not follow that it cannot be commercially viable. Developers charge for installation, training and technical support. Alternatively, licenses for add-ons and additional software may be sold.",
      "question": "Because it is developed collaboratively, open-source software is of better quality than proprietary software.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "Cannot say",
      "explanation": "Both sides make competing claims about reliability versus quality."
    },
    {
      "id": "t4_v3",
      "section": "verbal",
      "passage": "Open-source software should not be confused with freeware, or software that is available to install free of charge. While most open-source software is free, there are many other criteria – namely that the source code must be available to the general public via an open-source license, and that anyone is allowed to modify it. Any modifications made must also be distributed under the same terms as the original software. Proponents of the open-source movement believe this collaborative development methodology results in quicker improvements and software that can be easily adapted to users' needs. Financial savings are another main benefit of open-source software. Because numerous programmers are able to identify and fix problems, advocates believe open-source software is more reliable than proprietary software.\n\nThe majority of commercial software protects its source code to prevent competitors from developing a competing product. By only making a compiled, ready-to-run version available, software manufacturers retain full control over their product, which they argue ensures higher levels of quality and security. End-users must purchase a license fee, and typically benefit from a warranty and technical support. Although open-source software does not charge license fees to fund its development, it does not follow that it cannot be commercially viable. Developers charge for installation, training and technical support. Alternatively, licenses for add-ons and additional software may be sold.",
      "question": "One claimed advantage of open-source software over licenced software is greater flexibility.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "True",
      "explanation": "Proponents say it 'can be easily adapted to users' needs'."
    },
    {
      "id": "t4_v4",
      "section": "verbal",
      "passage": "Open-source software should not be confused with freeware, or software that is available to install free of charge. While most open-source software is free, there are many other criteria – namely that the source code must be available to the general public via an open-source license, and that anyone is allowed to modify it. Any modifications made must also be distributed under the same terms as the original software. Proponents of the open-source movement believe this collaborative development methodology results in quicker improvements and software that can be easily adapted to users' needs. Financial savings are another main benefit of open-source software. Because numerous programmers are able to identify and fix problems, advocates believe open-source software is more reliable than proprietary software.\n\nThe majority of commercial software protects its source code to prevent competitors from developing a competing product. By only making a compiled, ready-to-run version available, software manufacturers retain full control over their product, which they argue ensures higher levels of quality and security. End-users must purchase a license fee, and typically benefit from a warranty and technical support. Although open-source software does not charge license fees to fund its development, it does not follow that it cannot be commercially viable. Developers charge for installation, training and technical support. Alternatively, licenses for add-ons and additional software may be sold.",
      "question": "Technical support is not available for open-source software.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "False",
      "explanation": "Developers charge for installation, training, and technical support."
    },
    {
      "id": "t4_v5",
      "section": "verbal",
      "passage": "Open-source software should not be confused with freeware, or software that is available to install free of charge. While most open-source software is free, there are many other criteria – namely that the source code must be available to the general public via an open-source license, and that anyone is allowed to modify it. Any modifications made must also be distributed under the same terms as the original software. Proponents of the open-source movement believe this collaborative development methodology results in quicker improvements and software that can be easily adapted to users' needs. Financial savings are another main benefit of open-source software. Because numerous programmers are able to identify and fix problems, advocates believe open-source software is more reliable than proprietary software.\n\nThe majority of commercial software protects its source code to prevent competitors from developing a competing product. By only making a compiled, ready-to-run version available, software manufacturers retain full control over their product, which they argue ensures higher levels of quality and security. End-users must purchase a license fee, and typically benefit from a warranty and technical support. Although open-source software does not charge license fees to fund its development, it does not follow that it cannot be commercially viable. Developers charge for installation, training and technical support. Alternatively, licenses for add-ons and additional software may be sold.",
      "question": "It is prohibited to modify free open-source software and then license it for a fee.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "True",
      "explanation": "Any modifications must be distributed under the same terms as the original software."
    },
    {
      "id": "t4_v6",
      "section": "verbal",
      "passage": "The Ring of Fire is an area of frequent seismic and volcanic activity that encircles the Pacific basin. Approximately 90% of the world's earthquakes occur in this zone, including the largest ever recorded – Chile's 1960 Valdivia earthquake. There are an estimated 452 volcanoes – 75% of the world's total – located in this 40,000 km belt. On its Eastern side, the Ring of Fire stretches along South and Central America up to Canada and Alaska, and includes California's well-known San Andreas fault zone. To the west of the Pacific, it extends from Russia down to Japan, the Philippines, Indonesia and New Zealand. The Ring of Fire finishes in Antarctica, which is home to Mount Erebus, the world's southern-most active volcano.\n\nThe volcanic eruptions and earthquakes that characterise the Ring of Fire can be explained by plate tectonics, a unifying geological theory first expounded in the 1960s. The Earth's surface is comprised of tectonic plates that change size and shift over time. Earthquakes are caused when plates that are pushing against each other suddenly slip. Volcanoes occur only when two adjacent plates converge and one plate slides under the other, a process known as subduction. As it is pushed deeper into the Earth, the subducted plate encounters high temperatures and eventually molten rock rises to the surface and erupts.",
      "question": "Mexico is located along the eastern side of the Ring of Fire.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "Cannot say",
      "explanation": "Mexico is not explicitly mentioned in the passage."
    },
    {
      "id": "t4_v7",
      "section": "verbal",
      "passage": "The Ring of Fire is an area of frequent seismic and volcanic activity that encircles the Pacific basin. Approximately 90% of the world's earthquakes occur in this zone, including the largest ever recorded – Chile's 1960 Valdivia earthquake. There are an estimated 452 volcanoes – 75% of the world's total – located in this 40,000 km belt. On its Eastern side, the Ring of Fire stretches along South and Central America up to Canada and Alaska, and includes California's well-known San Andreas fault zone. To the west of the Pacific, it extends from Russia down to Japan, the Philippines, Indonesia and New Zealand. The Ring of Fire finishes in Antarctica, which is home to Mount Erebus, the world's southern-most active volcano.\n\nThe volcanic eruptions and earthquakes that characterise the Ring of Fire can be explained by plate tectonics, a unifying geological theory first expounded in the 1960s. The Earth's surface is comprised of tectonic plates that change size and shift over time. Earthquakes are caused when plates that are pushing against each other suddenly slip. Volcanoes occur only when two adjacent plates converge and one plate slides under the other, a process known as subduction. As it is pushed deeper into the Earth, the subducted plate encounters high temperatures and eventually molten rock rises to the surface and erupts.",
      "question": "Subduction occurs whenever two tectonic plates move in opposite directions.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "Cannot say",
      "explanation": "Subduction occurs when two adjacent plates converge and one slides under the other."
    },
    {
      "id": "t4_v8",
      "section": "verbal",
      "passage": "The Ring of Fire is an area of frequent seismic and volcanic activity that encircles the Pacific basin. Approximately 90% of the world's earthquakes occur in this zone, including the largest ever recorded – Chile's 1960 Valdivia earthquake. There are an estimated 452 volcanoes – 75% of the world's total – located in this 40,000 km belt. On its Eastern side, the Ring of Fire stretches along South and Central America up to Canada and Alaska, and includes California's well-known San Andreas fault zone. To the west of the Pacific, it extends from Russia down to Japan, the Philippines, Indonesia and New Zealand. The Ring of Fire finishes in Antarctica, which is home to Mount Erebus, the world's southern-most active volcano.\n\nThe volcanic eruptions and earthquakes that characterise the Ring of Fire can be explained by plate tectonics, a unifying geological theory first expounded in the 1960s. The Earth's surface is comprised of tectonic plates that change size and shift over time. Earthquakes are caused when plates that are pushing against each other suddenly slip. Volcanoes occur only when two adjacent plates converge and one plate slides under the other, a process known as subduction. As it is pushed deeper into the Earth, the subducted plate encounters high temperatures and eventually molten rock rises to the surface and erupts.",
      "question": "There are no volcanoes further south than Mount Erebus.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "Cannot say",
      "explanation": "Mount Erebus is the southern-most active volcano; dormant volcanoes could exist further south."
    },
    {
      "id": "t4_n1",
      "section": "numerical",
      "tableData": {
        "caption": "Calewall Casino Revenue (£100,000s) & Attendance (100,000s)",
        "headers": [
          "Category",
          "2006",
          "2007",
          "2008",
          "2009"
        ],
        "rows": [
          [
            "Slot machines (£100k)",
            "1.3",
            "1.4",
            "1.8",
            "1.5"
          ],
          [
            "Roulette (£100k)",
            "0.8",
            "0.6",
            "0.6",
            "0.7"
          ],
          [
            "Other table games (£100k)",
            "4.4",
            "4.2",
            "4.5",
            "4.8"
          ],
          [
            "Attendance (100k people)",
            "14.6",
            "15.2",
            "15.8",
            "16.1"
          ]
        ]
      },
      "question": "How much did the combined revenue from Slot machines and Roulette differ from that of Other table games between 2006–2009 inclusive (in £millions)?",
      "options": [
        "0.9",
        "9.0",
        "9.2",
        "0.92",
        "None of these"
      ],
      "answer": "0.92",
      "explanation": "Slot machines (6.0) + Roulette (2.7) = 8.7 (£100k). Other table games = 17.9 (£100k). Difference = 9.2 (£100k) = £0.92 million."
    },
    {
      "id": "t4_n2",
      "section": "numerical",
      "tableData": {
        "caption": "Calewall Casino Revenue (£100,000s) & Attendance (100,000s)",
        "headers": [
          "Category",
          "2006",
          "2007",
          "2008",
          "2009"
        ],
        "rows": [
          [
            "Slot machines (£100k)",
            "1.3",
            "1.4",
            "1.8",
            "1.5"
          ],
          [
            "Roulette (£100k)",
            "0.8",
            "0.6",
            "0.6",
            "0.7"
          ],
          [
            "Other table games (£100k)",
            "4.4",
            "4.2",
            "4.5",
            "4.8"
          ],
          [
            "Attendance (100k people)",
            "14.6",
            "15.2",
            "15.8",
            "16.1"
          ]
        ]
      },
      "question": "What was the average amount gambled on Slot machines in 2007 by each individual who attended Calewall casino?",
      "options": [
        "£90.00",
        "£9.00",
        "£0.90",
        "£900.00",
        "£0.09"
      ],
      "answer": "£0.09",
      "explanation": "£140,000 / 1,520,000 people ≈ £0.09 per person."
    },
    {
      "id": "t4_n3",
      "section": "numerical",
      "tableData": {
        "caption": "Calewall Casino Revenue (£100,000s) & Attendance (100,000s)",
        "headers": [
          "Category",
          "2006",
          "2007",
          "2008",
          "2009"
        ],
        "rows": [
          [
            "Slot machines (£100k)",
            "1.3",
            "1.4",
            "1.8",
            "1.5"
          ],
          [
            "Roulette (£100k)",
            "0.8",
            "0.6",
            "0.6",
            "0.7"
          ],
          [
            "Other table games (£100k)",
            "4.4",
            "4.2",
            "4.5",
            "4.8"
          ],
          [
            "Attendance (100k people)",
            "14.6",
            "15.2",
            "15.8",
            "16.1"
          ]
        ]
      },
      "question": "There is a £15 entrance fee for each person gambling at Calewall casino. In which year, or years, was the entrance fee revenue less than £23 million?",
      "options": [
        "2006, 2007",
        "2007, 2008",
        "2007",
        "2006",
        "None of these"
      ],
      "answer": "2006, 2007",
      "explanation": "2006: 1.46M × £15 = £21.9M (< £23M). 2007: 1.52M × £15 = £22.8M (< £23M)."
    },
    {
      "id": "t4_n4",
      "section": "numerical",
      "tableData": {
        "caption": "Calewall Casino Revenue (£100,000s) & Attendance (100,000s)",
        "headers": [
          "Category",
          "2006",
          "2007",
          "2008",
          "2009"
        ],
        "rows": [
          [
            "Slot machines (£100k)",
            "1.3",
            "1.4",
            "1.8",
            "1.5"
          ],
          [
            "Roulette (£100k)",
            "0.8",
            "0.6",
            "0.6",
            "0.7"
          ],
          [
            "Other table games (£100k)",
            "4.4",
            "4.2",
            "4.5",
            "4.8"
          ],
          [
            "Attendance (100k people)",
            "14.6",
            "15.2",
            "15.8",
            "16.1"
          ]
        ]
      },
      "question": "What percentage of total gaming revenue in 2008 came from Slot machines (to 1 decimal place)?",
      "options": [
        "26.1%",
        "24.5%",
        "28.3%",
        "21.8%",
        "25.0%"
      ],
      "answer": "26.1%",
      "explanation": "2008 total = 1.8 + 0.6 + 4.5 = 6.9. Slot share = 1.8 / 6.9 = 26.09% ≈ 26.1%."
    },
    {
      "id": "t4_a1",
      "section": "abstract",
      "patternPrompt": "Subtraction Matrix: [ ■■■■ ] − [ ■■ ] = [ □□ ]   |   [ ■■■■■ ] − [ ■■ ] = [ ? ]",
      "question": "Applying the same horizontal rule, which block completes the second row?",
      "options": [
        "[ □□□ ]",
        "[ ■■■ ]",
        "[ □□ ]",
        "[ ■■■■■ ]"
      ],
      "answer": "[ □□□ ]",
      "explanation": "Subtracting the second count from the first leaves unshaded squares (5 − 2 = 3 unshaded)."
    },
    {
      "id": "t4_a2",
      "section": "abstract",
      "patternPrompt": "Inner/Outer Swap: [ (■) ] → [ [●] ] → [ (▲) ] → [ ? ]",
      "question": "Which pair follows the alternating bracket and inner-shape rule?",
      "options": [
        "[ [◆] ]",
        "[ (●) ]",
        "[ [■] ]",
        "[ (□) ]"
      ],
      "answer": "[ [◆] ]",
      "explanation": "Outer brackets alternate ( ) and [ ], while inner shaded shapes gain 1 side per step (4→circle/0→3→4 diamond)."
    },
    {
      "id": "t4_a3",
      "section": "abstract",
      "patternPrompt": "Count Conservation (6 shapes per box): [ ■ ●●●●● ] → [ □ ●●●● ] → [ ■ ●●● ] → [ ? ]",
      "question": "If a black square requires an odd number of circles and a white square requires an even number, which box is valid?",
      "options": [
        "[ □ ●● ]",
        "[ ■ ●● ]",
        "[ □ ●●● ]",
        "[ ■ ●●●● ]"
      ],
      "answer": "[ □ ●● ]",
      "explanation": "White square pairs with an even number of circles (2), continuing the −1 circle progression."
    },
    {
      "id": "t4_a4",
      "section": "abstract",
      "patternPrompt": "Grid Row Rule: Row 1: [ ○ | ⊗ | ● ]   Row 2: [ △ | ▲ | ◬ ]   Row 3: [ □ | ■ | ? ]",
      "question": "Each row contains one plain, one shaded, and one crossed/patterned shape. Which completes Row 3?",
      "options": [
        "[ ⊞ ]",
        "[ □ ]",
        "[ ■ ]",
        "[ ○ ]"
      ],
      "answer": "[ ⊞ ]",
      "explanation": "Row 3 already has plain (□) and shaded (■), so it needs the patterned square (⊞)."
    }
  ],
  "5": [
    {
      "id": "t5_v1",
      "section": "verbal",
      "passage": "Oil sands are most commonly found in Venezuela's Orinoco Basin and Alberta, Canada. Modern technology has made the extraction of crude bitumen, or unconventional oil, from these oil sands much easier. The crude oil that is extracted from traditional oil wells is a free-flowing mixture of hydrocarbons, whereas oil sands yield a highly viscous form of petroleum. Increasing world demand for oil and higher petrol prices have made the economic viability of extracting oil sands approach that of conventional oil.\n\nOil sands have been described as one of the dirtiest sources of fuel. Compared to conventional oil, four times the amount of greenhouse gases are generated from the extraction of bitumen from oil sands. Additionally there is an impact on the local environment. Tailing ponds of toxic waste are created whenever the tar sands are washed with water.\n\nProponents of oil sands development point to the land that has already been reclaimed following oil sands development. Also, that there will be considerably less surface impact once technology innovations have allowed oil sand reserves to be drilled rather than mined.",
      "question": "Oil sands offer a clean solution for meeting future energy needs.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "False",
      "explanation": "Oil sands are described as one of the dirtiest sources of fuel."
    },
    {
      "id": "t5_v2",
      "section": "verbal",
      "passage": "Oil sands are most commonly found in Venezuela's Orinoco Basin and Alberta, Canada. Modern technology has made the extraction of crude bitumen, or unconventional oil, from these oil sands much easier. The crude oil that is extracted from traditional oil wells is a free-flowing mixture of hydrocarbons, whereas oil sands yield a highly viscous form of petroleum. Increasing world demand for oil and higher petrol prices have made the economic viability of extracting oil sands approach that of conventional oil.\n\nOil sands have been described as one of the dirtiest sources of fuel. Compared to conventional oil, four times the amount of greenhouse gases are generated from the extraction of bitumen from oil sands. Additionally there is an impact on the local environment. Tailing ponds of toxic waste are created whenever the tar sands are washed with water.\n\nProponents of oil sands development point to the land that has already been reclaimed following oil sands development. Also, that there will be considerably less surface impact once technology innovations have allowed oil sand reserves to be drilled rather than mined.",
      "question": "Oil sands are only found in Alberta and the Orinoco Basin.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "False",
      "explanation": "They are 'most commonly found' there, implying they exist elsewhere too."
    },
    {
      "id": "t5_v3",
      "section": "verbal",
      "passage": "Oil sands are most commonly found in Venezuela's Orinoco Basin and Alberta, Canada. Modern technology has made the extraction of crude bitumen, or unconventional oil, from these oil sands much easier. The crude oil that is extracted from traditional oil wells is a free-flowing mixture of hydrocarbons, whereas oil sands yield a highly viscous form of petroleum. Increasing world demand for oil and higher petrol prices have made the economic viability of extracting oil sands approach that of conventional oil.\n\nOil sands have been described as one of the dirtiest sources of fuel. Compared to conventional oil, four times the amount of greenhouse gases are generated from the extraction of bitumen from oil sands. Additionally there is an impact on the local environment. Tailing ponds of toxic waste are created whenever the tar sands are washed with water.\n\nProponents of oil sands development point to the land that has already been reclaimed following oil sands development. Also, that there will be considerably less surface impact once technology innovations have allowed oil sand reserves to be drilled rather than mined.",
      "question": "Bitumen is a highly viscous form of petroleum that needs to be heated to flow.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "Cannot say",
      "explanation": "The passage states bitumen is highly viscous, but says nothing about heating."
    },
    {
      "id": "t5_v4",
      "section": "verbal",
      "passage": "Oil sands are most commonly found in Venezuela's Orinoco Basin and Alberta, Canada. Modern technology has made the extraction of crude bitumen, or unconventional oil, from these oil sands much easier. The crude oil that is extracted from traditional oil wells is a free-flowing mixture of hydrocarbons, whereas oil sands yield a highly viscous form of petroleum. Increasing world demand for oil and higher petrol prices have made the economic viability of extracting oil sands approach that of conventional oil.\n\nOil sands have been described as one of the dirtiest sources of fuel. Compared to conventional oil, four times the amount of greenhouse gases are generated from the extraction of bitumen from oil sands. Additionally there is an impact on the local environment. Tailing ponds of toxic waste are created whenever the tar sands are washed with water.\n\nProponents of oil sands development point to the land that has already been reclaimed following oil sands development. Also, that there will be considerably less surface impact once technology innovations have allowed oil sand reserves to be drilled rather than mined.",
      "question": "It is almost as profitable to extract conventional oil as oil sands.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "True",
      "explanation": "The economic viability of extracting oil sands is approaching that of conventional oil."
    },
    {
      "id": "t5_v5",
      "section": "verbal",
      "passage": "Oil sands are most commonly found in Venezuela's Orinoco Basin and Alberta, Canada. Modern technology has made the extraction of crude bitumen, or unconventional oil, from these oil sands much easier. The crude oil that is extracted from traditional oil wells is a free-flowing mixture of hydrocarbons, whereas oil sands yield a highly viscous form of petroleum. Increasing world demand for oil and higher petrol prices have made the economic viability of extracting oil sands approach that of conventional oil.\n\nOil sands have been described as one of the dirtiest sources of fuel. Compared to conventional oil, four times the amount of greenhouse gases are generated from the extraction of bitumen from oil sands. Additionally there is an impact on the local environment. Tailing ponds of toxic waste are created whenever the tar sands are washed with water.\n\nProponents of oil sands development point to the land that has already been reclaimed following oil sands development. Also, that there will be considerably less surface impact once technology innovations have allowed oil sand reserves to be drilled rather than mined.",
      "question": "Extracting bitumen from conventional oil generates four times the level of greenhouse gases than extracting from oil sands.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "False",
      "explanation": "It is the reverse: bitumen from oil sands generates four times the greenhouse gases of conventional oil."
    },
    {
      "id": "t5_v6",
      "section": "verbal",
      "passage": "Chronic Fatigue Syndrome (CFS) is the widespread name for a disorder that is also called Myalgic Encephalomyelitis (ME), but many sufferers object to the name CFS on grounds that it does not reflect the severity of the illness. While profound fatigue is one symptom of this debilitating condition, there are many others, including muscle pain, headaches, and cognitive difficulties.\n\nIts nomenclature is not the only controversial aspect of CFS. Although an estimated 17 million people worldwide have CFS, its cause is unknown and a diagnostic test does not exist. Doctors must first rule out other conditions that share CFS's symptoms. As there is no cure for CFS, treatment tends to focus on alleviating symptoms, which can range from mild to severe. Despite the World Health Organisation classifying CFS as a neurological disease, there is much disagreement within the medical community. Some scientists believe that CFS originates from a virus, others argue that it stems from genetic predisposition, while still others believe that it is a psychiatric condition.\n\nBecause of continuing scepticism about CFS, patients welcomed a 2009 study that linked CFS and a XMRV retrovirus. What at first appeared to be a major scientific breakthrough, however, was disproven by further research – and XMRV is now thought to be a lab contaminant.",
      "question": "There is a lack of consensus within the medical community about CFS's symptoms.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "Cannot say",
      "explanation": "Disagreement is noted over its cause and classification, not its symptoms."
    },
    {
      "id": "t5_v7",
      "section": "verbal",
      "passage": "Chronic Fatigue Syndrome (CFS) is the widespread name for a disorder that is also called Myalgic Encephalomyelitis (ME), but many sufferers object to the name CFS on grounds that it does not reflect the severity of the illness. While profound fatigue is one symptom of this debilitating condition, there are many others, including muscle pain, headaches, and cognitive difficulties.\n\nIts nomenclature is not the only controversial aspect of CFS. Although an estimated 17 million people worldwide have CFS, its cause is unknown and a diagnostic test does not exist. Doctors must first rule out other conditions that share CFS's symptoms. As there is no cure for CFS, treatment tends to focus on alleviating symptoms, which can range from mild to severe. Despite the World Health Organisation classifying CFS as a neurological disease, there is much disagreement within the medical community. Some scientists believe that CFS originates from a virus, others argue that it stems from genetic predisposition, while still others believe that it is a psychiatric condition.\n\nBecause of continuing scepticism about CFS, patients welcomed a 2009 study that linked CFS and a XMRV retrovirus. What at first appeared to be a major scientific breakthrough, however, was disproven by further research – and XMRV is now thought to be a lab contaminant.",
      "question": "Many patients believe the name Myalgic Encephalomyelitis trivialises the condition.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "Cannot say",
      "explanation": "Sufferers object to the name CFS, not Myalgic Encephalomyelitis."
    },
    {
      "id": "t5_v8",
      "section": "verbal",
      "passage": "Chronic Fatigue Syndrome (CFS) is the widespread name for a disorder that is also called Myalgic Encephalomyelitis (ME), but many sufferers object to the name CFS on grounds that it does not reflect the severity of the illness. While profound fatigue is one symptom of this debilitating condition, there are many others, including muscle pain, headaches, and cognitive difficulties.\n\nIts nomenclature is not the only controversial aspect of CFS. Although an estimated 17 million people worldwide have CFS, its cause is unknown and a diagnostic test does not exist. Doctors must first rule out other conditions that share CFS's symptoms. As there is no cure for CFS, treatment tends to focus on alleviating symptoms, which can range from mild to severe. Despite the World Health Organisation classifying CFS as a neurological disease, there is much disagreement within the medical community. Some scientists believe that CFS originates from a virus, others argue that it stems from genetic predisposition, while still others believe that it is a psychiatric condition.\n\nBecause of continuing scepticism about CFS, patients welcomed a 2009 study that linked CFS and a XMRV retrovirus. What at first appeared to be a major scientific breakthrough, however, was disproven by further research – and XMRV is now thought to be a lab contaminant.",
      "question": "A 2009 study linking CFS with a retrovirus has now been discredited.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "True",
      "explanation": "The final sentence states the link was 'disproven by further research'."
    },
    {
      "id": "t5_n1",
      "section": "numerical",
      "tableData": {
        "caption": "2009 R&D Expenditure Breakdown (£thousands)",
        "headers": [
          "Department",
          "2009 Spend (£k)",
          "2010 Projected Change"
        ],
        "rows": [
          [
            "Biotech Research",
            "425.9",
            "+2.0%"
          ],
          [
            "Materials Lab",
            "672.8",
            "+1.5%"
          ],
          [
            "Software Systems",
            "215.5",
            "+3.0%"
          ],
          [
            "Clean Energy",
            "1056.0",
            "+0.8%"
          ],
          [
            "Logistics & QA",
            "156.4",
            "-1.0%"
          ]
        ]
      },
      "question": "What was the total R&D spend across all five departments in 2009?",
      "options": [
        "£2,526,600",
        "£2,483,400",
        "£2,513,200",
        "£2,370,200",
        "£2,610,000"
      ],
      "answer": "£2,526,600",
      "explanation": "425.9 + 672.8 + 215.5 + 1056.0 + 156.4 = 2,526.6 (£thousands) = £2,526,600."
    },
    {
      "id": "t5_n2",
      "section": "numerical",
      "tableData": {
        "caption": "2009 R&D Expenditure Breakdown (£thousands)",
        "headers": [
          "Department",
          "2009 Spend (£k)",
          "2010 Projected Change"
        ],
        "rows": [
          [
            "Biotech Research",
            "425.9",
            "+2.0%"
          ],
          [
            "Materials Lab",
            "672.8",
            "+1.5%"
          ],
          [
            "Software Systems",
            "215.5",
            "+3.0%"
          ],
          [
            "Clean Energy",
            "1056.0",
            "+0.8%"
          ],
          [
            "Logistics & QA",
            "156.4",
            "-1.0%"
          ]
        ]
      },
      "question": "If R&D overheads in 2009 were 12% of total spend (£2,526,600), how much remained after overheads?",
      "options": [
        "£2,223,408",
        "£303,192",
        "£2,211,915",
        "£2,198,400",
        "£2,250,000"
      ],
      "answer": "£2,223,408",
      "explanation": "88% of £2,526,600 = £2,223,408."
    },
    {
      "id": "t5_n3",
      "section": "numerical",
      "tableData": {
        "caption": "2009 R&D Expenditure Breakdown (£thousands)",
        "headers": [
          "Department",
          "2009 Spend (£k)",
          "2010 Projected Change"
        ],
        "rows": [
          [
            "Biotech Research",
            "425.9",
            "+2.0%"
          ],
          [
            "Materials Lab",
            "672.8",
            "+1.5%"
          ],
          [
            "Software Systems",
            "215.5",
            "+3.0%"
          ],
          [
            "Clean Energy",
            "1056.0",
            "+0.8%"
          ],
          [
            "Logistics & QA",
            "156.4",
            "-1.0%"
          ]
        ]
      },
      "question": "What is the projected 2010 spend for Software Systems (to the nearest £100)?",
      "options": [
        "£222,000",
        "£221,500",
        "£218,500",
        "£220,000",
        "£223,200"
      ],
      "answer": "£222,000",
      "explanation": "£215,500 × 1.03 = £221,965 ≈ £222,000."
    },
    {
      "id": "t5_n4",
      "section": "numerical",
      "tableData": {
        "caption": "2009 R&D Expenditure Breakdown (£thousands)",
        "headers": [
          "Department",
          "2009 Spend (£k)",
          "2010 Projected Change"
        ],
        "rows": [
          [
            "Biotech Research",
            "425.9",
            "+2.0%"
          ],
          [
            "Materials Lab",
            "672.8",
            "+1.5%"
          ],
          [
            "Software Systems",
            "215.5",
            "+3.0%"
          ],
          [
            "Clean Energy",
            "1056.0",
            "+0.8%"
          ],
          [
            "Logistics & QA",
            "156.4",
            "-1.0%"
          ]
        ]
      },
      "question": "What is the ratio of Clean Energy spend to Biotech Research spend in 2009 (to 2 decimal places)?",
      "options": [
        "2.48 : 1",
        "2.15 : 1",
        "1.57 : 1",
        "3.12 : 1",
        "2.62 : 1"
      ],
      "answer": "2.48 : 1",
      "explanation": "1056.0 / 425.9 = 2.479 ≈ 2.48 : 1."
    },
    {
      "id": "t5_a1",
      "section": "abstract",
      "patternPrompt": "Sequence: [ ▲ ] → [ ▲▲ ] → [ ▲▲▲ ] → [ ? ]",
      "question": "Which figure logically completes the sequence?",
      "options": [
        "[ ▲▲▲▲ ]",
        "[ ▲▲ ]",
        "[ ▼▼▼▼ ]",
        "[ ▲ ]"
      ],
      "answer": "[ ▲▲▲▲ ]",
      "explanation": "Each step adds one upright triangle (+1)."
    },
    {
      "id": "t5_a2",
      "section": "abstract",
      "patternPrompt": "Clockwise Rotation (90° per step): [ ⬆ ] → [ ➡ ] → [ ⬇ ] → [ ? ]",
      "question": "Which arrow completes the rotation series?",
      "options": [
        "[ ⬅ ]",
        "[ ⬆ ]",
        "[ ↗ ]",
        "[ ⬇ ]"
      ],
      "answer": "[ ⬅ ]",
      "explanation": "Rotating 90° clockwise from Down (⬇) points Left (⬅)."
    },
    {
      "id": "t5_a3",
      "section": "abstract",
      "patternPrompt": "Alternating Shading & Sides: [ ○ ] → [ ● ] → [ △ ] → [ ▲ ] → [ □ ] → [ ? ]",
      "question": "Which shape continues the alternating rule?",
      "options": [
        "[ ■ ]",
        "[ ○ ]",
        "[ ▲ ]",
        "[ ◇ ]"
      ],
      "answer": "[ ■ ]",
      "explanation": "Shapes increase sides (circle, triangle, square) in unshaded/shaded pairs."
    },
    {
      "id": "t5_a4",
      "section": "abstract",
      "patternPrompt": "45° Clockwise Step: [ ↑ ] → [ ↗ ] → [ → ] → [ ↘ ] → [ ? ]",
      "question": "Which arrow comes next in the sequence?",
      "options": [
        "[ ↓ ]",
        "[ ↙ ]",
        "[ ← ]",
        "[ ↑ ]"
      ],
      "answer": "[ ↓ ]",
      "explanation": "Each step rotates 45° clockwise; 45° clockwise from ↘ is ↓."
    }
  ],
  "6": [
    {
      "id": "t6_v1",
      "section": "verbal",
      "passage": "A feral cat is a domestic cat that was raised in the wild, without having experienced significant human contact. Feral cats differ from stray cats, in that strays were previously pets which became nomadic. Unlike strays, feral cats initially show hostility towards humans, particularly upon first contact. Feral cats may become invasive to ecosystems, particularly on insular islands, resulting in a decline in biodiversity. Non-indigenous feral cats often have few natural predators, and prey on local species unaccustomed to defending against cats. Ground nesting birds, small native mammals and even amphibian species are often impacted by invasive populations of feral cats, and have led to extinctions of these species in some cases.",
      "question": "Both stray and feral cats exhibit hostility when first encountering humans.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "False",
      "explanation": "The passage explicitly contrasts feral cats with strays: 'Unlike strays, feral cats initially show hostility towards humans'."
    },
    {
      "id": "t6_v2",
      "section": "verbal",
      "passage": "A feral cat is a domestic cat that was raised in the wild, without having experienced significant human contact. Feral cats differ from stray cats, in that strays were previously pets which became nomadic. Unlike strays, feral cats initially show hostility towards humans, particularly upon first contact. Feral cats may become invasive to ecosystems, particularly on insular islands, resulting in a decline in biodiversity. Non-indigenous feral cats often have few natural predators, and prey on local species unaccustomed to defending against cats. Ground nesting birds, small native mammals and even amphibian species are often impacted by invasive populations of feral cats, and have led to extinctions of these species in some cases.",
      "question": "Biodiversity can be affected by feral cat populations.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "True",
      "explanation": "Feral cats can become invasive, resulting in a decline in biodiversity."
    },
    {
      "id": "t6_v3",
      "section": "verbal",
      "passage": "A feral cat is a domestic cat that was raised in the wild, without having experienced significant human contact. Feral cats differ from stray cats, in that strays were previously pets which became nomadic. Unlike strays, feral cats initially show hostility towards humans, particularly upon first contact. Feral cats may become invasive to ecosystems, particularly on insular islands, resulting in a decline in biodiversity. Non-indigenous feral cats often have few natural predators, and prey on local species unaccustomed to defending against cats. Ground nesting birds, small native mammals and even amphibian species are often impacted by invasive populations of feral cats, and have led to extinctions of these species in some cases.",
      "question": "Feral cats are rarely preyed upon.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "Cannot say",
      "explanation": "Having few natural predators when non-indigenous does not mean all feral cats are rarely preyed upon."
    },
    {
      "id": "t6_v4",
      "section": "verbal",
      "passage": "A feral cat is a domestic cat that was raised in the wild, without having experienced significant human contact. Feral cats differ from stray cats, in that strays were previously pets which became nomadic. Unlike strays, feral cats initially show hostility towards humans, particularly upon first contact. Feral cats may become invasive to ecosystems, particularly on insular islands, resulting in a decline in biodiversity. Non-indigenous feral cats often have few natural predators, and prey on local species unaccustomed to defending against cats. Ground nesting birds, small native mammals and even amphibian species are often impacted by invasive populations of feral cats, and have led to extinctions of these species in some cases.",
      "question": "Domestic cats can be raised in the wild.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "True",
      "explanation": "The opening sentence defines a feral cat as a domestic cat raised in the wild."
    },
    {
      "id": "t6_v5",
      "section": "verbal",
      "passage": "The parable of the broken window, also known as the glazier's fallacy, is a concept used to illustrate the fact that money spent due to destruction does not result in a benefit to society. It has been suggested that repairing broken windows may provide employment to tradespeople, which could positively impact the economy through job creation. However, had the window not been broken, the money spent repairing it could have contributed elsewhere to the economy. Similarly, if windows never broke, those tradespeople would be free to contribute towards the economy in other occupations. The glazier's fallacy highlights the fact that destruction of property impacts economic activity in unseen or ignored ways, which are frequently overshadowed by more obvious economic effects.",
      "question": "The destruction of property has no effect on the economy.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "False",
      "explanation": "The passage states destruction of property impacts economic activity in unseen or ignored ways."
    },
    {
      "id": "t6_v6",
      "section": "verbal",
      "passage": "The parable of the broken window, also known as the glazier's fallacy, is a concept used to illustrate the fact that money spent due to destruction does not result in a benefit to society. It has been suggested that repairing broken windows may provide employment to tradespeople, which could positively impact the economy through job creation. However, had the window not been broken, the money spent repairing it could have contributed elsewhere to the economy. Similarly, if windows never broke, those tradespeople would be free to contribute towards the economy in other occupations. The glazier's fallacy highlights the fact that destruction of property impacts economic activity in unseen or ignored ways, which are frequently overshadowed by more obvious economic effects.",
      "question": "Society does not benefit from the cost of repairing destroyed property.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "True",
      "explanation": "The passage states money spent due to destruction does not result in a benefit to society."
    },
    {
      "id": "t6_v7",
      "section": "verbal",
      "passage": "The parable of the broken window, also known as the glazier's fallacy, is a concept used to illustrate the fact that money spent due to destruction does not result in a benefit to society. It has been suggested that repairing broken windows may provide employment to tradespeople, which could positively impact the economy through job creation. However, had the window not been broken, the money spent repairing it could have contributed elsewhere to the economy. Similarly, if windows never broke, those tradespeople would be free to contribute towards the economy in other occupations. The glazier's fallacy highlights the fact that destruction of property impacts economic activity in unseen or ignored ways, which are frequently overshadowed by more obvious economic effects.",
      "question": "The destruction of property negatively impacts the economy.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "Cannot say",
      "explanation": "The passage states it does not benefit society, not that it negatively impacts the economy overall."
    },
    {
      "id": "t6_v8",
      "section": "verbal",
      "passage": "The parable of the broken window, also known as the glazier's fallacy, is a concept used to illustrate the fact that money spent due to destruction does not result in a benefit to society. It has been suggested that repairing broken windows may provide employment to tradespeople, which could positively impact the economy through job creation. However, had the window not been broken, the money spent repairing it could have contributed elsewhere to the economy. Similarly, if windows never broke, those tradespeople would be free to contribute towards the economy in other occupations. The glazier's fallacy highlights the fact that destruction of property impacts economic activity in unseen or ignored ways, which are frequently overshadowed by more obvious economic effects.",
      "question": "Repairing broken windows results in job creation.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "Cannot say",
      "explanation": "The passage only says it 'has been suggested' that repairing broken windows 'may' provide employment."
    },
    {
      "id": "t6_n1",
      "section": "numerical",
      "tableData": {
        "caption": "Regional Sales & Staffing Summary (Q1–Q4)",
        "headers": [
          "Region",
          "Annual Revenue ($M)",
          "Staff Count",
          "Operating Margin"
        ],
        "rows": [
          [
            "North",
            "48.0",
            "160",
            "15%"
          ],
          [
            "South",
            "62.5",
            "250",
            "12%"
          ],
          [
            "East",
            "36.0",
            "120",
            "18%"
          ],
          [
            "West",
            "53.5",
            "200",
            "10%"
          ]
        ]
      },
      "question": "Which region generates the highest revenue per staff member?",
      "options": [
        "North",
        "East",
        "West",
        "South",
        "North and East tie"
      ],
      "answer": "North and East tie",
      "explanation": "North: $48.0M / 160 = $300k/staff. East: $36.0M / 120 = $300k/staff."
    },
    {
      "id": "t6_n2",
      "section": "numerical",
      "tableData": {
        "caption": "Regional Sales & Staffing Summary (Q1–Q4)",
        "headers": [
          "Region",
          "Annual Revenue ($M)",
          "Staff Count",
          "Operating Margin"
        ],
        "rows": [
          [
            "North",
            "48.0",
            "160",
            "15%"
          ],
          [
            "South",
            "62.5",
            "250",
            "12%"
          ],
          [
            "East",
            "36.0",
            "120",
            "18%"
          ],
          [
            "West",
            "53.5",
            "200",
            "10%"
          ]
        ]
      },
      "question": "What is the combined operating profit across all four regions?",
      "options": [
        "$26.53M",
        "$25.00M",
        "$27.48M",
        "$24.15M",
        "$28.10M"
      ],
      "answer": "$26.53M",
      "explanation": "North ($7.20M) + South ($7.50M) + East ($6.48M) + West ($5.35M) = $26.53M."
    },
    {
      "id": "t6_n3",
      "section": "numerical",
      "tableData": {
        "caption": "Regional Sales & Staffing Summary (Q1–Q4)",
        "headers": [
          "Region",
          "Annual Revenue ($M)",
          "Staff Count",
          "Operating Margin"
        ],
        "rows": [
          [
            "North",
            "48.0",
            "160",
            "15%"
          ],
          [
            "South",
            "62.5",
            "250",
            "12%"
          ],
          [
            "East",
            "36.0",
            "120",
            "18%"
          ],
          [
            "West",
            "53.5",
            "200",
            "10%"
          ]
        ]
      },
      "question": "If West region increases revenue by 20% while keeping its 10% operating margin unchanged, what will its new operating profit be?",
      "options": [
        "$6.42M",
        "$5.89M",
        "$6.00M",
        "$6.75M",
        "$5.35M"
      ],
      "answer": "$6.42M",
      "explanation": "$53.5M × 1.20 = $64.2M revenue; 10% margin = $6.42M."
    },
    {
      "id": "t6_n4",
      "section": "numerical",
      "tableData": {
        "caption": "Regional Sales & Staffing Summary (Q1–Q4)",
        "headers": [
          "Region",
          "Annual Revenue ($M)",
          "Staff Count",
          "Operating Margin"
        ],
        "rows": [
          [
            "North",
            "48.0",
            "160",
            "15%"
          ],
          [
            "South",
            "62.5",
            "250",
            "12%"
          ],
          [
            "East",
            "36.0",
            "120",
            "18%"
          ],
          [
            "West",
            "53.5",
            "200",
            "10%"
          ]
        ]
      },
      "question": "What percentage of total company staff works in the South region (to 1 decimal place)?",
      "options": [
        "34.2%",
        "31.3%",
        "36.5%",
        "29.8%",
        "33.3%"
      ],
      "answer": "34.2%",
      "explanation": "Total staff = 160 + 250 + 120 + 200 = 730. 250 / 730 = 34.25% ≈ 34.2%."
    },
    {
      "id": "t6_a1",
      "section": "abstract",
      "patternPrompt": "Subtraction Matrix: [ ■■■■ ] − [ ■■ ] = [ □□ ]   |   [ ■■■■■ ] − [ ■■ ] = [ ? ]",
      "question": "Applying the same horizontal rule, which block completes the second row?",
      "options": [
        "[ □□□ ]",
        "[ ■■■ ]",
        "[ □□ ]",
        "[ ■■■■■ ]"
      ],
      "answer": "[ □□□ ]",
      "explanation": "Subtracting the second count from the first leaves unshaded squares (5 − 2 = 3 unshaded)."
    },
    {
      "id": "t6_a2",
      "section": "abstract",
      "patternPrompt": "Inner/Outer Swap: [ (■) ] → [ [●] ] → [ (▲) ] → [ ? ]",
      "question": "Which pair follows the alternating bracket and inner-shape rule?",
      "options": [
        "[ [◆] ]",
        "[ (●) ]",
        "[ [■] ]",
        "[ (□) ]"
      ],
      "answer": "[ [◆] ]",
      "explanation": "Outer brackets alternate ( ) and [ ], while inner shaded shapes gain 1 side per step (4→circle/0→3→4 diamond)."
    },
    {
      "id": "t6_a3",
      "section": "abstract",
      "patternPrompt": "Count Conservation (6 shapes per box): [ ■ ●●●●● ] → [ □ ●●●● ] → [ ■ ●●● ] → [ ? ]",
      "question": "If a black square requires an odd number of circles and a white square requires an even number, which box is valid?",
      "options": [
        "[ □ ●● ]",
        "[ ■ ●● ]",
        "[ □ ●●● ]",
        "[ ■ ●●●● ]"
      ],
      "answer": "[ □ ●● ]",
      "explanation": "White square pairs with an even number of circles (2), continuing the −1 circle progression."
    },
    {
      "id": "t6_a4",
      "section": "abstract",
      "patternPrompt": "Grid Row Rule: Row 1: [ ○ | ⊗ | ● ]   Row 2: [ △ | ▲ | ◬ ]   Row 3: [ □ | ■ | ? ]",
      "question": "Each row contains one plain, one shaded, and one crossed/patterned shape. Which completes Row 3?",
      "options": [
        "[ ⊞ ]",
        "[ □ ]",
        "[ ■ ]",
        "[ ○ ]"
      ],
      "answer": "[ ⊞ ]",
      "explanation": "Row 3 already has plain (□) and shaded (■), so it needs the patterned square (⊞)."
    }
  ],
  "7": [
    {
      "id": "t7_v1",
      "section": "verbal",
      "passage": "For many years the hunt has been on to find an effective way to treat cancerous tumours using physical rather than chemical means. That hunt may now be over with the latest breakthrough made by Dr Jennifer West at Rice University in Houston, Texas. West has done tests on animals using a non-chemical procedure known as Photothermal Ablation. She injected millions of nanoparticles, which can absorb infrared light, into the animals' bloodstreams. These particles go straight to the tumours because, unlike healthy tissue, tumours have abnormal blood capillaries that will let them through. A few hours later an optical fibre is inserted into the tumour and a blast of infrared light is passed down the fibre, which heats the particles and effectively cooks the tumour.",
      "question": "Photothermal Ablation is the latest breakthrough in chemical treatment for cancer.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "False",
      "explanation": "The passage describes Photothermal Ablation as a 'non-chemical procedure'."
    },
    {
      "id": "t7_v2",
      "section": "verbal",
      "passage": "For many years the hunt has been on to find an effective way to treat cancerous tumours using physical rather than chemical means. That hunt may now be over with the latest breakthrough made by Dr Jennifer West at Rice University in Houston, Texas. West has done tests on animals using a non-chemical procedure known as Photothermal Ablation. She injected millions of nanoparticles, which can absorb infrared light, into the animals' bloodstreams. These particles go straight to the tumours because, unlike healthy tissue, tumours have abnormal blood capillaries that will let them through. A few hours later an optical fibre is inserted into the tumour and a blast of infrared light is passed down the fibre, which heats the particles and effectively cooks the tumour.",
      "question": "Nanoparticles are objects whose dimensions are measured in nanometres, or billionths of a metre.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "Cannot say",
      "explanation": "The dimensions of nanoparticles are not stated in the passage."
    },
    {
      "id": "t7_v3",
      "section": "verbal",
      "passage": "For many years the hunt has been on to find an effective way to treat cancerous tumours using physical rather than chemical means. That hunt may now be over with the latest breakthrough made by Dr Jennifer West at Rice University in Houston, Texas. West has done tests on animals using a non-chemical procedure known as Photothermal Ablation. She injected millions of nanoparticles, which can absorb infrared light, into the animals' bloodstreams. These particles go straight to the tumours because, unlike healthy tissue, tumours have abnormal blood capillaries that will let them through. A few hours later an optical fibre is inserted into the tumour and a blast of infrared light is passed down the fibre, which heats the particles and effectively cooks the tumour.",
      "question": "Nanoparticles can absorb infrared light.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "True",
      "explanation": "The passage explicitly states 'nanoparticles, which can absorb infrared light'."
    },
    {
      "id": "t7_v4",
      "section": "verbal",
      "passage": "O3b Networks (O3b being short for the other three billion who lack internet access) is a company in Jersey set up by Greg Wyler, former owner of Rwanda's national telephone company. His company intends to provide cheap, high-speed internet access to remote areas in developing countries, which up to now has been the reserve of developed countries. Mr Wyler plans to charge $500 per megabit per month, compared with the $4,000 charged by existing companies. Mr Wyler has so far raised €40m from investors, but this seems like a risky investment, especially as billions were lost on similar projects in the past. So why are people investing in the hope of finding customers in the world's poorest regions? The reason is that previous projects were over-ambitious and set out to provide global coverage, whereas O3b's project is far more modest in its optimism and its services will be available only to a 100km wide corridor around the equator, which happens to cover most developing countries. It will initially use just five satellites circling 8,000km above the equator and further expansion will be determined by customer appetite.",
      "question": "Greg Wyler had a background in telecoms.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "True",
      "explanation": "He is described as the former owner of Rwanda's national telephone company."
    },
    {
      "id": "t7_v5",
      "section": "verbal",
      "passage": "O3b Networks (O3b being short for the other three billion who lack internet access) is a company in Jersey set up by Greg Wyler, former owner of Rwanda's national telephone company. His company intends to provide cheap, high-speed internet access to remote areas in developing countries, which up to now has been the reserve of developed countries. Mr Wyler plans to charge $500 per megabit per month, compared with the $4,000 charged by existing companies. Mr Wyler has so far raised €40m from investors, but this seems like a risky investment, especially as billions were lost on similar projects in the past. So why are people investing in the hope of finding customers in the world's poorest regions? The reason is that previous projects were over-ambitious and set out to provide global coverage, whereas O3b's project is far more modest in its optimism and its services will be available only to a 100km wide corridor around the equator, which happens to cover most developing countries. It will initially use just five satellites circling 8,000km above the equator and further expansion will be determined by customer appetite.",
      "question": "The satellites for the project will cost €8m each.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "Cannot say",
      "explanation": "The passage mentions €40m raised and five satellites, but does not state individual satellite cost."
    },
    {
      "id": "t7_v6",
      "section": "verbal",
      "passage": "O3b Networks (O3b being short for the other three billion who lack internet access) is a company in Jersey set up by Greg Wyler, former owner of Rwanda's national telephone company. His company intends to provide cheap, high-speed internet access to remote areas in developing countries, which up to now has been the reserve of developed countries. Mr Wyler plans to charge $500 per megabit per month, compared with the $4,000 charged by existing companies. Mr Wyler has so far raised €40m from investors, but this seems like a risky investment, especially as billions were lost on similar projects in the past. So why are people investing in the hope of finding customers in the world's poorest regions? The reason is that previous projects were over-ambitious and set out to provide global coverage, whereas O3b's project is far more modest in its optimism and its services will be available only to a 100km wide corridor around the equator, which happens to cover most developing countries. It will initially use just five satellites circling 8,000km above the equator and further expansion will be determined by customer appetite.",
      "question": "The majority of developing countries lie within 100km of the equator.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "True",
      "explanation": "The passage states the 100km corridor around the equator 'happens to cover most developing countries'."
    },
    {
      "id": "t7_v7",
      "section": "verbal",
      "passage": "We have all heard about bullying in schools, but bullying in the workplace is a huge problem in the UK which results in nearly 19 million days of lost output per year and costs the country 6 billion pounds annually. Workplace bullying is the abuse of a position of power by one individual over another. Otherwise known as harassment, intimidation, aggression, coercive management and by other euphemisms, bullying in the workplace can take many forms involving gender, race or age. In a nutshell, workplace bullying means behaviour that is humiliating or offensive towards some individual. This kind of bullying ranges from violence to less obvious actions like deliberately ignoring a fellow worker.",
      "question": "Bullying in the workplace hinders UK economic output.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "True",
      "explanation": "It results in nearly 19 million days of lost output per year and costs £6 billion annually."
    },
    {
      "id": "t7_v8",
      "section": "verbal",
      "passage": "We have all heard about bullying in schools, but bullying in the workplace is a huge problem in the UK which results in nearly 19 million days of lost output per year and costs the country 6 billion pounds annually. Workplace bullying is the abuse of a position of power by one individual over another. Otherwise known as harassment, intimidation, aggression, coercive management and by other euphemisms, bullying in the workplace can take many forms involving gender, race or age. In a nutshell, workplace bullying means behaviour that is humiliating or offensive towards some individual. This kind of bullying ranges from violence to less obvious actions like deliberately ignoring a fellow worker.",
      "question": "Another name for workplace bullying is coercive management.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "True",
      "explanation": "Coercive management is listed as one of the terms workplace bullying is 'otherwise known as'."
    },
    {
      "id": "t7_n1",
      "section": "numerical",
      "tableData": {
        "caption": "Calewall Casino Revenue (£100,000s) & Attendance (100,000s)",
        "headers": [
          "Category",
          "2006",
          "2007",
          "2008",
          "2009"
        ],
        "rows": [
          [
            "Slot machines (£100k)",
            "1.3",
            "1.4",
            "1.8",
            "1.5"
          ],
          [
            "Roulette (£100k)",
            "0.8",
            "0.6",
            "0.6",
            "0.7"
          ],
          [
            "Other table games (£100k)",
            "4.4",
            "4.2",
            "4.5",
            "4.8"
          ],
          [
            "Attendance (100k people)",
            "14.6",
            "15.2",
            "15.8",
            "16.1"
          ]
        ]
      },
      "question": "How much did the combined revenue from Slot machines and Roulette differ from that of Other table games between 2006–2009 inclusive (in £millions)?",
      "options": [
        "0.9",
        "9.0",
        "9.2",
        "0.92",
        "None of these"
      ],
      "answer": "0.92",
      "explanation": "Slot machines (6.0) + Roulette (2.7) = 8.7 (£100k). Other table games = 17.9 (£100k). Difference = 9.2 (£100k) = £0.92 million."
    },
    {
      "id": "t7_n2",
      "section": "numerical",
      "tableData": {
        "caption": "Calewall Casino Revenue (£100,000s) & Attendance (100,000s)",
        "headers": [
          "Category",
          "2006",
          "2007",
          "2008",
          "2009"
        ],
        "rows": [
          [
            "Slot machines (£100k)",
            "1.3",
            "1.4",
            "1.8",
            "1.5"
          ],
          [
            "Roulette (£100k)",
            "0.8",
            "0.6",
            "0.6",
            "0.7"
          ],
          [
            "Other table games (£100k)",
            "4.4",
            "4.2",
            "4.5",
            "4.8"
          ],
          [
            "Attendance (100k people)",
            "14.6",
            "15.2",
            "15.8",
            "16.1"
          ]
        ]
      },
      "question": "What was the average amount gambled on Slot machines in 2007 by each individual who attended Calewall casino?",
      "options": [
        "£90.00",
        "£9.00",
        "£0.90",
        "£900.00",
        "£0.09"
      ],
      "answer": "£0.09",
      "explanation": "£140,000 / 1,520,000 people ≈ £0.09 per person."
    },
    {
      "id": "t7_n3",
      "section": "numerical",
      "tableData": {
        "caption": "Calewall Casino Revenue (£100,000s) & Attendance (100,000s)",
        "headers": [
          "Category",
          "2006",
          "2007",
          "2008",
          "2009"
        ],
        "rows": [
          [
            "Slot machines (£100k)",
            "1.3",
            "1.4",
            "1.8",
            "1.5"
          ],
          [
            "Roulette (£100k)",
            "0.8",
            "0.6",
            "0.6",
            "0.7"
          ],
          [
            "Other table games (£100k)",
            "4.4",
            "4.2",
            "4.5",
            "4.8"
          ],
          [
            "Attendance (100k people)",
            "14.6",
            "15.2",
            "15.8",
            "16.1"
          ]
        ]
      },
      "question": "There is a £15 entrance fee for each person gambling at Calewall casino. In which year, or years, was the entrance fee revenue less than £23 million?",
      "options": [
        "2006, 2007",
        "2007, 2008",
        "2007",
        "2006",
        "None of these"
      ],
      "answer": "2006, 2007",
      "explanation": "2006: 1.46M × £15 = £21.9M (< £23M). 2007: 1.52M × £15 = £22.8M (< £23M)."
    },
    {
      "id": "t7_n4",
      "section": "numerical",
      "tableData": {
        "caption": "Calewall Casino Revenue (£100,000s) & Attendance (100,000s)",
        "headers": [
          "Category",
          "2006",
          "2007",
          "2008",
          "2009"
        ],
        "rows": [
          [
            "Slot machines (£100k)",
            "1.3",
            "1.4",
            "1.8",
            "1.5"
          ],
          [
            "Roulette (£100k)",
            "0.8",
            "0.6",
            "0.6",
            "0.7"
          ],
          [
            "Other table games (£100k)",
            "4.4",
            "4.2",
            "4.5",
            "4.8"
          ],
          [
            "Attendance (100k people)",
            "14.6",
            "15.2",
            "15.8",
            "16.1"
          ]
        ]
      },
      "question": "What percentage of total gaming revenue in 2008 came from Slot machines (to 1 decimal place)?",
      "options": [
        "26.1%",
        "24.5%",
        "28.3%",
        "21.8%",
        "25.0%"
      ],
      "answer": "26.1%",
      "explanation": "2008 total = 1.8 + 0.6 + 4.5 = 6.9. Slot share = 1.8 / 6.9 = 26.09% ≈ 26.1%."
    },
    {
      "id": "t7_a1",
      "section": "abstract",
      "patternPrompt": "Sequence: [ ▲ ] → [ ▲▲ ] → [ ▲▲▲ ] → [ ? ]",
      "question": "Which figure logically completes the sequence?",
      "options": [
        "[ ▲▲▲▲ ]",
        "[ ▲▲ ]",
        "[ ▼▼▼▼ ]",
        "[ ▲ ]"
      ],
      "answer": "[ ▲▲▲▲ ]",
      "explanation": "Each step adds one upright triangle (+1)."
    },
    {
      "id": "t7_a2",
      "section": "abstract",
      "patternPrompt": "Clockwise Rotation (90° per step): [ ⬆ ] → [ ➡ ] → [ ⬇ ] → [ ? ]",
      "question": "Which arrow completes the rotation series?",
      "options": [
        "[ ⬅ ]",
        "[ ⬆ ]",
        "[ ↗ ]",
        "[ ⬇ ]"
      ],
      "answer": "[ ⬅ ]",
      "explanation": "Rotating 90° clockwise from Down (⬇) points Left (⬅)."
    },
    {
      "id": "t7_a3",
      "section": "abstract",
      "patternPrompt": "Alternating Shading & Sides: [ ○ ] → [ ● ] → [ △ ] → [ ▲ ] → [ □ ] → [ ? ]",
      "question": "Which shape continues the alternating rule?",
      "options": [
        "[ ■ ]",
        "[ ○ ]",
        "[ ▲ ]",
        "[ ◇ ]"
      ],
      "answer": "[ ■ ]",
      "explanation": "Shapes increase sides (circle, triangle, square) in unshaded/shaded pairs."
    },
    {
      "id": "t7_a4",
      "section": "abstract",
      "patternPrompt": "45° Clockwise Step: [ ↑ ] → [ ↗ ] → [ → ] → [ ↘ ] → [ ? ]",
      "question": "Which arrow comes next in the sequence?",
      "options": [
        "[ ↓ ]",
        "[ ↙ ]",
        "[ ← ]",
        "[ ↑ ]"
      ],
      "answer": "[ ↓ ]",
      "explanation": "Each step rotates 45° clockwise; 45° clockwise from ↘ is ↓."
    }
  ],
  "8": [
    {
      "id": "t8_v1",
      "section": "verbal",
      "passage": "An effective PR campaign requires precise, clear communication between the client and PR officer. The client should disclose detailed information to the PR officer, including the company's history, goals, and current business plan. It is especially important to disclose any potentially problematic issues. The company should be prepared to dedicate the necessary time and resources of its senior management, as well as sufficient finances, to the campaign.\n\nThe perfect PR message will be consistent, with each new approach reinforcing the key objectives of the company. If new developments do arise, the PR officer should be fully briefed as soon as possible. It is essential to keep to a clear schedule, leaving adequate time available for approval of copy. Seizing opportunities when they arise is key to the success of the campaign.",
      "question": "Not disclosing a full company history to the PR officer will result in a failed campaign.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "Cannot say",
      "explanation": "Disclosing company history is advised, but the passage does not state non-disclosure guarantees failure."
    },
    {
      "id": "t8_v2",
      "section": "verbal",
      "passage": "An effective PR campaign requires precise, clear communication between the client and PR officer. The client should disclose detailed information to the PR officer, including the company's history, goals, and current business plan. It is especially important to disclose any potentially problematic issues. The company should be prepared to dedicate the necessary time and resources of its senior management, as well as sufficient finances, to the campaign.\n\nThe perfect PR message will be consistent, with each new approach reinforcing the key objectives of the company. If new developments do arise, the PR officer should be fully briefed as soon as possible. It is essential to keep to a clear schedule, leaving adequate time available for approval of copy. Seizing opportunities when they arise is key to the success of the campaign.",
      "question": "It is recommended to wait before taking advantage of any new opportunities, to make certain they would be of benefit to the campaign.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "False",
      "explanation": "The passage states: 'Seizing opportunities when they arise is key to the success of the campaign.'"
    },
    {
      "id": "t8_v3",
      "section": "verbal",
      "passage": "The secret to success in business is entrepreneurial spirit at all levels of the company. Employees who are identified as entrepreneurs in their own right are more motivated – their own financial success becomes integrated with the company's. Those who are oriented towards personal entrepreneurship will work long hours to develop their own tried-and-tested business practices and strategies, contributing as willing partners to the achievements of the company as a whole.\n\nOrientation and value-formation training can induce this kind of thinking in new staff recruits, inculcating the notion of how quickly it is possible to achieve financial security through hard work and innovative business approaches, combined with the impression that to miss out on opportunities for such rapid economic and social advancement would be at best unwise and at worst catastrophic.",
      "question": "Employees instilled with the idea of personal entrepreneurship will be less willing to contribute to the success of the company as a whole.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "False",
      "explanation": "They contribute 'as willing partners to the achievements of the company as a whole'."
    },
    {
      "id": "t8_v4",
      "section": "verbal",
      "passage": "The secret to success in business is entrepreneurial spirit at all levels of the company. Employees who are identified as entrepreneurs in their own right are more motivated – their own financial success becomes integrated with the company's. Those who are oriented towards personal entrepreneurship will work long hours to develop their own tried-and-tested business practices and strategies, contributing as willing partners to the achievements of the company as a whole.\n\nOrientation and value-formation training can induce this kind of thinking in new staff recruits, inculcating the notion of how quickly it is possible to achieve financial security through hard work and innovative business approaches, combined with the impression that to miss out on opportunities for such rapid economic and social advancement would be at best unwise and at worst catastrophic.",
      "question": "New staff members can be indoctrinated with the virtues of entrepreneurship.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "True",
      "explanation": "Orientation and value-formation training can induce this thinking in new staff recruits."
    },
    {
      "id": "t8_v5",
      "section": "verbal",
      "passage": "The secret to success in business is entrepreneurial spirit at all levels of the company. Employees who are identified as entrepreneurs in their own right are more motivated – their own financial success becomes integrated with the company's. Those who are oriented towards personal entrepreneurship will work long hours to develop their own tried-and-tested business practices and strategies, contributing as willing partners to the achievements of the company as a whole.\n\nOrientation and value-formation training can induce this kind of thinking in new staff recruits, inculcating the notion of how quickly it is possible to achieve financial security through hard work and innovative business approaches, combined with the impression that to miss out on opportunities for such rapid economic and social advancement would be at best unwise and at worst catastrophic.",
      "question": "Employees encouraged to think of themselves as entrepreneurs work fewer hours than other staff members.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "Cannot say",
      "explanation": "The passage says they work long hours, but makes no direct comparison with other staff members."
    },
    {
      "id": "t8_v6",
      "section": "verbal",
      "passage": "For ambitious employees, a good relationship with their immediate boss is crucial. A bad relationship can lead to missed opportunities for promotion, and even damage professional reputations. A boss who possesses a thorough understanding of the company's future direction and ultimate goals is the person best equipped to help an employee achieve success.\n\nCommunication is key. It is important to understand a boss's personal goals and priorities within the company, as well as their individual management approach. Clarifying instructions, anticipating needs, requesting feedback, and accepting criticism gracefully all help to build a solid working relationship.\n\nOn the other hand, artificial flattery or excessive deference are tactics unlikely to impress if promotion is the goal – a good employee should demonstrate the potential to be an equally effective boss.",
      "question": "Employees must reject criticism to build a good working relationship with their boss.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "False",
      "explanation": "Accepting criticism gracefully helps build a solid working relationship."
    },
    {
      "id": "t8_v7",
      "section": "verbal",
      "passage": "For ambitious employees, a good relationship with their immediate boss is crucial. A bad relationship can lead to missed opportunities for promotion, and even damage professional reputations. A boss who possesses a thorough understanding of the company's future direction and ultimate goals is the person best equipped to help an employee achieve success.\n\nCommunication is key. It is important to understand a boss's personal goals and priorities within the company, as well as their individual management approach. Clarifying instructions, anticipating needs, requesting feedback, and accepting criticism gracefully all help to build a solid working relationship.\n\nOn the other hand, artificial flattery or excessive deference are tactics unlikely to impress if promotion is the goal – a good employee should demonstrate the potential to be an equally effective boss.",
      "question": "A bad relationship with a boss can lead to missed opportunities, but does not risk an employee's reputation.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "False",
      "explanation": "The passage states a bad relationship can 'even damage professional reputations'."
    },
    {
      "id": "t8_v8",
      "section": "verbal",
      "passage": "For ambitious employees, a good relationship with their immediate boss is crucial. A bad relationship can lead to missed opportunities for promotion, and even damage professional reputations. A boss who possesses a thorough understanding of the company's future direction and ultimate goals is the person best equipped to help an employee achieve success.\n\nCommunication is key. It is important to understand a boss's personal goals and priorities within the company, as well as their individual management approach. Clarifying instructions, anticipating needs, requesting feedback, and accepting criticism gracefully all help to build a solid working relationship.\n\nOn the other hand, artificial flattery or excessive deference are tactics unlikely to impress if promotion is the goal – a good employee should demonstrate the potential to be an equally effective boss.",
      "question": "Flattering the boss can be an effective approach for an employee seeking promotion.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "Cannot say",
      "explanation": "The passage only says 'artificial flattery' is unlikely to impress, without commenting on sincere flattery."
    },
    {
      "id": "t8_n1",
      "section": "numerical",
      "tableData": {
        "caption": "2009 R&D Expenditure Breakdown (£thousands)",
        "headers": [
          "Department",
          "2009 Spend (£k)",
          "2010 Projected Change"
        ],
        "rows": [
          [
            "Biotech Research",
            "425.9",
            "+2.0%"
          ],
          [
            "Materials Lab",
            "672.8",
            "+1.5%"
          ],
          [
            "Software Systems",
            "215.5",
            "+3.0%"
          ],
          [
            "Clean Energy",
            "1056.0",
            "+0.8%"
          ],
          [
            "Logistics & QA",
            "156.4",
            "-1.0%"
          ]
        ]
      },
      "question": "What was the total R&D spend across all five departments in 2009?",
      "options": [
        "£2,526,600",
        "£2,483,400",
        "£2,513,200",
        "£2,370,200",
        "£2,610,000"
      ],
      "answer": "£2,526,600",
      "explanation": "425.9 + 672.8 + 215.5 + 1056.0 + 156.4 = 2,526.6 (£thousands) = £2,526,600."
    },
    {
      "id": "t8_n2",
      "section": "numerical",
      "tableData": {
        "caption": "2009 R&D Expenditure Breakdown (£thousands)",
        "headers": [
          "Department",
          "2009 Spend (£k)",
          "2010 Projected Change"
        ],
        "rows": [
          [
            "Biotech Research",
            "425.9",
            "+2.0%"
          ],
          [
            "Materials Lab",
            "672.8",
            "+1.5%"
          ],
          [
            "Software Systems",
            "215.5",
            "+3.0%"
          ],
          [
            "Clean Energy",
            "1056.0",
            "+0.8%"
          ],
          [
            "Logistics & QA",
            "156.4",
            "-1.0%"
          ]
        ]
      },
      "question": "If R&D overheads in 2009 were 12% of total spend (£2,526,600), how much remained after overheads?",
      "options": [
        "£2,223,408",
        "£303,192",
        "£2,211,915",
        "£2,198,400",
        "£2,250,000"
      ],
      "answer": "£2,223,408",
      "explanation": "88% of £2,526,600 = £2,223,408."
    },
    {
      "id": "t8_n3",
      "section": "numerical",
      "tableData": {
        "caption": "2009 R&D Expenditure Breakdown (£thousands)",
        "headers": [
          "Department",
          "2009 Spend (£k)",
          "2010 Projected Change"
        ],
        "rows": [
          [
            "Biotech Research",
            "425.9",
            "+2.0%"
          ],
          [
            "Materials Lab",
            "672.8",
            "+1.5%"
          ],
          [
            "Software Systems",
            "215.5",
            "+3.0%"
          ],
          [
            "Clean Energy",
            "1056.0",
            "+0.8%"
          ],
          [
            "Logistics & QA",
            "156.4",
            "-1.0%"
          ]
        ]
      },
      "question": "What is the projected 2010 spend for Software Systems (to the nearest £100)?",
      "options": [
        "£222,000",
        "£221,500",
        "£218,500",
        "£220,000",
        "£223,200"
      ],
      "answer": "£222,000",
      "explanation": "£215,500 × 1.03 = £221,965 ≈ £222,000."
    },
    {
      "id": "t8_n4",
      "section": "numerical",
      "tableData": {
        "caption": "2009 R&D Expenditure Breakdown (£thousands)",
        "headers": [
          "Department",
          "2009 Spend (£k)",
          "2010 Projected Change"
        ],
        "rows": [
          [
            "Biotech Research",
            "425.9",
            "+2.0%"
          ],
          [
            "Materials Lab",
            "672.8",
            "+1.5%"
          ],
          [
            "Software Systems",
            "215.5",
            "+3.0%"
          ],
          [
            "Clean Energy",
            "1056.0",
            "+0.8%"
          ],
          [
            "Logistics & QA",
            "156.4",
            "-1.0%"
          ]
        ]
      },
      "question": "What is the ratio of Clean Energy spend to Biotech Research spend in 2009 (to 2 decimal places)?",
      "options": [
        "2.48 : 1",
        "2.15 : 1",
        "1.57 : 1",
        "3.12 : 1",
        "2.62 : 1"
      ],
      "answer": "2.48 : 1",
      "explanation": "1056.0 / 425.9 = 2.479 ≈ 2.48 : 1."
    },
    {
      "id": "t8_a1",
      "section": "abstract",
      "patternPrompt": "Subtraction Matrix: [ ■■■■ ] − [ ■■ ] = [ □□ ]   |   [ ■■■■■ ] − [ ■■ ] = [ ? ]",
      "question": "Applying the same horizontal rule, which block completes the second row?",
      "options": [
        "[ □□□ ]",
        "[ ■■■ ]",
        "[ □□ ]",
        "[ ■■■■■ ]"
      ],
      "answer": "[ □□□ ]",
      "explanation": "Subtracting the second count from the first leaves unshaded squares (5 − 2 = 3 unshaded)."
    },
    {
      "id": "t8_a2",
      "section": "abstract",
      "patternPrompt": "Inner/Outer Swap: [ (■) ] → [ [●] ] → [ (▲) ] → [ ? ]",
      "question": "Which pair follows the alternating bracket and inner-shape rule?",
      "options": [
        "[ [◆] ]",
        "[ (●) ]",
        "[ [■] ]",
        "[ (□) ]"
      ],
      "answer": "[ [◆] ]",
      "explanation": "Outer brackets alternate ( ) and [ ], while inner shaded shapes gain 1 side per step (4→circle/0→3→4 diamond)."
    },
    {
      "id": "t8_a3",
      "section": "abstract",
      "patternPrompt": "Count Conservation (6 shapes per box): [ ■ ●●●●● ] → [ □ ●●●● ] → [ ■ ●●● ] → [ ? ]",
      "question": "If a black square requires an odd number of circles and a white square requires an even number, which box is valid?",
      "options": [
        "[ □ ●● ]",
        "[ ■ ●● ]",
        "[ □ ●●● ]",
        "[ ■ ●●●● ]"
      ],
      "answer": "[ □ ●● ]",
      "explanation": "White square pairs with an even number of circles (2), continuing the −1 circle progression."
    },
    {
      "id": "t8_a4",
      "section": "abstract",
      "patternPrompt": "Grid Row Rule: Row 1: [ ○ | ⊗ | ● ]   Row 2: [ △ | ▲ | ◬ ]   Row 3: [ □ | ■ | ? ]",
      "question": "Each row contains one plain, one shaded, and one crossed/patterned shape. Which completes Row 3?",
      "options": [
        "[ ⊞ ]",
        "[ □ ]",
        "[ ■ ]",
        "[ ○ ]"
      ],
      "answer": "[ ⊞ ]",
      "explanation": "Row 3 already has plain (□) and shaded (■), so it needs the patterned square (⊞)."
    }
  ],
  "9": [
    {
      "id": "t9_v1",
      "section": "verbal",
      "passage": "Open-source software should not be confused with freeware, or software that is available to install free of charge. While most open-source software is free, there are many other criteria – namely that the source code must be available to the general public via an open-source license, and that anyone is allowed to modify it. Any modifications made must also be distributed under the same terms as the original software. Proponents of the open-source movement believe this collaborative development methodology results in quicker improvements and software that can be easily adapted to users' needs. Financial savings are another main benefit of open-source software. Because numerous programmers are able to identify and fix problems, advocates believe open-source software is more reliable than proprietary software.\n\nThe majority of commercial software protects its source code to prevent competitors from developing a competing product. By only making a compiled, ready-to-run version available, software manufacturers retain full control over their product, which they argue ensures higher levels of quality and security. End-users must purchase a license fee, and typically benefit from a warranty and technical support. Although open-source software does not charge license fees to fund its development, it does not follow that it cannot be commercially viable. Developers charge for installation, training and technical support. Alternatively, licenses for add-ons and additional software may be sold.",
      "question": "It is prohibited to modify free open-source software and then license it for a fee.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "True",
      "explanation": "Any modifications must be distributed under the same terms as the original software."
    },
    {
      "id": "t9_v2",
      "section": "verbal",
      "passage": "The Ring of Fire is an area of frequent seismic and volcanic activity that encircles the Pacific basin. Approximately 90% of the world's earthquakes occur in this zone, including the largest ever recorded – Chile's 1960 Valdivia earthquake. There are an estimated 452 volcanoes – 75% of the world's total – located in this 40,000 km belt. On its Eastern side, the Ring of Fire stretches along South and Central America up to Canada and Alaska, and includes California's well-known San Andreas fault zone. To the west of the Pacific, it extends from Russia down to Japan, the Philippines, Indonesia and New Zealand. The Ring of Fire finishes in Antarctica, which is home to Mount Erebus, the world's southern-most active volcano.\n\nThe volcanic eruptions and earthquakes that characterise the Ring of Fire can be explained by plate tectonics, a unifying geological theory first expounded in the 1960s. The Earth's surface is comprised of tectonic plates that change size and shift over time. Earthquakes are caused when plates that are pushing against each other suddenly slip. Volcanoes occur only when two adjacent plates converge and one plate slides under the other, a process known as subduction. As it is pushed deeper into the Earth, the subducted plate encounters high temperatures and eventually molten rock rises to the surface and erupts.",
      "question": "Mexico is located along the eastern side of the Ring of Fire.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "Cannot say",
      "explanation": "Mexico is not explicitly mentioned in the passage."
    },
    {
      "id": "t9_v3",
      "section": "verbal",
      "passage": "The Ring of Fire is an area of frequent seismic and volcanic activity that encircles the Pacific basin. Approximately 90% of the world's earthquakes occur in this zone, including the largest ever recorded – Chile's 1960 Valdivia earthquake. There are an estimated 452 volcanoes – 75% of the world's total – located in this 40,000 km belt. On its Eastern side, the Ring of Fire stretches along South and Central America up to Canada and Alaska, and includes California's well-known San Andreas fault zone. To the west of the Pacific, it extends from Russia down to Japan, the Philippines, Indonesia and New Zealand. The Ring of Fire finishes in Antarctica, which is home to Mount Erebus, the world's southern-most active volcano.\n\nThe volcanic eruptions and earthquakes that characterise the Ring of Fire can be explained by plate tectonics, a unifying geological theory first expounded in the 1960s. The Earth's surface is comprised of tectonic plates that change size and shift over time. Earthquakes are caused when plates that are pushing against each other suddenly slip. Volcanoes occur only when two adjacent plates converge and one plate slides under the other, a process known as subduction. As it is pushed deeper into the Earth, the subducted plate encounters high temperatures and eventually molten rock rises to the surface and erupts.",
      "question": "Subduction occurs whenever two tectonic plates move in opposite directions.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "Cannot say",
      "explanation": "Subduction occurs when two adjacent plates converge and one slides under the other."
    },
    {
      "id": "t9_v4",
      "section": "verbal",
      "passage": "The Ring of Fire is an area of frequent seismic and volcanic activity that encircles the Pacific basin. Approximately 90% of the world's earthquakes occur in this zone, including the largest ever recorded – Chile's 1960 Valdivia earthquake. There are an estimated 452 volcanoes – 75% of the world's total – located in this 40,000 km belt. On its Eastern side, the Ring of Fire stretches along South and Central America up to Canada and Alaska, and includes California's well-known San Andreas fault zone. To the west of the Pacific, it extends from Russia down to Japan, the Philippines, Indonesia and New Zealand. The Ring of Fire finishes in Antarctica, which is home to Mount Erebus, the world's southern-most active volcano.\n\nThe volcanic eruptions and earthquakes that characterise the Ring of Fire can be explained by plate tectonics, a unifying geological theory first expounded in the 1960s. The Earth's surface is comprised of tectonic plates that change size and shift over time. Earthquakes are caused when plates that are pushing against each other suddenly slip. Volcanoes occur only when two adjacent plates converge and one plate slides under the other, a process known as subduction. As it is pushed deeper into the Earth, the subducted plate encounters high temperatures and eventually molten rock rises to the surface and erupts.",
      "question": "There are no volcanoes further south than Mount Erebus.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "Cannot say",
      "explanation": "Mount Erebus is the southern-most active volcano; dormant volcanoes could exist further south."
    },
    {
      "id": "t9_v5",
      "section": "verbal",
      "passage": "The Ring of Fire is an area of frequent seismic and volcanic activity that encircles the Pacific basin. Approximately 90% of the world's earthquakes occur in this zone, including the largest ever recorded – Chile's 1960 Valdivia earthquake. There are an estimated 452 volcanoes – 75% of the world's total – located in this 40,000 km belt. On its Eastern side, the Ring of Fire stretches along South and Central America up to Canada and Alaska, and includes California's well-known San Andreas fault zone. To the west of the Pacific, it extends from Russia down to Japan, the Philippines, Indonesia and New Zealand. The Ring of Fire finishes in Antarctica, which is home to Mount Erebus, the world's southern-most active volcano.\n\nThe volcanic eruptions and earthquakes that characterise the Ring of Fire can be explained by plate tectonics, a unifying geological theory first expounded in the 1960s. The Earth's surface is comprised of tectonic plates that change size and shift over time. Earthquakes are caused when plates that are pushing against each other suddenly slip. Volcanoes occur only when two adjacent plates converge and one plate slides under the other, a process known as subduction. As it is pushed deeper into the Earth, the subducted plate encounters high temperatures and eventually molten rock rises to the surface and erupts.",
      "question": "Molten rock rises during a volcanic eruption.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "True",
      "explanation": "The final sentence states 'molten rock rises to the surface and erupts'."
    },
    {
      "id": "t9_v6",
      "section": "verbal",
      "passage": "The Ring of Fire is an area of frequent seismic and volcanic activity that encircles the Pacific basin. Approximately 90% of the world's earthquakes occur in this zone, including the largest ever recorded – Chile's 1960 Valdivia earthquake. There are an estimated 452 volcanoes – 75% of the world's total – located in this 40,000 km belt. On its Eastern side, the Ring of Fire stretches along South and Central America up to Canada and Alaska, and includes California's well-known San Andreas fault zone. To the west of the Pacific, it extends from Russia down to Japan, the Philippines, Indonesia and New Zealand. The Ring of Fire finishes in Antarctica, which is home to Mount Erebus, the world's southern-most active volcano.\n\nThe volcanic eruptions and earthquakes that characterise the Ring of Fire can be explained by plate tectonics, a unifying geological theory first expounded in the 1960s. The Earth's surface is comprised of tectonic plates that change size and shift over time. Earthquakes are caused when plates that are pushing against each other suddenly slip. Volcanoes occur only when two adjacent plates converge and one plate slides under the other, a process known as subduction. As it is pushed deeper into the Earth, the subducted plate encounters high temperatures and eventually molten rock rises to the surface and erupts.",
      "question": "The world's most severe earthquakes and volcanic eruptions occur within the Ring of Fire.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "Cannot say",
      "explanation": "The largest recorded earthquake occurred there, but the passage does not state the most severe volcanic eruption did."
    },
    {
      "id": "t9_v7",
      "section": "verbal",
      "passage": "Humans have hunted whales for thousands of years, but in the 18th and 19th centuries whaling became an important industry, due to high demand for whale oil. Even after industrialisation, whaling carried on at unsustainable levels and by the mid-twentieth century whale populations had severely declined. The International Whaling Commission (IWC) was established in 1946 to ensure the conservation of whales and to oversee the development of the whaling industry.\n\nIn 1986, the IWC imposed a moratorium on commercial whaling to prevent the extinction of endangered whale species. As a result of the ban, whale stocks have recovered and thus some countries advocate the lifting of restrictions. Using loopholes in the moratorium, Japan, Norway and Iceland currently engage in commercial whaling and vigorously defend the practice as part of their cultural heritage. Anti-whaling activists, however, oppose whaling on ethical grounds. They argue that whales remain vulnerable, and that whales' intelligence gives them intrinsic value.\n\nSo intense is the whaling debate that the IWC, which requires a 75% vote to overturn the ban, has reached a stalemate. Even within nations backing a return to commercial whaling the issue is divisive. Not only has demand for whale meat declined, whale-watching has become a popular tourist activity, and an end to restrictions could threaten this profitable industry.",
      "question": "The International Whaling Commission is a regulatory organisation covering both commercial and environmental interests.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "True",
      "explanation": "Established 'to ensure the conservation of whales and to oversee the development of the whaling industry'."
    },
    {
      "id": "t9_v8",
      "section": "verbal",
      "passage": "Humans have hunted whales for thousands of years, but in the 18th and 19th centuries whaling became an important industry, due to high demand for whale oil. Even after industrialisation, whaling carried on at unsustainable levels and by the mid-twentieth century whale populations had severely declined. The International Whaling Commission (IWC) was established in 1946 to ensure the conservation of whales and to oversee the development of the whaling industry.\n\nIn 1986, the IWC imposed a moratorium on commercial whaling to prevent the extinction of endangered whale species. As a result of the ban, whale stocks have recovered and thus some countries advocate the lifting of restrictions. Using loopholes in the moratorium, Japan, Norway and Iceland currently engage in commercial whaling and vigorously defend the practice as part of their cultural heritage. Anti-whaling activists, however, oppose whaling on ethical grounds. They argue that whales remain vulnerable, and that whales' intelligence gives them intrinsic value.\n\nSo intense is the whaling debate that the IWC, which requires a 75% vote to overturn the ban, has reached a stalemate. Even within nations backing a return to commercial whaling the issue is divisive. Not only has demand for whale meat declined, whale-watching has become a popular tourist activity, and an end to restrictions could threaten this profitable industry.",
      "question": "Industrialisation led to reduced demand for whale oil in the twentieth century.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "Cannot say",
      "explanation": "The passage does not state whether industrialisation reduced demand for whale oil."
    },
    {
      "id": "t9_n1",
      "section": "numerical",
      "tableData": {
        "caption": "Regional Sales & Staffing Summary (Q1–Q4)",
        "headers": [
          "Region",
          "Annual Revenue ($M)",
          "Staff Count",
          "Operating Margin"
        ],
        "rows": [
          [
            "North",
            "48.0",
            "160",
            "15%"
          ],
          [
            "South",
            "62.5",
            "250",
            "12%"
          ],
          [
            "East",
            "36.0",
            "120",
            "18%"
          ],
          [
            "West",
            "53.5",
            "200",
            "10%"
          ]
        ]
      },
      "question": "Which region generates the highest revenue per staff member?",
      "options": [
        "North",
        "East",
        "West",
        "South",
        "North and East tie"
      ],
      "answer": "North and East tie",
      "explanation": "North: $48.0M / 160 = $300k/staff. East: $36.0M / 120 = $300k/staff."
    },
    {
      "id": "t9_n2",
      "section": "numerical",
      "tableData": {
        "caption": "Regional Sales & Staffing Summary (Q1–Q4)",
        "headers": [
          "Region",
          "Annual Revenue ($M)",
          "Staff Count",
          "Operating Margin"
        ],
        "rows": [
          [
            "North",
            "48.0",
            "160",
            "15%"
          ],
          [
            "South",
            "62.5",
            "250",
            "12%"
          ],
          [
            "East",
            "36.0",
            "120",
            "18%"
          ],
          [
            "West",
            "53.5",
            "200",
            "10%"
          ]
        ]
      },
      "question": "What is the combined operating profit across all four regions?",
      "options": [
        "$26.53M",
        "$25.00M",
        "$27.48M",
        "$24.15M",
        "$28.10M"
      ],
      "answer": "$26.53M",
      "explanation": "North ($7.20M) + South ($7.50M) + East ($6.48M) + West ($5.35M) = $26.53M."
    },
    {
      "id": "t9_n3",
      "section": "numerical",
      "tableData": {
        "caption": "Regional Sales & Staffing Summary (Q1–Q4)",
        "headers": [
          "Region",
          "Annual Revenue ($M)",
          "Staff Count",
          "Operating Margin"
        ],
        "rows": [
          [
            "North",
            "48.0",
            "160",
            "15%"
          ],
          [
            "South",
            "62.5",
            "250",
            "12%"
          ],
          [
            "East",
            "36.0",
            "120",
            "18%"
          ],
          [
            "West",
            "53.5",
            "200",
            "10%"
          ]
        ]
      },
      "question": "If West region increases revenue by 20% while keeping its 10% operating margin unchanged, what will its new operating profit be?",
      "options": [
        "$6.42M",
        "$5.89M",
        "$6.00M",
        "$6.75M",
        "$5.35M"
      ],
      "answer": "$6.42M",
      "explanation": "$53.5M × 1.20 = $64.2M revenue; 10% margin = $6.42M."
    },
    {
      "id": "t9_n4",
      "section": "numerical",
      "tableData": {
        "caption": "Regional Sales & Staffing Summary (Q1–Q4)",
        "headers": [
          "Region",
          "Annual Revenue ($M)",
          "Staff Count",
          "Operating Margin"
        ],
        "rows": [
          [
            "North",
            "48.0",
            "160",
            "15%"
          ],
          [
            "South",
            "62.5",
            "250",
            "12%"
          ],
          [
            "East",
            "36.0",
            "120",
            "18%"
          ],
          [
            "West",
            "53.5",
            "200",
            "10%"
          ]
        ]
      },
      "question": "What percentage of total company staff works in the South region (to 1 decimal place)?",
      "options": [
        "34.2%",
        "31.3%",
        "36.5%",
        "29.8%",
        "33.3%"
      ],
      "answer": "34.2%",
      "explanation": "Total staff = 160 + 250 + 120 + 200 = 730. 250 / 730 = 34.25% ≈ 34.2%."
    },
    {
      "id": "t9_a1",
      "section": "abstract",
      "patternPrompt": "Sequence: [ ▲ ] → [ ▲▲ ] → [ ▲▲▲ ] → [ ? ]",
      "question": "Which figure logically completes the sequence?",
      "options": [
        "[ ▲▲▲▲ ]",
        "[ ▲▲ ]",
        "[ ▼▼▼▼ ]",
        "[ ▲ ]"
      ],
      "answer": "[ ▲▲▲▲ ]",
      "explanation": "Each step adds one upright triangle (+1)."
    },
    {
      "id": "t9_a2",
      "section": "abstract",
      "patternPrompt": "Clockwise Rotation (90° per step): [ ⬆ ] → [ ➡ ] → [ ⬇ ] → [ ? ]",
      "question": "Which arrow completes the rotation series?",
      "options": [
        "[ ⬅ ]",
        "[ ⬆ ]",
        "[ ↗ ]",
        "[ ⬇ ]"
      ],
      "answer": "[ ⬅ ]",
      "explanation": "Rotating 90° clockwise from Down (⬇) points Left (⬅)."
    },
    {
      "id": "t9_a3",
      "section": "abstract",
      "patternPrompt": "Alternating Shading & Sides: [ ○ ] → [ ● ] → [ △ ] → [ ▲ ] → [ □ ] → [ ? ]",
      "question": "Which shape continues the alternating rule?",
      "options": [
        "[ ■ ]",
        "[ ○ ]",
        "[ ▲ ]",
        "[ ◇ ]"
      ],
      "answer": "[ ■ ]",
      "explanation": "Shapes increase sides (circle, triangle, square) in unshaded/shaded pairs."
    },
    {
      "id": "t9_a4",
      "section": "abstract",
      "patternPrompt": "45° Clockwise Step: [ ↑ ] → [ ↗ ] → [ → ] → [ ↘ ] → [ ? ]",
      "question": "Which arrow comes next in the sequence?",
      "options": [
        "[ ↓ ]",
        "[ ↙ ]",
        "[ ← ]",
        "[ ↑ ]"
      ],
      "answer": "[ ↓ ]",
      "explanation": "Each step rotates 45° clockwise; 45° clockwise from ↘ is ↓."
    }
  ],
  "10": [
    {
      "id": "t10_v1",
      "section": "verbal",
      "passage": "Oil sands are most commonly found in Venezuela's Orinoco Basin and Alberta, Canada. Modern technology has made the extraction of crude bitumen, or unconventional oil, from these oil sands much easier. The crude oil that is extracted from traditional oil wells is a free-flowing mixture of hydrocarbons, whereas oil sands yield a highly viscous form of petroleum. Increasing world demand for oil and higher petrol prices have made the economic viability of extracting oil sands approach that of conventional oil.\n\nOil sands have been described as one of the dirtiest sources of fuel. Compared to conventional oil, four times the amount of greenhouse gases are generated from the extraction of bitumen from oil sands. Additionally there is an impact on the local environment. Tailing ponds of toxic waste are created whenever the tar sands are washed with water.\n\nProponents of oil sands development point to the land that has already been reclaimed following oil sands development. Also, that there will be considerably less surface impact once technology innovations have allowed oil sand reserves to be drilled rather than mined.",
      "question": "Extracting bitumen from conventional oil generates four times the level of greenhouse gases than extracting from oil sands.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "False",
      "explanation": "It is the reverse: bitumen from oil sands generates four times the greenhouse gases of conventional oil."
    },
    {
      "id": "t10_v2",
      "section": "verbal",
      "passage": "Chronic Fatigue Syndrome (CFS) is the widespread name for a disorder that is also called Myalgic Encephalomyelitis (ME), but many sufferers object to the name CFS on grounds that it does not reflect the severity of the illness. While profound fatigue is one symptom of this debilitating condition, there are many others, including muscle pain, headaches, and cognitive difficulties.\n\nIts nomenclature is not the only controversial aspect of CFS. Although an estimated 17 million people worldwide have CFS, its cause is unknown and a diagnostic test does not exist. Doctors must first rule out other conditions that share CFS's symptoms. As there is no cure for CFS, treatment tends to focus on alleviating symptoms, which can range from mild to severe. Despite the World Health Organisation classifying CFS as a neurological disease, there is much disagreement within the medical community. Some scientists believe that CFS originates from a virus, others argue that it stems from genetic predisposition, while still others believe that it is a psychiatric condition.\n\nBecause of continuing scepticism about CFS, patients welcomed a 2009 study that linked CFS and a XMRV retrovirus. What at first appeared to be a major scientific breakthrough, however, was disproven by further research – and XMRV is now thought to be a lab contaminant.",
      "question": "There is a lack of consensus within the medical community about CFS's symptoms.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "Cannot say",
      "explanation": "Disagreement is noted over its cause and classification, not its symptoms."
    },
    {
      "id": "t10_v3",
      "section": "verbal",
      "passage": "Chronic Fatigue Syndrome (CFS) is the widespread name for a disorder that is also called Myalgic Encephalomyelitis (ME), but many sufferers object to the name CFS on grounds that it does not reflect the severity of the illness. While profound fatigue is one symptom of this debilitating condition, there are many others, including muscle pain, headaches, and cognitive difficulties.\n\nIts nomenclature is not the only controversial aspect of CFS. Although an estimated 17 million people worldwide have CFS, its cause is unknown and a diagnostic test does not exist. Doctors must first rule out other conditions that share CFS's symptoms. As there is no cure for CFS, treatment tends to focus on alleviating symptoms, which can range from mild to severe. Despite the World Health Organisation classifying CFS as a neurological disease, there is much disagreement within the medical community. Some scientists believe that CFS originates from a virus, others argue that it stems from genetic predisposition, while still others believe that it is a psychiatric condition.\n\nBecause of continuing scepticism about CFS, patients welcomed a 2009 study that linked CFS and a XMRV retrovirus. What at first appeared to be a major scientific breakthrough, however, was disproven by further research – and XMRV is now thought to be a lab contaminant.",
      "question": "Many patients believe the name Myalgic Encephalomyelitis trivialises the condition.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "Cannot say",
      "explanation": "Sufferers object to the name CFS, not Myalgic Encephalomyelitis."
    },
    {
      "id": "t10_v4",
      "section": "verbal",
      "passage": "Chronic Fatigue Syndrome (CFS) is the widespread name for a disorder that is also called Myalgic Encephalomyelitis (ME), but many sufferers object to the name CFS on grounds that it does not reflect the severity of the illness. While profound fatigue is one symptom of this debilitating condition, there are many others, including muscle pain, headaches, and cognitive difficulties.\n\nIts nomenclature is not the only controversial aspect of CFS. Although an estimated 17 million people worldwide have CFS, its cause is unknown and a diagnostic test does not exist. Doctors must first rule out other conditions that share CFS's symptoms. As there is no cure for CFS, treatment tends to focus on alleviating symptoms, which can range from mild to severe. Despite the World Health Organisation classifying CFS as a neurological disease, there is much disagreement within the medical community. Some scientists believe that CFS originates from a virus, others argue that it stems from genetic predisposition, while still others believe that it is a psychiatric condition.\n\nBecause of continuing scepticism about CFS, patients welcomed a 2009 study that linked CFS and a XMRV retrovirus. What at first appeared to be a major scientific breakthrough, however, was disproven by further research – and XMRV is now thought to be a lab contaminant.",
      "question": "A 2009 study linking CFS with a retrovirus has now been discredited.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "True",
      "explanation": "The final sentence states the link was 'disproven by further research'."
    },
    {
      "id": "t10_v5",
      "section": "verbal",
      "passage": "Chronic Fatigue Syndrome (CFS) is the widespread name for a disorder that is also called Myalgic Encephalomyelitis (ME), but many sufferers object to the name CFS on grounds that it does not reflect the severity of the illness. While profound fatigue is one symptom of this debilitating condition, there are many others, including muscle pain, headaches, and cognitive difficulties.\n\nIts nomenclature is not the only controversial aspect of CFS. Although an estimated 17 million people worldwide have CFS, its cause is unknown and a diagnostic test does not exist. Doctors must first rule out other conditions that share CFS's symptoms. As there is no cure for CFS, treatment tends to focus on alleviating symptoms, which can range from mild to severe. Despite the World Health Organisation classifying CFS as a neurological disease, there is much disagreement within the medical community. Some scientists believe that CFS originates from a virus, others argue that it stems from genetic predisposition, while still others believe that it is a psychiatric condition.\n\nBecause of continuing scepticism about CFS, patients welcomed a 2009 study that linked CFS and a XMRV retrovirus. What at first appeared to be a major scientific breakthrough, however, was disproven by further research – and XMRV is now thought to be a lab contaminant.",
      "question": "The symptoms of Chronic Fatigue Syndrome are also attributable to other illnesses.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "True",
      "explanation": "Doctors must first rule out 'other conditions that share CFS's symptoms'."
    },
    {
      "id": "t10_v6",
      "section": "verbal",
      "passage": "Chronic Fatigue Syndrome (CFS) is the widespread name for a disorder that is also called Myalgic Encephalomyelitis (ME), but many sufferers object to the name CFS on grounds that it does not reflect the severity of the illness. While profound fatigue is one symptom of this debilitating condition, there are many others, including muscle pain, headaches, and cognitive difficulties.\n\nIts nomenclature is not the only controversial aspect of CFS. Although an estimated 17 million people worldwide have CFS, its cause is unknown and a diagnostic test does not exist. Doctors must first rule out other conditions that share CFS's symptoms. As there is no cure for CFS, treatment tends to focus on alleviating symptoms, which can range from mild to severe. Despite the World Health Organisation classifying CFS as a neurological disease, there is much disagreement within the medical community. Some scientists believe that CFS originates from a virus, others argue that it stems from genetic predisposition, while still others believe that it is a psychiatric condition.\n\nBecause of continuing scepticism about CFS, patients welcomed a 2009 study that linked CFS and a XMRV retrovirus. What at first appeared to be a major scientific breakthrough, however, was disproven by further research – and XMRV is now thought to be a lab contaminant.",
      "question": "CFS is a severely debilitating condition for 17 million people worldwide.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "Cannot say",
      "explanation": "An estimated 17 million people have CFS, with symptoms ranging from mild to severe."
    },
    {
      "id": "t10_v7",
      "section": "verbal",
      "passage": "There is no unifying theory to explain the experience of dreaming. Dreaming involves an altered state of consciousness that occurs during periods of REM (rapid eye movement) sleep. One of the most unusual features of this state is that most of the body's muscles are paralysed.\n\nThe most common sleeping pattern is for a period of REM sleep to be preceded by four stages of non-REM sleep, and for this to repeat itself up to five times a night. Most adults and children, if woken during REM sleep, will report that they were dreaming. Whilst the physiological stages of sleeping may be similar across adults and young children, the potential complexity of a child's dreams develops as they age – alongside their imagination.\n\nIt's difficult to prove that a dream is taking place – only after the fact can you know that you were dreaming. There are a small number of people, however, who do know when they are experiencing what is called a 'lucid' dream. The 'scanning hypothesis' posits that eyes move during REM sleep in accordance with the direction of gaze of one's dream. Research, for example with 'lucid' dreamers, has shown that eyes do point towards the action that a dreamer, having a goal-orientated dream, describes.",
      "question": "REM sleep tends to be preceded by non-REM sleep.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "True",
      "explanation": "The most common sleeping pattern is for REM sleep to be preceded by four stages of non-REM sleep."
    },
    {
      "id": "t10_v8",
      "section": "verbal",
      "passage": "There is no unifying theory to explain the experience of dreaming. Dreaming involves an altered state of consciousness that occurs during periods of REM (rapid eye movement) sleep. One of the most unusual features of this state is that most of the body's muscles are paralysed.\n\nThe most common sleeping pattern is for a period of REM sleep to be preceded by four stages of non-REM sleep, and for this to repeat itself up to five times a night. Most adults and children, if woken during REM sleep, will report that they were dreaming. Whilst the physiological stages of sleeping may be similar across adults and young children, the potential complexity of a child's dreams develops as they age – alongside their imagination.\n\nIt's difficult to prove that a dream is taking place – only after the fact can you know that you were dreaming. There are a small number of people, however, who do know when they are experiencing what is called a 'lucid' dream. The 'scanning hypothesis' posits that eyes move during REM sleep in accordance with the direction of gaze of one's dream. Research, for example with 'lucid' dreamers, has shown that eyes do point towards the action that a dreamer, having a goal-orientated dream, describes.",
      "question": "Eye muscles are the only muscles that are not paralysed during REM sleep.",
      "options": [
        "True",
        "False",
        "Cannot say"
      ],
      "answer": "Cannot say",
      "explanation": "Most of the body's muscles are paralysed, and eyes move, but other unparalysed muscles are not ruled out."
    },
    {
      "id": "t10_n1",
      "section": "numerical",
      "tableData": {
        "caption": "Calewall Casino Revenue (£100,000s) & Attendance (100,000s)",
        "headers": [
          "Category",
          "2006",
          "2007",
          "2008",
          "2009"
        ],
        "rows": [
          [
            "Slot machines (£100k)",
            "1.3",
            "1.4",
            "1.8",
            "1.5"
          ],
          [
            "Roulette (£100k)",
            "0.8",
            "0.6",
            "0.6",
            "0.7"
          ],
          [
            "Other table games (£100k)",
            "4.4",
            "4.2",
            "4.5",
            "4.8"
          ],
          [
            "Attendance (100k people)",
            "14.6",
            "15.2",
            "15.8",
            "16.1"
          ]
        ]
      },
      "question": "How much did the combined revenue from Slot machines and Roulette differ from that of Other table games between 2006–2009 inclusive (in £millions)?",
      "options": [
        "0.9",
        "9.0",
        "9.2",
        "0.92",
        "None of these"
      ],
      "answer": "0.92",
      "explanation": "Slot machines (6.0) + Roulette (2.7) = 8.7 (£100k). Other table games = 17.9 (£100k). Difference = 9.2 (£100k) = £0.92 million."
    },
    {
      "id": "t10_n2",
      "section": "numerical",
      "tableData": {
        "caption": "Calewall Casino Revenue (£100,000s) & Attendance (100,000s)",
        "headers": [
          "Category",
          "2006",
          "2007",
          "2008",
          "2009"
        ],
        "rows": [
          [
            "Slot machines (£100k)",
            "1.3",
            "1.4",
            "1.8",
            "1.5"
          ],
          [
            "Roulette (£100k)",
            "0.8",
            "0.6",
            "0.6",
            "0.7"
          ],
          [
            "Other table games (£100k)",
            "4.4",
            "4.2",
            "4.5",
            "4.8"
          ],
          [
            "Attendance (100k people)",
            "14.6",
            "15.2",
            "15.8",
            "16.1"
          ]
        ]
      },
      "question": "What was the average amount gambled on Slot machines in 2007 by each individual who attended Calewall casino?",
      "options": [
        "£90.00",
        "£9.00",
        "£0.90",
        "£900.00",
        "£0.09"
      ],
      "answer": "£0.09",
      "explanation": "£140,000 / 1,520,000 people ≈ £0.09 per person."
    },
    {
      "id": "t10_n3",
      "section": "numerical",
      "tableData": {
        "caption": "Calewall Casino Revenue (£100,000s) & Attendance (100,000s)",
        "headers": [
          "Category",
          "2006",
          "2007",
          "2008",
          "2009"
        ],
        "rows": [
          [
            "Slot machines (£100k)",
            "1.3",
            "1.4",
            "1.8",
            "1.5"
          ],
          [
            "Roulette (£100k)",
            "0.8",
            "0.6",
            "0.6",
            "0.7"
          ],
          [
            "Other table games (£100k)",
            "4.4",
            "4.2",
            "4.5",
            "4.8"
          ],
          [
            "Attendance (100k people)",
            "14.6",
            "15.2",
            "15.8",
            "16.1"
          ]
        ]
      },
      "question": "There is a £15 entrance fee for each person gambling at Calewall casino. In which year, or years, was the entrance fee revenue less than £23 million?",
      "options": [
        "2006, 2007",
        "2007, 2008",
        "2007",
        "2006",
        "None of these"
      ],
      "answer": "2006, 2007",
      "explanation": "2006: 1.46M × £15 = £21.9M (< £23M). 2007: 1.52M × £15 = £22.8M (< £23M)."
    },
    {
      "id": "t10_n4",
      "section": "numerical",
      "tableData": {
        "caption": "Calewall Casino Revenue (£100,000s) & Attendance (100,000s)",
        "headers": [
          "Category",
          "2006",
          "2007",
          "2008",
          "2009"
        ],
        "rows": [
          [
            "Slot machines (£100k)",
            "1.3",
            "1.4",
            "1.8",
            "1.5"
          ],
          [
            "Roulette (£100k)",
            "0.8",
            "0.6",
            "0.6",
            "0.7"
          ],
          [
            "Other table games (£100k)",
            "4.4",
            "4.2",
            "4.5",
            "4.8"
          ],
          [
            "Attendance (100k people)",
            "14.6",
            "15.2",
            "15.8",
            "16.1"
          ]
        ]
      },
      "question": "What percentage of total gaming revenue in 2008 came from Slot machines (to 1 decimal place)?",
      "options": [
        "26.1%",
        "24.5%",
        "28.3%",
        "21.8%",
        "25.0%"
      ],
      "answer": "26.1%",
      "explanation": "2008 total = 1.8 + 0.6 + 4.5 = 6.9. Slot share = 1.8 / 6.9 = 26.09% ≈ 26.1%."
    },
    {
      "id": "t10_a1",
      "section": "abstract",
      "patternPrompt": "Subtraction Matrix: [ ■■■■ ] − [ ■■ ] = [ □□ ]   |   [ ■■■■■ ] − [ ■■ ] = [ ? ]",
      "question": "Applying the same horizontal rule, which block completes the second row?",
      "options": [
        "[ □□□ ]",
        "[ ■■■ ]",
        "[ □□ ]",
        "[ ■■■■■ ]"
      ],
      "answer": "[ □□□ ]",
      "explanation": "Subtracting the second count from the first leaves unshaded squares (5 − 2 = 3 unshaded)."
    },
    {
      "id": "t10_a2",
      "section": "abstract",
      "patternPrompt": "Inner/Outer Swap: [ (■) ] → [ [●] ] → [ (▲) ] → [ ? ]",
      "question": "Which pair follows the alternating bracket and inner-shape rule?",
      "options": [
        "[ [◆] ]",
        "[ (●) ]",
        "[ [■] ]",
        "[ (□) ]"
      ],
      "answer": "[ [◆] ]",
      "explanation": "Outer brackets alternate ( ) and [ ], while inner shaded shapes gain 1 side per step (4→circle/0→3→4 diamond)."
    },
    {
      "id": "t10_a3",
      "section": "abstract",
      "patternPrompt": "Count Conservation (6 shapes per box): [ ■ ●●●●● ] → [ □ ●●●● ] → [ ■ ●●● ] → [ ? ]",
      "question": "If a black square requires an odd number of circles and a white square requires an even number, which box is valid?",
      "options": [
        "[ □ ●● ]",
        "[ ■ ●● ]",
        "[ □ ●●● ]",
        "[ ■ ●●●● ]"
      ],
      "answer": "[ □ ●● ]",
      "explanation": "White square pairs with an even number of circles (2), continuing the −1 circle progression."
    },
    {
      "id": "t10_a4",
      "section": "abstract",
      "patternPrompt": "Grid Row Rule: Row 1: [ ○ | ⊗ | ● ]   Row 2: [ △ | ▲ | ◬ ]   Row 3: [ □ | ■ | ? ]",
      "question": "Each row contains one plain, one shaded, and one crossed/patterned shape. Which completes Row 3?",
      "options": [
        "[ ⊞ ]",
        "[ □ ]",
        "[ ■ ]",
        "[ ○ ]"
      ],
      "answer": "[ ⊞ ]",
      "explanation": "Row 3 already has plain (□) and shaded (■), so it needs the patterned square (⊞)."
    }
  ]
};

export const ADDITIONAL_NUMERICAL_PREP_BANKS = {
  "1": [
    {
      "id": "num_prep_1_1",
      "section": "numerical",
      "tableData": {
        "caption": "2009 R&D Expenditure Breakdown (£thousands)",
        "headers": [
          "Department",
          "2009 Spend (£k)",
          "2010 Projected Change"
        ],
        "rows": [
          [
            "Biotech Research",
            "425.9",
            "+2.0%"
          ],
          [
            "Materials Lab",
            "672.8",
            "+1.5%"
          ],
          [
            "Software Systems",
            "215.5",
            "+3.0%"
          ],
          [
            "Clean Energy",
            "1056.0",
            "+0.8%"
          ],
          [
            "Logistics & QA",
            "156.4",
            "-1.0%"
          ]
        ]
      },
      "question": "What was the total R&D spend across all five departments in 2009?",
      "options": [
        "£2,526,600",
        "£2,483,400",
        "£2,513,200",
        "£2,370,200",
        "£2,610,000"
      ],
      "answer": "£2,526,600",
      "explanation": "425.9 + 672.8 + 215.5 + 1056.0 + 156.4 = 2,526.6 (£thousands) = £2,526,600."
    },
    {
      "id": "num_prep_1_2",
      "section": "numerical",
      "tableData": {
        "caption": "2009 R&D Expenditure Breakdown (£thousands)",
        "headers": [
          "Department",
          "2009 Spend (£k)",
          "2010 Projected Change"
        ],
        "rows": [
          [
            "Biotech Research",
            "425.9",
            "+2.0%"
          ],
          [
            "Materials Lab",
            "672.8",
            "+1.5%"
          ],
          [
            "Software Systems",
            "215.5",
            "+3.0%"
          ],
          [
            "Clean Energy",
            "1056.0",
            "+0.8%"
          ],
          [
            "Logistics & QA",
            "156.4",
            "-1.0%"
          ]
        ]
      },
      "question": "If R&D overheads in 2009 were 12% of total spend (£2,526,600), how much remained after overheads?",
      "options": [
        "£2,223,408",
        "£303,192",
        "£2,211,915",
        "£2,198,400",
        "£2,250,000"
      ],
      "answer": "£2,223,408",
      "explanation": "88% of £2,526,600 = £2,223,408."
    },
    {
      "id": "num_prep_1_3",
      "section": "numerical",
      "tableData": {
        "caption": "2009 R&D Expenditure Breakdown (£thousands)",
        "headers": [
          "Department",
          "2009 Spend (£k)",
          "2010 Projected Change"
        ],
        "rows": [
          [
            "Biotech Research",
            "425.9",
            "+2.0%"
          ],
          [
            "Materials Lab",
            "672.8",
            "+1.5%"
          ],
          [
            "Software Systems",
            "215.5",
            "+3.0%"
          ],
          [
            "Clean Energy",
            "1056.0",
            "+0.8%"
          ],
          [
            "Logistics & QA",
            "156.4",
            "-1.0%"
          ]
        ]
      },
      "question": "What is the projected 2010 spend for Software Systems (to the nearest £100)?",
      "options": [
        "£222,000",
        "£221,500",
        "£218,500",
        "£220,000",
        "£223,200"
      ],
      "answer": "£222,000",
      "explanation": "£215,500 × 1.03 = £221,965 ≈ £222,000."
    },
    {
      "id": "num_prep_1_4",
      "section": "numerical",
      "tableData": {
        "caption": "2009 R&D Expenditure Breakdown (£thousands)",
        "headers": [
          "Department",
          "2009 Spend (£k)",
          "2010 Projected Change"
        ],
        "rows": [
          [
            "Biotech Research",
            "425.9",
            "+2.0%"
          ],
          [
            "Materials Lab",
            "672.8",
            "+1.5%"
          ],
          [
            "Software Systems",
            "215.5",
            "+3.0%"
          ],
          [
            "Clean Energy",
            "1056.0",
            "+0.8%"
          ],
          [
            "Logistics & QA",
            "156.4",
            "-1.0%"
          ]
        ]
      },
      "question": "What is the ratio of Clean Energy spend to Biotech Research spend in 2009 (to 2 decimal places)?",
      "options": [
        "2.48 : 1",
        "2.15 : 1",
        "1.57 : 1",
        "3.12 : 1",
        "2.62 : 1"
      ],
      "answer": "2.48 : 1",
      "explanation": "1056.0 / 425.9 = 2.479 ≈ 2.48 : 1."
    },
    {
      "id": "num_prep_1_5",
      "section": "numerical",
      "tableData": {
        "caption": "Calewall Casino Revenue (£100,000s) & Attendance (100,000s)",
        "headers": [
          "Category",
          "2006",
          "2007",
          "2008",
          "2009"
        ],
        "rows": [
          [
            "Slot machines (£100k)",
            "1.3",
            "1.4",
            "1.8",
            "1.5"
          ],
          [
            "Roulette (£100k)",
            "0.8",
            "0.6",
            "0.6",
            "0.7"
          ],
          [
            "Other table games (£100k)",
            "4.4",
            "4.2",
            "4.5",
            "4.8"
          ],
          [
            "Attendance (100k people)",
            "14.6",
            "15.2",
            "15.8",
            "16.1"
          ]
        ]
      },
      "question": "How much did the combined revenue from Slot machines and Roulette differ from that of Other table games between 2006–2009 inclusive (in £millions)?",
      "options": [
        "0.9",
        "9.0",
        "9.2",
        "0.92",
        "None of these"
      ],
      "answer": "0.92",
      "explanation": "Slot machines (6.0) + Roulette (2.7) = 8.7 (£100k). Other table games = 17.9 (£100k). Difference = 9.2 (£100k) = £0.92 million."
    },
    {
      "id": "num_prep_1_6",
      "section": "numerical",
      "tableData": {
        "caption": "Calewall Casino Revenue (£100,000s) & Attendance (100,000s)",
        "headers": [
          "Category",
          "2006",
          "2007",
          "2008",
          "2009"
        ],
        "rows": [
          [
            "Slot machines (£100k)",
            "1.3",
            "1.4",
            "1.8",
            "1.5"
          ],
          [
            "Roulette (£100k)",
            "0.8",
            "0.6",
            "0.6",
            "0.7"
          ],
          [
            "Other table games (£100k)",
            "4.4",
            "4.2",
            "4.5",
            "4.8"
          ],
          [
            "Attendance (100k people)",
            "14.6",
            "15.2",
            "15.8",
            "16.1"
          ]
        ]
      },
      "question": "What was the average amount gambled on Slot machines in 2007 by each individual who attended Calewall casino?",
      "options": [
        "£90.00",
        "£9.00",
        "£0.90",
        "£900.00",
        "£0.09"
      ],
      "answer": "£0.09",
      "explanation": "£140,000 / 1,520,000 people ≈ £0.09 per person."
    },
    {
      "id": "num_prep_1_7",
      "section": "numerical",
      "tableData": {
        "caption": "Calewall Casino Revenue (£100,000s) & Attendance (100,000s)",
        "headers": [
          "Category",
          "2006",
          "2007",
          "2008",
          "2009"
        ],
        "rows": [
          [
            "Slot machines (£100k)",
            "1.3",
            "1.4",
            "1.8",
            "1.5"
          ],
          [
            "Roulette (£100k)",
            "0.8",
            "0.6",
            "0.6",
            "0.7"
          ],
          [
            "Other table games (£100k)",
            "4.4",
            "4.2",
            "4.5",
            "4.8"
          ],
          [
            "Attendance (100k people)",
            "14.6",
            "15.2",
            "15.8",
            "16.1"
          ]
        ]
      },
      "question": "There is a £15 entrance fee for each person gambling at Calewall casino. In which year, or years, was the entrance fee revenue less than £23 million?",
      "options": [
        "2006, 2007",
        "2007, 2008",
        "2007",
        "2006",
        "None of these"
      ],
      "answer": "2006, 2007",
      "explanation": "2006: 1.46M × £15 = £21.9M (< £23M). 2007: 1.52M × £15 = £22.8M (< £23M)."
    },
    {
      "id": "num_prep_1_8",
      "section": "numerical",
      "tableData": {
        "caption": "Calewall Casino Revenue (£100,000s) & Attendance (100,000s)",
        "headers": [
          "Category",
          "2006",
          "2007",
          "2008",
          "2009"
        ],
        "rows": [
          [
            "Slot machines (£100k)",
            "1.3",
            "1.4",
            "1.8",
            "1.5"
          ],
          [
            "Roulette (£100k)",
            "0.8",
            "0.6",
            "0.6",
            "0.7"
          ],
          [
            "Other table games (£100k)",
            "4.4",
            "4.2",
            "4.5",
            "4.8"
          ],
          [
            "Attendance (100k people)",
            "14.6",
            "15.2",
            "15.8",
            "16.1"
          ]
        ]
      },
      "question": "What percentage of total gaming revenue in 2008 came from Slot machines (to 1 decimal place)?",
      "options": [
        "26.1%",
        "24.5%",
        "28.3%",
        "21.8%",
        "25.0%"
      ],
      "answer": "26.1%",
      "explanation": "2008 total = 1.8 + 0.6 + 4.5 = 6.9. Slot share = 1.8 / 6.9 = 26.09% ≈ 26.1%."
    }
  ],
  "2": [
    {
      "id": "num_prep_2_1",
      "section": "numerical",
      "tableData": {
        "caption": "Regional Sales & Staffing Summary (Q1–Q4)",
        "headers": [
          "Region",
          "Annual Revenue ($M)",
          "Staff Count",
          "Operating Margin"
        ],
        "rows": [
          [
            "North",
            "48.0",
            "160",
            "15%"
          ],
          [
            "South",
            "62.5",
            "250",
            "12%"
          ],
          [
            "East",
            "36.0",
            "120",
            "18%"
          ],
          [
            "West",
            "53.5",
            "200",
            "10%"
          ]
        ]
      },
      "question": "Which region generates the highest revenue per staff member?",
      "options": [
        "North",
        "East",
        "West",
        "South",
        "North and East tie"
      ],
      "answer": "North and East tie",
      "explanation": "North: $48.0M / 160 = $300k/staff. East: $36.0M / 120 = $300k/staff."
    },
    {
      "id": "num_prep_2_2",
      "section": "numerical",
      "tableData": {
        "caption": "Regional Sales & Staffing Summary (Q1–Q4)",
        "headers": [
          "Region",
          "Annual Revenue ($M)",
          "Staff Count",
          "Operating Margin"
        ],
        "rows": [
          [
            "North",
            "48.0",
            "160",
            "15%"
          ],
          [
            "South",
            "62.5",
            "250",
            "12%"
          ],
          [
            "East",
            "36.0",
            "120",
            "18%"
          ],
          [
            "West",
            "53.5",
            "200",
            "10%"
          ]
        ]
      },
      "question": "What is the combined operating profit across all four regions?",
      "options": [
        "$26.53M",
        "$25.00M",
        "$27.48M",
        "$24.15M",
        "$28.10M"
      ],
      "answer": "$26.53M",
      "explanation": "North ($7.20M) + South ($7.50M) + East ($6.48M) + West ($5.35M) = $26.53M."
    },
    {
      "id": "num_prep_2_3",
      "section": "numerical",
      "tableData": {
        "caption": "Regional Sales & Staffing Summary (Q1–Q4)",
        "headers": [
          "Region",
          "Annual Revenue ($M)",
          "Staff Count",
          "Operating Margin"
        ],
        "rows": [
          [
            "North",
            "48.0",
            "160",
            "15%"
          ],
          [
            "South",
            "62.5",
            "250",
            "12%"
          ],
          [
            "East",
            "36.0",
            "120",
            "18%"
          ],
          [
            "West",
            "53.5",
            "200",
            "10%"
          ]
        ]
      },
      "question": "If West region increases revenue by 20% while keeping its 10% operating margin unchanged, what will its new operating profit be?",
      "options": [
        "$6.42M",
        "$5.89M",
        "$6.00M",
        "$6.75M",
        "$5.35M"
      ],
      "answer": "$6.42M",
      "explanation": "$53.5M × 1.20 = $64.2M revenue; 10% margin = $6.42M."
    },
    {
      "id": "num_prep_2_4",
      "section": "numerical",
      "tableData": {
        "caption": "Regional Sales & Staffing Summary (Q1–Q4)",
        "headers": [
          "Region",
          "Annual Revenue ($M)",
          "Staff Count",
          "Operating Margin"
        ],
        "rows": [
          [
            "North",
            "48.0",
            "160",
            "15%"
          ],
          [
            "South",
            "62.5",
            "250",
            "12%"
          ],
          [
            "East",
            "36.0",
            "120",
            "18%"
          ],
          [
            "West",
            "53.5",
            "200",
            "10%"
          ]
        ]
      },
      "question": "What percentage of total company staff works in the South region (to 1 decimal place)?",
      "options": [
        "34.2%",
        "31.3%",
        "36.5%",
        "29.8%",
        "33.3%"
      ],
      "answer": "34.2%",
      "explanation": "Total staff = 160 + 250 + 120 + 200 = 730. 250 / 730 = 34.25% ≈ 34.2%."
    },
    {
      "id": "num_prep_2_5",
      "section": "numerical",
      "tableData": {
        "caption": "2009 R&D Expenditure Breakdown (£thousands)",
        "headers": [
          "Department",
          "2009 Spend (£k)",
          "2010 Projected Change"
        ],
        "rows": [
          [
            "Biotech Research",
            "425.9",
            "+2.0%"
          ],
          [
            "Materials Lab",
            "672.8",
            "+1.5%"
          ],
          [
            "Software Systems",
            "215.5",
            "+3.0%"
          ],
          [
            "Clean Energy",
            "1056.0",
            "+0.8%"
          ],
          [
            "Logistics & QA",
            "156.4",
            "-1.0%"
          ]
        ]
      },
      "question": "What was the total R&D spend across all five departments in 2009?",
      "options": [
        "£2,526,600",
        "£2,483,400",
        "£2,513,200",
        "£2,370,200",
        "£2,610,000"
      ],
      "answer": "£2,526,600",
      "explanation": "425.9 + 672.8 + 215.5 + 1056.0 + 156.4 = 2,526.6 (£thousands) = £2,526,600."
    },
    {
      "id": "num_prep_2_6",
      "section": "numerical",
      "tableData": {
        "caption": "2009 R&D Expenditure Breakdown (£thousands)",
        "headers": [
          "Department",
          "2009 Spend (£k)",
          "2010 Projected Change"
        ],
        "rows": [
          [
            "Biotech Research",
            "425.9",
            "+2.0%"
          ],
          [
            "Materials Lab",
            "672.8",
            "+1.5%"
          ],
          [
            "Software Systems",
            "215.5",
            "+3.0%"
          ],
          [
            "Clean Energy",
            "1056.0",
            "+0.8%"
          ],
          [
            "Logistics & QA",
            "156.4",
            "-1.0%"
          ]
        ]
      },
      "question": "If R&D overheads in 2009 were 12% of total spend (£2,526,600), how much remained after overheads?",
      "options": [
        "£2,223,408",
        "£303,192",
        "£2,211,915",
        "£2,198,400",
        "£2,250,000"
      ],
      "answer": "£2,223,408",
      "explanation": "88% of £2,526,600 = £2,223,408."
    },
    {
      "id": "num_prep_2_7",
      "section": "numerical",
      "tableData": {
        "caption": "2009 R&D Expenditure Breakdown (£thousands)",
        "headers": [
          "Department",
          "2009 Spend (£k)",
          "2010 Projected Change"
        ],
        "rows": [
          [
            "Biotech Research",
            "425.9",
            "+2.0%"
          ],
          [
            "Materials Lab",
            "672.8",
            "+1.5%"
          ],
          [
            "Software Systems",
            "215.5",
            "+3.0%"
          ],
          [
            "Clean Energy",
            "1056.0",
            "+0.8%"
          ],
          [
            "Logistics & QA",
            "156.4",
            "-1.0%"
          ]
        ]
      },
      "question": "What is the projected 2010 spend for Software Systems (to the nearest £100)?",
      "options": [
        "£222,000",
        "£221,500",
        "£218,500",
        "£220,000",
        "£223,200"
      ],
      "answer": "£222,000",
      "explanation": "£215,500 × 1.03 = £221,965 ≈ £222,000."
    },
    {
      "id": "num_prep_2_8",
      "section": "numerical",
      "tableData": {
        "caption": "2009 R&D Expenditure Breakdown (£thousands)",
        "headers": [
          "Department",
          "2009 Spend (£k)",
          "2010 Projected Change"
        ],
        "rows": [
          [
            "Biotech Research",
            "425.9",
            "+2.0%"
          ],
          [
            "Materials Lab",
            "672.8",
            "+1.5%"
          ],
          [
            "Software Systems",
            "215.5",
            "+3.0%"
          ],
          [
            "Clean Energy",
            "1056.0",
            "+0.8%"
          ],
          [
            "Logistics & QA",
            "156.4",
            "-1.0%"
          ]
        ]
      },
      "question": "What is the ratio of Clean Energy spend to Biotech Research spend in 2009 (to 2 decimal places)?",
      "options": [
        "2.48 : 1",
        "2.15 : 1",
        "1.57 : 1",
        "3.12 : 1",
        "2.62 : 1"
      ],
      "answer": "2.48 : 1",
      "explanation": "1056.0 / 425.9 = 2.479 ≈ 2.48 : 1."
    }
  ],
  "3": [
    {
      "id": "num_prep_3_1",
      "section": "numerical",
      "tableData": {
        "caption": "Calewall Casino Revenue (£100,000s) & Attendance (100,000s)",
        "headers": [
          "Category",
          "2006",
          "2007",
          "2008",
          "2009"
        ],
        "rows": [
          [
            "Slot machines (£100k)",
            "1.3",
            "1.4",
            "1.8",
            "1.5"
          ],
          [
            "Roulette (£100k)",
            "0.8",
            "0.6",
            "0.6",
            "0.7"
          ],
          [
            "Other table games (£100k)",
            "4.4",
            "4.2",
            "4.5",
            "4.8"
          ],
          [
            "Attendance (100k people)",
            "14.6",
            "15.2",
            "15.8",
            "16.1"
          ]
        ]
      },
      "question": "How much did the combined revenue from Slot machines and Roulette differ from that of Other table games between 2006–2009 inclusive (in £millions)?",
      "options": [
        "0.9",
        "9.0",
        "9.2",
        "0.92",
        "None of these"
      ],
      "answer": "0.92",
      "explanation": "Slot machines (6.0) + Roulette (2.7) = 8.7 (£100k). Other table games = 17.9 (£100k). Difference = 9.2 (£100k) = £0.92 million."
    },
    {
      "id": "num_prep_3_2",
      "section": "numerical",
      "tableData": {
        "caption": "Calewall Casino Revenue (£100,000s) & Attendance (100,000s)",
        "headers": [
          "Category",
          "2006",
          "2007",
          "2008",
          "2009"
        ],
        "rows": [
          [
            "Slot machines (£100k)",
            "1.3",
            "1.4",
            "1.8",
            "1.5"
          ],
          [
            "Roulette (£100k)",
            "0.8",
            "0.6",
            "0.6",
            "0.7"
          ],
          [
            "Other table games (£100k)",
            "4.4",
            "4.2",
            "4.5",
            "4.8"
          ],
          [
            "Attendance (100k people)",
            "14.6",
            "15.2",
            "15.8",
            "16.1"
          ]
        ]
      },
      "question": "What was the average amount gambled on Slot machines in 2007 by each individual who attended Calewall casino?",
      "options": [
        "£90.00",
        "£9.00",
        "£0.90",
        "£900.00",
        "£0.09"
      ],
      "answer": "£0.09",
      "explanation": "£140,000 / 1,520,000 people ≈ £0.09 per person."
    },
    {
      "id": "num_prep_3_3",
      "section": "numerical",
      "tableData": {
        "caption": "Calewall Casino Revenue (£100,000s) & Attendance (100,000s)",
        "headers": [
          "Category",
          "2006",
          "2007",
          "2008",
          "2009"
        ],
        "rows": [
          [
            "Slot machines (£100k)",
            "1.3",
            "1.4",
            "1.8",
            "1.5"
          ],
          [
            "Roulette (£100k)",
            "0.8",
            "0.6",
            "0.6",
            "0.7"
          ],
          [
            "Other table games (£100k)",
            "4.4",
            "4.2",
            "4.5",
            "4.8"
          ],
          [
            "Attendance (100k people)",
            "14.6",
            "15.2",
            "15.8",
            "16.1"
          ]
        ]
      },
      "question": "There is a £15 entrance fee for each person gambling at Calewall casino. In which year, or years, was the entrance fee revenue less than £23 million?",
      "options": [
        "2006, 2007",
        "2007, 2008",
        "2007",
        "2006",
        "None of these"
      ],
      "answer": "2006, 2007",
      "explanation": "2006: 1.46M × £15 = £21.9M (< £23M). 2007: 1.52M × £15 = £22.8M (< £23M)."
    },
    {
      "id": "num_prep_3_4",
      "section": "numerical",
      "tableData": {
        "caption": "Calewall Casino Revenue (£100,000s) & Attendance (100,000s)",
        "headers": [
          "Category",
          "2006",
          "2007",
          "2008",
          "2009"
        ],
        "rows": [
          [
            "Slot machines (£100k)",
            "1.3",
            "1.4",
            "1.8",
            "1.5"
          ],
          [
            "Roulette (£100k)",
            "0.8",
            "0.6",
            "0.6",
            "0.7"
          ],
          [
            "Other table games (£100k)",
            "4.4",
            "4.2",
            "4.5",
            "4.8"
          ],
          [
            "Attendance (100k people)",
            "14.6",
            "15.2",
            "15.8",
            "16.1"
          ]
        ]
      },
      "question": "What percentage of total gaming revenue in 2008 came from Slot machines (to 1 decimal place)?",
      "options": [
        "26.1%",
        "24.5%",
        "28.3%",
        "21.8%",
        "25.0%"
      ],
      "answer": "26.1%",
      "explanation": "2008 total = 1.8 + 0.6 + 4.5 = 6.9. Slot share = 1.8 / 6.9 = 26.09% ≈ 26.1%."
    },
    {
      "id": "num_prep_3_5",
      "section": "numerical",
      "tableData": {
        "caption": "Regional Sales & Staffing Summary (Q1–Q4)",
        "headers": [
          "Region",
          "Annual Revenue ($M)",
          "Staff Count",
          "Operating Margin"
        ],
        "rows": [
          [
            "North",
            "48.0",
            "160",
            "15%"
          ],
          [
            "South",
            "62.5",
            "250",
            "12%"
          ],
          [
            "East",
            "36.0",
            "120",
            "18%"
          ],
          [
            "West",
            "53.5",
            "200",
            "10%"
          ]
        ]
      },
      "question": "Which region generates the highest revenue per staff member?",
      "options": [
        "North",
        "East",
        "West",
        "South",
        "North and East tie"
      ],
      "answer": "North and East tie",
      "explanation": "North: $48.0M / 160 = $300k/staff. East: $36.0M / 120 = $300k/staff."
    },
    {
      "id": "num_prep_3_6",
      "section": "numerical",
      "tableData": {
        "caption": "Regional Sales & Staffing Summary (Q1–Q4)",
        "headers": [
          "Region",
          "Annual Revenue ($M)",
          "Staff Count",
          "Operating Margin"
        ],
        "rows": [
          [
            "North",
            "48.0",
            "160",
            "15%"
          ],
          [
            "South",
            "62.5",
            "250",
            "12%"
          ],
          [
            "East",
            "36.0",
            "120",
            "18%"
          ],
          [
            "West",
            "53.5",
            "200",
            "10%"
          ]
        ]
      },
      "question": "What is the combined operating profit across all four regions?",
      "options": [
        "$26.53M",
        "$25.00M",
        "$27.48M",
        "$24.15M",
        "$28.10M"
      ],
      "answer": "$26.53M",
      "explanation": "North ($7.20M) + South ($7.50M) + East ($6.48M) + West ($5.35M) = $26.53M."
    },
    {
      "id": "num_prep_3_7",
      "section": "numerical",
      "tableData": {
        "caption": "Regional Sales & Staffing Summary (Q1–Q4)",
        "headers": [
          "Region",
          "Annual Revenue ($M)",
          "Staff Count",
          "Operating Margin"
        ],
        "rows": [
          [
            "North",
            "48.0",
            "160",
            "15%"
          ],
          [
            "South",
            "62.5",
            "250",
            "12%"
          ],
          [
            "East",
            "36.0",
            "120",
            "18%"
          ],
          [
            "West",
            "53.5",
            "200",
            "10%"
          ]
        ]
      },
      "question": "If West region increases revenue by 20% while keeping its 10% operating margin unchanged, what will its new operating profit be?",
      "options": [
        "$6.42M",
        "$5.89M",
        "$6.00M",
        "$6.75M",
        "$5.35M"
      ],
      "answer": "$6.42M",
      "explanation": "$53.5M × 1.20 = $64.2M revenue; 10% margin = $6.42M."
    },
    {
      "id": "num_prep_3_8",
      "section": "numerical",
      "tableData": {
        "caption": "Regional Sales & Staffing Summary (Q1–Q4)",
        "headers": [
          "Region",
          "Annual Revenue ($M)",
          "Staff Count",
          "Operating Margin"
        ],
        "rows": [
          [
            "North",
            "48.0",
            "160",
            "15%"
          ],
          [
            "South",
            "62.5",
            "250",
            "12%"
          ],
          [
            "East",
            "36.0",
            "120",
            "18%"
          ],
          [
            "West",
            "53.5",
            "200",
            "10%"
          ]
        ]
      },
      "question": "What percentage of total company staff works in the South region (to 1 decimal place)?",
      "options": [
        "34.2%",
        "31.3%",
        "36.5%",
        "29.8%",
        "33.3%"
      ],
      "answer": "34.2%",
      "explanation": "Total staff = 160 + 250 + 120 + 200 = 730. 250 / 730 = 34.25% ≈ 34.2%."
    }
  ],
  "4": [
    {
      "id": "num_prep_4_1",
      "section": "numerical",
      "tableData": {
        "caption": "2009 R&D Expenditure Breakdown (£thousands)",
        "headers": [
          "Department",
          "2009 Spend (£k)",
          "2010 Projected Change"
        ],
        "rows": [
          [
            "Biotech Research",
            "425.9",
            "+2.0%"
          ],
          [
            "Materials Lab",
            "672.8",
            "+1.5%"
          ],
          [
            "Software Systems",
            "215.5",
            "+3.0%"
          ],
          [
            "Clean Energy",
            "1056.0",
            "+0.8%"
          ],
          [
            "Logistics & QA",
            "156.4",
            "-1.0%"
          ]
        ]
      },
      "question": "What was the total R&D spend across all five departments in 2009?",
      "options": [
        "£2,526,600",
        "£2,483,400",
        "£2,513,200",
        "£2,370,200",
        "£2,610,000"
      ],
      "answer": "£2,526,600",
      "explanation": "425.9 + 672.8 + 215.5 + 1056.0 + 156.4 = 2,526.6 (£thousands) = £2,526,600."
    },
    {
      "id": "num_prep_4_2",
      "section": "numerical",
      "tableData": {
        "caption": "2009 R&D Expenditure Breakdown (£thousands)",
        "headers": [
          "Department",
          "2009 Spend (£k)",
          "2010 Projected Change"
        ],
        "rows": [
          [
            "Biotech Research",
            "425.9",
            "+2.0%"
          ],
          [
            "Materials Lab",
            "672.8",
            "+1.5%"
          ],
          [
            "Software Systems",
            "215.5",
            "+3.0%"
          ],
          [
            "Clean Energy",
            "1056.0",
            "+0.8%"
          ],
          [
            "Logistics & QA",
            "156.4",
            "-1.0%"
          ]
        ]
      },
      "question": "If R&D overheads in 2009 were 12% of total spend (£2,526,600), how much remained after overheads?",
      "options": [
        "£2,223,408",
        "£303,192",
        "£2,211,915",
        "£2,198,400",
        "£2,250,000"
      ],
      "answer": "£2,223,408",
      "explanation": "88% of £2,526,600 = £2,223,408."
    },
    {
      "id": "num_prep_4_3",
      "section": "numerical",
      "tableData": {
        "caption": "2009 R&D Expenditure Breakdown (£thousands)",
        "headers": [
          "Department",
          "2009 Spend (£k)",
          "2010 Projected Change"
        ],
        "rows": [
          [
            "Biotech Research",
            "425.9",
            "+2.0%"
          ],
          [
            "Materials Lab",
            "672.8",
            "+1.5%"
          ],
          [
            "Software Systems",
            "215.5",
            "+3.0%"
          ],
          [
            "Clean Energy",
            "1056.0",
            "+0.8%"
          ],
          [
            "Logistics & QA",
            "156.4",
            "-1.0%"
          ]
        ]
      },
      "question": "What is the projected 2010 spend for Software Systems (to the nearest £100)?",
      "options": [
        "£222,000",
        "£221,500",
        "£218,500",
        "£220,000",
        "£223,200"
      ],
      "answer": "£222,000",
      "explanation": "£215,500 × 1.03 = £221,965 ≈ £222,000."
    },
    {
      "id": "num_prep_4_4",
      "section": "numerical",
      "tableData": {
        "caption": "2009 R&D Expenditure Breakdown (£thousands)",
        "headers": [
          "Department",
          "2009 Spend (£k)",
          "2010 Projected Change"
        ],
        "rows": [
          [
            "Biotech Research",
            "425.9",
            "+2.0%"
          ],
          [
            "Materials Lab",
            "672.8",
            "+1.5%"
          ],
          [
            "Software Systems",
            "215.5",
            "+3.0%"
          ],
          [
            "Clean Energy",
            "1056.0",
            "+0.8%"
          ],
          [
            "Logistics & QA",
            "156.4",
            "-1.0%"
          ]
        ]
      },
      "question": "What is the ratio of Clean Energy spend to Biotech Research spend in 2009 (to 2 decimal places)?",
      "options": [
        "2.48 : 1",
        "2.15 : 1",
        "1.57 : 1",
        "3.12 : 1",
        "2.62 : 1"
      ],
      "answer": "2.48 : 1",
      "explanation": "1056.0 / 425.9 = 2.479 ≈ 2.48 : 1."
    },
    {
      "id": "num_prep_4_5",
      "section": "numerical",
      "tableData": {
        "caption": "Calewall Casino Revenue (£100,000s) & Attendance (100,000s)",
        "headers": [
          "Category",
          "2006",
          "2007",
          "2008",
          "2009"
        ],
        "rows": [
          [
            "Slot machines (£100k)",
            "1.3",
            "1.4",
            "1.8",
            "1.5"
          ],
          [
            "Roulette (£100k)",
            "0.8",
            "0.6",
            "0.6",
            "0.7"
          ],
          [
            "Other table games (£100k)",
            "4.4",
            "4.2",
            "4.5",
            "4.8"
          ],
          [
            "Attendance (100k people)",
            "14.6",
            "15.2",
            "15.8",
            "16.1"
          ]
        ]
      },
      "question": "How much did the combined revenue from Slot machines and Roulette differ from that of Other table games between 2006–2009 inclusive (in £millions)?",
      "options": [
        "0.9",
        "9.0",
        "9.2",
        "0.92",
        "None of these"
      ],
      "answer": "0.92",
      "explanation": "Slot machines (6.0) + Roulette (2.7) = 8.7 (£100k). Other table games = 17.9 (£100k). Difference = 9.2 (£100k) = £0.92 million."
    },
    {
      "id": "num_prep_4_6",
      "section": "numerical",
      "tableData": {
        "caption": "Calewall Casino Revenue (£100,000s) & Attendance (100,000s)",
        "headers": [
          "Category",
          "2006",
          "2007",
          "2008",
          "2009"
        ],
        "rows": [
          [
            "Slot machines (£100k)",
            "1.3",
            "1.4",
            "1.8",
            "1.5"
          ],
          [
            "Roulette (£100k)",
            "0.8",
            "0.6",
            "0.6",
            "0.7"
          ],
          [
            "Other table games (£100k)",
            "4.4",
            "4.2",
            "4.5",
            "4.8"
          ],
          [
            "Attendance (100k people)",
            "14.6",
            "15.2",
            "15.8",
            "16.1"
          ]
        ]
      },
      "question": "What was the average amount gambled on Slot machines in 2007 by each individual who attended Calewall casino?",
      "options": [
        "£90.00",
        "£9.00",
        "£0.90",
        "£900.00",
        "£0.09"
      ],
      "answer": "£0.09",
      "explanation": "£140,000 / 1,520,000 people ≈ £0.09 per person."
    },
    {
      "id": "num_prep_4_7",
      "section": "numerical",
      "tableData": {
        "caption": "Calewall Casino Revenue (£100,000s) & Attendance (100,000s)",
        "headers": [
          "Category",
          "2006",
          "2007",
          "2008",
          "2009"
        ],
        "rows": [
          [
            "Slot machines (£100k)",
            "1.3",
            "1.4",
            "1.8",
            "1.5"
          ],
          [
            "Roulette (£100k)",
            "0.8",
            "0.6",
            "0.6",
            "0.7"
          ],
          [
            "Other table games (£100k)",
            "4.4",
            "4.2",
            "4.5",
            "4.8"
          ],
          [
            "Attendance (100k people)",
            "14.6",
            "15.2",
            "15.8",
            "16.1"
          ]
        ]
      },
      "question": "There is a £15 entrance fee for each person gambling at Calewall casino. In which year, or years, was the entrance fee revenue less than £23 million?",
      "options": [
        "2006, 2007",
        "2007, 2008",
        "2007",
        "2006",
        "None of these"
      ],
      "answer": "2006, 2007",
      "explanation": "2006: 1.46M × £15 = £21.9M (< £23M). 2007: 1.52M × £15 = £22.8M (< £23M)."
    },
    {
      "id": "num_prep_4_8",
      "section": "numerical",
      "tableData": {
        "caption": "Calewall Casino Revenue (£100,000s) & Attendance (100,000s)",
        "headers": [
          "Category",
          "2006",
          "2007",
          "2008",
          "2009"
        ],
        "rows": [
          [
            "Slot machines (£100k)",
            "1.3",
            "1.4",
            "1.8",
            "1.5"
          ],
          [
            "Roulette (£100k)",
            "0.8",
            "0.6",
            "0.6",
            "0.7"
          ],
          [
            "Other table games (£100k)",
            "4.4",
            "4.2",
            "4.5",
            "4.8"
          ],
          [
            "Attendance (100k people)",
            "14.6",
            "15.2",
            "15.8",
            "16.1"
          ]
        ]
      },
      "question": "What percentage of total gaming revenue in 2008 came from Slot machines (to 1 decimal place)?",
      "options": [
        "26.1%",
        "24.5%",
        "28.3%",
        "21.8%",
        "25.0%"
      ],
      "answer": "26.1%",
      "explanation": "2008 total = 1.8 + 0.6 + 4.5 = 6.9. Slot share = 1.8 / 6.9 = 26.09% ≈ 26.1%."
    }
  ],
  "5": [
    {
      "id": "num_prep_5_1",
      "section": "numerical",
      "tableData": {
        "caption": "Regional Sales & Staffing Summary (Q1–Q4)",
        "headers": [
          "Region",
          "Annual Revenue ($M)",
          "Staff Count",
          "Operating Margin"
        ],
        "rows": [
          [
            "North",
            "48.0",
            "160",
            "15%"
          ],
          [
            "South",
            "62.5",
            "250",
            "12%"
          ],
          [
            "East",
            "36.0",
            "120",
            "18%"
          ],
          [
            "West",
            "53.5",
            "200",
            "10%"
          ]
        ]
      },
      "question": "Which region generates the highest revenue per staff member?",
      "options": [
        "North",
        "East",
        "West",
        "South",
        "North and East tie"
      ],
      "answer": "North and East tie",
      "explanation": "North: $48.0M / 160 = $300k/staff. East: $36.0M / 120 = $300k/staff."
    },
    {
      "id": "num_prep_5_2",
      "section": "numerical",
      "tableData": {
        "caption": "Regional Sales & Staffing Summary (Q1–Q4)",
        "headers": [
          "Region",
          "Annual Revenue ($M)",
          "Staff Count",
          "Operating Margin"
        ],
        "rows": [
          [
            "North",
            "48.0",
            "160",
            "15%"
          ],
          [
            "South",
            "62.5",
            "250",
            "12%"
          ],
          [
            "East",
            "36.0",
            "120",
            "18%"
          ],
          [
            "West",
            "53.5",
            "200",
            "10%"
          ]
        ]
      },
      "question": "What is the combined operating profit across all four regions?",
      "options": [
        "$26.53M",
        "$25.00M",
        "$27.48M",
        "$24.15M",
        "$28.10M"
      ],
      "answer": "$26.53M",
      "explanation": "North ($7.20M) + South ($7.50M) + East ($6.48M) + West ($5.35M) = $26.53M."
    },
    {
      "id": "num_prep_5_3",
      "section": "numerical",
      "tableData": {
        "caption": "Regional Sales & Staffing Summary (Q1–Q4)",
        "headers": [
          "Region",
          "Annual Revenue ($M)",
          "Staff Count",
          "Operating Margin"
        ],
        "rows": [
          [
            "North",
            "48.0",
            "160",
            "15%"
          ],
          [
            "South",
            "62.5",
            "250",
            "12%"
          ],
          [
            "East",
            "36.0",
            "120",
            "18%"
          ],
          [
            "West",
            "53.5",
            "200",
            "10%"
          ]
        ]
      },
      "question": "If West region increases revenue by 20% while keeping its 10% operating margin unchanged, what will its new operating profit be?",
      "options": [
        "$6.42M",
        "$5.89M",
        "$6.00M",
        "$6.75M",
        "$5.35M"
      ],
      "answer": "$6.42M",
      "explanation": "$53.5M × 1.20 = $64.2M revenue; 10% margin = $6.42M."
    },
    {
      "id": "num_prep_5_4",
      "section": "numerical",
      "tableData": {
        "caption": "Regional Sales & Staffing Summary (Q1–Q4)",
        "headers": [
          "Region",
          "Annual Revenue ($M)",
          "Staff Count",
          "Operating Margin"
        ],
        "rows": [
          [
            "North",
            "48.0",
            "160",
            "15%"
          ],
          [
            "South",
            "62.5",
            "250",
            "12%"
          ],
          [
            "East",
            "36.0",
            "120",
            "18%"
          ],
          [
            "West",
            "53.5",
            "200",
            "10%"
          ]
        ]
      },
      "question": "What percentage of total company staff works in the South region (to 1 decimal place)?",
      "options": [
        "34.2%",
        "31.3%",
        "36.5%",
        "29.8%",
        "33.3%"
      ],
      "answer": "34.2%",
      "explanation": "Total staff = 160 + 250 + 120 + 200 = 730. 250 / 730 = 34.25% ≈ 34.2%."
    },
    {
      "id": "num_prep_5_5",
      "section": "numerical",
      "tableData": {
        "caption": "2009 R&D Expenditure Breakdown (£thousands)",
        "headers": [
          "Department",
          "2009 Spend (£k)",
          "2010 Projected Change"
        ],
        "rows": [
          [
            "Biotech Research",
            "425.9",
            "+2.0%"
          ],
          [
            "Materials Lab",
            "672.8",
            "+1.5%"
          ],
          [
            "Software Systems",
            "215.5",
            "+3.0%"
          ],
          [
            "Clean Energy",
            "1056.0",
            "+0.8%"
          ],
          [
            "Logistics & QA",
            "156.4",
            "-1.0%"
          ]
        ]
      },
      "question": "What was the total R&D spend across all five departments in 2009?",
      "options": [
        "£2,526,600",
        "£2,483,400",
        "£2,513,200",
        "£2,370,200",
        "£2,610,000"
      ],
      "answer": "£2,526,600",
      "explanation": "425.9 + 672.8 + 215.5 + 1056.0 + 156.4 = 2,526.6 (£thousands) = £2,526,600."
    },
    {
      "id": "num_prep_5_6",
      "section": "numerical",
      "tableData": {
        "caption": "2009 R&D Expenditure Breakdown (£thousands)",
        "headers": [
          "Department",
          "2009 Spend (£k)",
          "2010 Projected Change"
        ],
        "rows": [
          [
            "Biotech Research",
            "425.9",
            "+2.0%"
          ],
          [
            "Materials Lab",
            "672.8",
            "+1.5%"
          ],
          [
            "Software Systems",
            "215.5",
            "+3.0%"
          ],
          [
            "Clean Energy",
            "1056.0",
            "+0.8%"
          ],
          [
            "Logistics & QA",
            "156.4",
            "-1.0%"
          ]
        ]
      },
      "question": "If R&D overheads in 2009 were 12% of total spend (£2,526,600), how much remained after overheads?",
      "options": [
        "£2,223,408",
        "£303,192",
        "£2,211,915",
        "£2,198,400",
        "£2,250,000"
      ],
      "answer": "£2,223,408",
      "explanation": "88% of £2,526,600 = £2,223,408."
    },
    {
      "id": "num_prep_5_7",
      "section": "numerical",
      "tableData": {
        "caption": "2009 R&D Expenditure Breakdown (£thousands)",
        "headers": [
          "Department",
          "2009 Spend (£k)",
          "2010 Projected Change"
        ],
        "rows": [
          [
            "Biotech Research",
            "425.9",
            "+2.0%"
          ],
          [
            "Materials Lab",
            "672.8",
            "+1.5%"
          ],
          [
            "Software Systems",
            "215.5",
            "+3.0%"
          ],
          [
            "Clean Energy",
            "1056.0",
            "+0.8%"
          ],
          [
            "Logistics & QA",
            "156.4",
            "-1.0%"
          ]
        ]
      },
      "question": "What is the projected 2010 spend for Software Systems (to the nearest £100)?",
      "options": [
        "£222,000",
        "£221,500",
        "£218,500",
        "£220,000",
        "£223,200"
      ],
      "answer": "£222,000",
      "explanation": "£215,500 × 1.03 = £221,965 ≈ £222,000."
    },
    {
      "id": "num_prep_5_8",
      "section": "numerical",
      "tableData": {
        "caption": "2009 R&D Expenditure Breakdown (£thousands)",
        "headers": [
          "Department",
          "2009 Spend (£k)",
          "2010 Projected Change"
        ],
        "rows": [
          [
            "Biotech Research",
            "425.9",
            "+2.0%"
          ],
          [
            "Materials Lab",
            "672.8",
            "+1.5%"
          ],
          [
            "Software Systems",
            "215.5",
            "+3.0%"
          ],
          [
            "Clean Energy",
            "1056.0",
            "+0.8%"
          ],
          [
            "Logistics & QA",
            "156.4",
            "-1.0%"
          ]
        ]
      },
      "question": "What is the ratio of Clean Energy spend to Biotech Research spend in 2009 (to 2 decimal places)?",
      "options": [
        "2.48 : 1",
        "2.15 : 1",
        "1.57 : 1",
        "3.12 : 1",
        "2.62 : 1"
      ],
      "answer": "2.48 : 1",
      "explanation": "1056.0 / 425.9 = 2.479 ≈ 2.48 : 1."
    }
  ]
};

export const ABSTRACT_PREP_BANKS = {
  "1": [
    {
      "id": "abs_prep_1_1",
      "section": "abstract",
      "patternPrompt": "Sequence: [ ▲ ] → [ ▲▲ ] → [ ▲▲▲ ] → [ ? ]",
      "question": "Which figure logically completes the sequence?",
      "options": [
        "[ ▲▲▲▲ ]",
        "[ ▲▲ ]",
        "[ ▼▼▼▼ ]",
        "[ ▲ ]"
      ],
      "answer": "[ ▲▲▲▲ ]",
      "explanation": "Each step adds one upright triangle (+1)."
    },
    {
      "id": "abs_prep_1_2",
      "section": "abstract",
      "patternPrompt": "Clockwise Rotation (90° per step): [ ⬆ ] → [ ➡ ] → [ ⬇ ] → [ ? ]",
      "question": "Which arrow completes the rotation series?",
      "options": [
        "[ ⬅ ]",
        "[ ⬆ ]",
        "[ ↗ ]",
        "[ ⬇ ]"
      ],
      "answer": "[ ⬅ ]",
      "explanation": "Rotating 90° clockwise from Down (⬇) points Left (⬅)."
    },
    {
      "id": "abs_prep_1_3",
      "section": "abstract",
      "patternPrompt": "Alternating Shading & Sides: [ ○ ] → [ ● ] → [ △ ] → [ ▲ ] → [ □ ] → [ ? ]",
      "question": "Which shape continues the alternating rule?",
      "options": [
        "[ ■ ]",
        "[ ○ ]",
        "[ ▲ ]",
        "[ ◇ ]"
      ],
      "answer": "[ ■ ]",
      "explanation": "Shapes increase sides (circle, triangle, square) in unshaded/shaded pairs."
    },
    {
      "id": "abs_prep_1_4",
      "section": "abstract",
      "patternPrompt": "45° Clockwise Step: [ ↑ ] → [ ↗ ] → [ → ] → [ ↘ ] → [ ? ]",
      "question": "Which arrow comes next in the sequence?",
      "options": [
        "[ ↓ ]",
        "[ ↙ ]",
        "[ ← ]",
        "[ ↑ ]"
      ],
      "answer": "[ ↓ ]",
      "explanation": "Each step rotates 45° clockwise; 45° clockwise from ↘ is ↓."
    },
    {
      "id": "abs_prep_1_5",
      "section": "abstract",
      "patternPrompt": "Subtraction Matrix: [ ■■■■ ] − [ ■■ ] = [ □□ ]   |   [ ■■■■■ ] − [ ■■ ] = [ ? ]",
      "question": "Applying the same horizontal rule, which block completes the second row?",
      "options": [
        "[ □□□ ]",
        "[ ■■■ ]",
        "[ □□ ]",
        "[ ■■■■■ ]"
      ],
      "answer": "[ □□□ ]",
      "explanation": "Subtracting the second count from the first leaves unshaded squares (5 − 2 = 3 unshaded)."
    },
    {
      "id": "abs_prep_1_6",
      "section": "abstract",
      "patternPrompt": "Inner/Outer Swap: [ (■) ] → [ [●] ] → [ (▲) ] → [ ? ]",
      "question": "Which pair follows the alternating bracket and inner-shape rule?",
      "options": [
        "[ [◆] ]",
        "[ (●) ]",
        "[ [■] ]",
        "[ (□) ]"
      ],
      "answer": "[ [◆] ]",
      "explanation": "Outer brackets alternate ( ) and [ ], while inner shaded shapes gain 1 side per step (4→circle/0→3→4 diamond)."
    },
    {
      "id": "abs_prep_1_7",
      "section": "abstract",
      "patternPrompt": "Count Conservation (6 shapes per box): [ ■ ●●●●● ] → [ □ ●●●● ] → [ ■ ●●● ] → [ ? ]",
      "question": "If a black square requires an odd number of circles and a white square requires an even number, which box is valid?",
      "options": [
        "[ □ ●● ]",
        "[ ■ ●● ]",
        "[ □ ●●● ]",
        "[ ■ ●●●● ]"
      ],
      "answer": "[ □ ●● ]",
      "explanation": "White square pairs with an even number of circles (2), continuing the −1 circle progression."
    },
    {
      "id": "abs_prep_1_8",
      "section": "abstract",
      "patternPrompt": "Grid Row Rule: Row 1: [ ○ | ⊗ | ● ]   Row 2: [ △ | ▲ | ◬ ]   Row 3: [ □ | ■ | ? ]",
      "question": "Each row contains one plain, one shaded, and one crossed/patterned shape. Which completes Row 3?",
      "options": [
        "[ ⊞ ]",
        "[ □ ]",
        "[ ■ ]",
        "[ ○ ]"
      ],
      "answer": "[ ⊞ ]",
      "explanation": "Row 3 already has plain (□) and shaded (■), so it needs the patterned square (⊞)."
    },
    {
      "id": "abs_prep_1_9",
      "section": "abstract",
      "patternPrompt": "Sequence: [ ▲ ] → [ ▲▲ ] → [ ▲▲▲ ] → [ ? ]",
      "question": "Which figure logically completes the sequence?",
      "options": [
        "[ ▲▲▲▲ ]",
        "[ ▲▲ ]",
        "[ ▼▼▼▼ ]",
        "[ ▲ ]"
      ],
      "answer": "[ ▲▲▲▲ ]",
      "explanation": "Each step adds one upright triangle (+1)."
    },
    {
      "id": "abs_prep_1_10",
      "section": "abstract",
      "patternPrompt": "Clockwise Rotation (90° per step): [ ⬆ ] → [ ➡ ] → [ ⬇ ] → [ ? ]",
      "question": "Which arrow completes the rotation series?",
      "options": [
        "[ ⬅ ]",
        "[ ⬆ ]",
        "[ ↗ ]",
        "[ ⬇ ]"
      ],
      "answer": "[ ⬅ ]",
      "explanation": "Rotating 90° clockwise from Down (⬇) points Left (⬅)."
    },
    {
      "id": "abs_prep_1_11",
      "section": "abstract",
      "patternPrompt": "Alternating Shading & Sides: [ ○ ] → [ ● ] → [ △ ] → [ ▲ ] → [ □ ] → [ ? ]",
      "question": "Which shape continues the alternating rule?",
      "options": [
        "[ ■ ]",
        "[ ○ ]",
        "[ ▲ ]",
        "[ ◇ ]"
      ],
      "answer": "[ ■ ]",
      "explanation": "Shapes increase sides (circle, triangle, square) in unshaded/shaded pairs."
    },
    {
      "id": "abs_prep_1_12",
      "section": "abstract",
      "patternPrompt": "45° Clockwise Step: [ ↑ ] → [ ↗ ] → [ → ] → [ ↘ ] → [ ? ]",
      "question": "Which arrow comes next in the sequence?",
      "options": [
        "[ ↓ ]",
        "[ ↙ ]",
        "[ ← ]",
        "[ ↑ ]"
      ],
      "answer": "[ ↓ ]",
      "explanation": "Each step rotates 45° clockwise; 45° clockwise from ↘ is ↓."
    }
  ],
  "2": [
    {
      "id": "abs_prep_2_1",
      "section": "abstract",
      "patternPrompt": "Subtraction Matrix: [ ■■■■ ] − [ ■■ ] = [ □□ ]   |   [ ■■■■■ ] − [ ■■ ] = [ ? ]",
      "question": "Applying the same horizontal rule, which block completes the second row?",
      "options": [
        "[ □□□ ]",
        "[ ■■■ ]",
        "[ □□ ]",
        "[ ■■■■■ ]"
      ],
      "answer": "[ □□□ ]",
      "explanation": "Subtracting the second count from the first leaves unshaded squares (5 − 2 = 3 unshaded)."
    },
    {
      "id": "abs_prep_2_2",
      "section": "abstract",
      "patternPrompt": "Inner/Outer Swap: [ (■) ] → [ [●] ] → [ (▲) ] → [ ? ]",
      "question": "Which pair follows the alternating bracket and inner-shape rule?",
      "options": [
        "[ [◆] ]",
        "[ (●) ]",
        "[ [■] ]",
        "[ (□) ]"
      ],
      "answer": "[ [◆] ]",
      "explanation": "Outer brackets alternate ( ) and [ ], while inner shaded shapes gain 1 side per step (4→circle/0→3→4 diamond)."
    },
    {
      "id": "abs_prep_2_3",
      "section": "abstract",
      "patternPrompt": "Count Conservation (6 shapes per box): [ ■ ●●●●● ] → [ □ ●●●● ] → [ ■ ●●● ] → [ ? ]",
      "question": "If a black square requires an odd number of circles and a white square requires an even number, which box is valid?",
      "options": [
        "[ □ ●● ]",
        "[ ■ ●● ]",
        "[ □ ●●● ]",
        "[ ■ ●●●● ]"
      ],
      "answer": "[ □ ●● ]",
      "explanation": "White square pairs with an even number of circles (2), continuing the −1 circle progression."
    },
    {
      "id": "abs_prep_2_4",
      "section": "abstract",
      "patternPrompt": "Grid Row Rule: Row 1: [ ○ | ⊗ | ● ]   Row 2: [ △ | ▲ | ◬ ]   Row 3: [ □ | ■ | ? ]",
      "question": "Each row contains one plain, one shaded, and one crossed/patterned shape. Which completes Row 3?",
      "options": [
        "[ ⊞ ]",
        "[ □ ]",
        "[ ■ ]",
        "[ ○ ]"
      ],
      "answer": "[ ⊞ ]",
      "explanation": "Row 3 already has plain (□) and shaded (■), so it needs the patterned square (⊞)."
    },
    {
      "id": "abs_prep_2_5",
      "section": "abstract",
      "patternPrompt": "Sequence: [ ▲ ] → [ ▲▲ ] → [ ▲▲▲ ] → [ ? ]",
      "question": "Which figure logically completes the sequence?",
      "options": [
        "[ ▲▲▲▲ ]",
        "[ ▲▲ ]",
        "[ ▼▼▼▼ ]",
        "[ ▲ ]"
      ],
      "answer": "[ ▲▲▲▲ ]",
      "explanation": "Each step adds one upright triangle (+1)."
    },
    {
      "id": "abs_prep_2_6",
      "section": "abstract",
      "patternPrompt": "Clockwise Rotation (90° per step): [ ⬆ ] → [ ➡ ] → [ ⬇ ] → [ ? ]",
      "question": "Which arrow completes the rotation series?",
      "options": [
        "[ ⬅ ]",
        "[ ⬆ ]",
        "[ ↗ ]",
        "[ ⬇ ]"
      ],
      "answer": "[ ⬅ ]",
      "explanation": "Rotating 90° clockwise from Down (⬇) points Left (⬅)."
    },
    {
      "id": "abs_prep_2_7",
      "section": "abstract",
      "patternPrompt": "Alternating Shading & Sides: [ ○ ] → [ ● ] → [ △ ] → [ ▲ ] → [ □ ] → [ ? ]",
      "question": "Which shape continues the alternating rule?",
      "options": [
        "[ ■ ]",
        "[ ○ ]",
        "[ ▲ ]",
        "[ ◇ ]"
      ],
      "answer": "[ ■ ]",
      "explanation": "Shapes increase sides (circle, triangle, square) in unshaded/shaded pairs."
    },
    {
      "id": "abs_prep_2_8",
      "section": "abstract",
      "patternPrompt": "45° Clockwise Step: [ ↑ ] → [ ↗ ] → [ → ] → [ ↘ ] → [ ? ]",
      "question": "Which arrow comes next in the sequence?",
      "options": [
        "[ ↓ ]",
        "[ ↙ ]",
        "[ ← ]",
        "[ ↑ ]"
      ],
      "answer": "[ ↓ ]",
      "explanation": "Each step rotates 45° clockwise; 45° clockwise from ↘ is ↓."
    },
    {
      "id": "abs_prep_2_9",
      "section": "abstract",
      "patternPrompt": "Subtraction Matrix: [ ■■■■ ] − [ ■■ ] = [ □□ ]   |   [ ■■■■■ ] − [ ■■ ] = [ ? ]",
      "question": "Applying the same horizontal rule, which block completes the second row?",
      "options": [
        "[ □□□ ]",
        "[ ■■■ ]",
        "[ □□ ]",
        "[ ■■■■■ ]"
      ],
      "answer": "[ □□□ ]",
      "explanation": "Subtracting the second count from the first leaves unshaded squares (5 − 2 = 3 unshaded)."
    },
    {
      "id": "abs_prep_2_10",
      "section": "abstract",
      "patternPrompt": "Inner/Outer Swap: [ (■) ] → [ [●] ] → [ (▲) ] → [ ? ]",
      "question": "Which pair follows the alternating bracket and inner-shape rule?",
      "options": [
        "[ [◆] ]",
        "[ (●) ]",
        "[ [■] ]",
        "[ (□) ]"
      ],
      "answer": "[ [◆] ]",
      "explanation": "Outer brackets alternate ( ) and [ ], while inner shaded shapes gain 1 side per step (4→circle/0→3→4 diamond)."
    },
    {
      "id": "abs_prep_2_11",
      "section": "abstract",
      "patternPrompt": "Count Conservation (6 shapes per box): [ ■ ●●●●● ] → [ □ ●●●● ] → [ ■ ●●● ] → [ ? ]",
      "question": "If a black square requires an odd number of circles and a white square requires an even number, which box is valid?",
      "options": [
        "[ □ ●● ]",
        "[ ■ ●● ]",
        "[ □ ●●● ]",
        "[ ■ ●●●● ]"
      ],
      "answer": "[ □ ●● ]",
      "explanation": "White square pairs with an even number of circles (2), continuing the −1 circle progression."
    },
    {
      "id": "abs_prep_2_12",
      "section": "abstract",
      "patternPrompt": "Grid Row Rule: Row 1: [ ○ | ⊗ | ● ]   Row 2: [ △ | ▲ | ◬ ]   Row 3: [ □ | ■ | ? ]",
      "question": "Each row contains one plain, one shaded, and one crossed/patterned shape. Which completes Row 3?",
      "options": [
        "[ ⊞ ]",
        "[ □ ]",
        "[ ■ ]",
        "[ ○ ]"
      ],
      "answer": "[ ⊞ ]",
      "explanation": "Row 3 already has plain (□) and shaded (■), so it needs the patterned square (⊞)."
    }
  ],
  "3": [
    {
      "id": "abs_prep_3_1",
      "section": "abstract",
      "patternPrompt": "Sequence: [ ▲ ] → [ ▲▲ ] → [ ▲▲▲ ] → [ ? ]",
      "question": "Which figure logically completes the sequence?",
      "options": [
        "[ ▲▲▲▲ ]",
        "[ ▲▲ ]",
        "[ ▼▼▼▼ ]",
        "[ ▲ ]"
      ],
      "answer": "[ ▲▲▲▲ ]",
      "explanation": "Each step adds one upright triangle (+1)."
    },
    {
      "id": "abs_prep_3_2",
      "section": "abstract",
      "patternPrompt": "Clockwise Rotation (90° per step): [ ⬆ ] → [ ➡ ] → [ ⬇ ] → [ ? ]",
      "question": "Which arrow completes the rotation series?",
      "options": [
        "[ ⬅ ]",
        "[ ⬆ ]",
        "[ ↗ ]",
        "[ ⬇ ]"
      ],
      "answer": "[ ⬅ ]",
      "explanation": "Rotating 90° clockwise from Down (⬇) points Left (⬅)."
    },
    {
      "id": "abs_prep_3_3",
      "section": "abstract",
      "patternPrompt": "Alternating Shading & Sides: [ ○ ] → [ ● ] → [ △ ] → [ ▲ ] → [ □ ] → [ ? ]",
      "question": "Which shape continues the alternating rule?",
      "options": [
        "[ ■ ]",
        "[ ○ ]",
        "[ ▲ ]",
        "[ ◇ ]"
      ],
      "answer": "[ ■ ]",
      "explanation": "Shapes increase sides (circle, triangle, square) in unshaded/shaded pairs."
    },
    {
      "id": "abs_prep_3_4",
      "section": "abstract",
      "patternPrompt": "45° Clockwise Step: [ ↑ ] → [ ↗ ] → [ → ] → [ ↘ ] → [ ? ]",
      "question": "Which arrow comes next in the sequence?",
      "options": [
        "[ ↓ ]",
        "[ ↙ ]",
        "[ ← ]",
        "[ ↑ ]"
      ],
      "answer": "[ ↓ ]",
      "explanation": "Each step rotates 45° clockwise; 45° clockwise from ↘ is ↓."
    },
    {
      "id": "abs_prep_3_5",
      "section": "abstract",
      "patternPrompt": "Subtraction Matrix: [ ■■■■ ] − [ ■■ ] = [ □□ ]   |   [ ■■■■■ ] − [ ■■ ] = [ ? ]",
      "question": "Applying the same horizontal rule, which block completes the second row?",
      "options": [
        "[ □□□ ]",
        "[ ■■■ ]",
        "[ □□ ]",
        "[ ■■■■■ ]"
      ],
      "answer": "[ □□□ ]",
      "explanation": "Subtracting the second count from the first leaves unshaded squares (5 − 2 = 3 unshaded)."
    },
    {
      "id": "abs_prep_3_6",
      "section": "abstract",
      "patternPrompt": "Inner/Outer Swap: [ (■) ] → [ [●] ] → [ (▲) ] → [ ? ]",
      "question": "Which pair follows the alternating bracket and inner-shape rule?",
      "options": [
        "[ [◆] ]",
        "[ (●) ]",
        "[ [■] ]",
        "[ (□) ]"
      ],
      "answer": "[ [◆] ]",
      "explanation": "Outer brackets alternate ( ) and [ ], while inner shaded shapes gain 1 side per step (4→circle/0→3→4 diamond)."
    },
    {
      "id": "abs_prep_3_7",
      "section": "abstract",
      "patternPrompt": "Count Conservation (6 shapes per box): [ ■ ●●●●● ] → [ □ ●●●● ] → [ ■ ●●● ] → [ ? ]",
      "question": "If a black square requires an odd number of circles and a white square requires an even number, which box is valid?",
      "options": [
        "[ □ ●● ]",
        "[ ■ ●● ]",
        "[ □ ●●● ]",
        "[ ■ ●●●● ]"
      ],
      "answer": "[ □ ●● ]",
      "explanation": "White square pairs with an even number of circles (2), continuing the −1 circle progression."
    },
    {
      "id": "abs_prep_3_8",
      "section": "abstract",
      "patternPrompt": "Grid Row Rule: Row 1: [ ○ | ⊗ | ● ]   Row 2: [ △ | ▲ | ◬ ]   Row 3: [ □ | ■ | ? ]",
      "question": "Each row contains one plain, one shaded, and one crossed/patterned shape. Which completes Row 3?",
      "options": [
        "[ ⊞ ]",
        "[ □ ]",
        "[ ■ ]",
        "[ ○ ]"
      ],
      "answer": "[ ⊞ ]",
      "explanation": "Row 3 already has plain (□) and shaded (■), so it needs the patterned square (⊞)."
    },
    {
      "id": "abs_prep_3_9",
      "section": "abstract",
      "patternPrompt": "Sequence: [ ▲ ] → [ ▲▲ ] → [ ▲▲▲ ] → [ ? ]",
      "question": "Which figure logically completes the sequence?",
      "options": [
        "[ ▲▲▲▲ ]",
        "[ ▲▲ ]",
        "[ ▼▼▼▼ ]",
        "[ ▲ ]"
      ],
      "answer": "[ ▲▲▲▲ ]",
      "explanation": "Each step adds one upright triangle (+1)."
    },
    {
      "id": "abs_prep_3_10",
      "section": "abstract",
      "patternPrompt": "Clockwise Rotation (90° per step): [ ⬆ ] → [ ➡ ] → [ ⬇ ] → [ ? ]",
      "question": "Which arrow completes the rotation series?",
      "options": [
        "[ ⬅ ]",
        "[ ⬆ ]",
        "[ ↗ ]",
        "[ ⬇ ]"
      ],
      "answer": "[ ⬅ ]",
      "explanation": "Rotating 90° clockwise from Down (⬇) points Left (⬅)."
    },
    {
      "id": "abs_prep_3_11",
      "section": "abstract",
      "patternPrompt": "Alternating Shading & Sides: [ ○ ] → [ ● ] → [ △ ] → [ ▲ ] → [ □ ] → [ ? ]",
      "question": "Which shape continues the alternating rule?",
      "options": [
        "[ ■ ]",
        "[ ○ ]",
        "[ ▲ ]",
        "[ ◇ ]"
      ],
      "answer": "[ ■ ]",
      "explanation": "Shapes increase sides (circle, triangle, square) in unshaded/shaded pairs."
    },
    {
      "id": "abs_prep_3_12",
      "section": "abstract",
      "patternPrompt": "45° Clockwise Step: [ ↑ ] → [ ↗ ] → [ → ] → [ ↘ ] → [ ? ]",
      "question": "Which arrow comes next in the sequence?",
      "options": [
        "[ ↓ ]",
        "[ ↙ ]",
        "[ ← ]",
        "[ ↑ ]"
      ],
      "answer": "[ ↓ ]",
      "explanation": "Each step rotates 45° clockwise; 45° clockwise from ↘ is ↓."
    }
  ],
  "4": [
    {
      "id": "abs_prep_4_1",
      "section": "abstract",
      "patternPrompt": "Subtraction Matrix: [ ■■■■ ] − [ ■■ ] = [ □□ ]   |   [ ■■■■■ ] − [ ■■ ] = [ ? ]",
      "question": "Applying the same horizontal rule, which block completes the second row?",
      "options": [
        "[ □□□ ]",
        "[ ■■■ ]",
        "[ □□ ]",
        "[ ■■■■■ ]"
      ],
      "answer": "[ □□□ ]",
      "explanation": "Subtracting the second count from the first leaves unshaded squares (5 − 2 = 3 unshaded)."
    },
    {
      "id": "abs_prep_4_2",
      "section": "abstract",
      "patternPrompt": "Inner/Outer Swap: [ (■) ] → [ [●] ] → [ (▲) ] → [ ? ]",
      "question": "Which pair follows the alternating bracket and inner-shape rule?",
      "options": [
        "[ [◆] ]",
        "[ (●) ]",
        "[ [■] ]",
        "[ (□) ]"
      ],
      "answer": "[ [◆] ]",
      "explanation": "Outer brackets alternate ( ) and [ ], while inner shaded shapes gain 1 side per step (4→circle/0→3→4 diamond)."
    },
    {
      "id": "abs_prep_4_3",
      "section": "abstract",
      "patternPrompt": "Count Conservation (6 shapes per box): [ ■ ●●●●● ] → [ □ ●●●● ] → [ ■ ●●● ] → [ ? ]",
      "question": "If a black square requires an odd number of circles and a white square requires an even number, which box is valid?",
      "options": [
        "[ □ ●● ]",
        "[ ■ ●● ]",
        "[ □ ●●● ]",
        "[ ■ ●●●● ]"
      ],
      "answer": "[ □ ●● ]",
      "explanation": "White square pairs with an even number of circles (2), continuing the −1 circle progression."
    },
    {
      "id": "abs_prep_4_4",
      "section": "abstract",
      "patternPrompt": "Grid Row Rule: Row 1: [ ○ | ⊗ | ● ]   Row 2: [ △ | ▲ | ◬ ]   Row 3: [ □ | ■ | ? ]",
      "question": "Each row contains one plain, one shaded, and one crossed/patterned shape. Which completes Row 3?",
      "options": [
        "[ ⊞ ]",
        "[ □ ]",
        "[ ■ ]",
        "[ ○ ]"
      ],
      "answer": "[ ⊞ ]",
      "explanation": "Row 3 already has plain (□) and shaded (■), so it needs the patterned square (⊞)."
    },
    {
      "id": "abs_prep_4_5",
      "section": "abstract",
      "patternPrompt": "Sequence: [ ▲ ] → [ ▲▲ ] → [ ▲▲▲ ] → [ ? ]",
      "question": "Which figure logically completes the sequence?",
      "options": [
        "[ ▲▲▲▲ ]",
        "[ ▲▲ ]",
        "[ ▼▼▼▼ ]",
        "[ ▲ ]"
      ],
      "answer": "[ ▲▲▲▲ ]",
      "explanation": "Each step adds one upright triangle (+1)."
    },
    {
      "id": "abs_prep_4_6",
      "section": "abstract",
      "patternPrompt": "Clockwise Rotation (90° per step): [ ⬆ ] → [ ➡ ] → [ ⬇ ] → [ ? ]",
      "question": "Which arrow completes the rotation series?",
      "options": [
        "[ ⬅ ]",
        "[ ⬆ ]",
        "[ ↗ ]",
        "[ ⬇ ]"
      ],
      "answer": "[ ⬅ ]",
      "explanation": "Rotating 90° clockwise from Down (⬇) points Left (⬅)."
    },
    {
      "id": "abs_prep_4_7",
      "section": "abstract",
      "patternPrompt": "Alternating Shading & Sides: [ ○ ] → [ ● ] → [ △ ] → [ ▲ ] → [ □ ] → [ ? ]",
      "question": "Which shape continues the alternating rule?",
      "options": [
        "[ ■ ]",
        "[ ○ ]",
        "[ ▲ ]",
        "[ ◇ ]"
      ],
      "answer": "[ ■ ]",
      "explanation": "Shapes increase sides (circle, triangle, square) in unshaded/shaded pairs."
    },
    {
      "id": "abs_prep_4_8",
      "section": "abstract",
      "patternPrompt": "45° Clockwise Step: [ ↑ ] → [ ↗ ] → [ → ] → [ ↘ ] → [ ? ]",
      "question": "Which arrow comes next in the sequence?",
      "options": [
        "[ ↓ ]",
        "[ ↙ ]",
        "[ ← ]",
        "[ ↑ ]"
      ],
      "answer": "[ ↓ ]",
      "explanation": "Each step rotates 45° clockwise; 45° clockwise from ↘ is ↓."
    },
    {
      "id": "abs_prep_4_9",
      "section": "abstract",
      "patternPrompt": "Subtraction Matrix: [ ■■■■ ] − [ ■■ ] = [ □□ ]   |   [ ■■■■■ ] − [ ■■ ] = [ ? ]",
      "question": "Applying the same horizontal rule, which block completes the second row?",
      "options": [
        "[ □□□ ]",
        "[ ■■■ ]",
        "[ □□ ]",
        "[ ■■■■■ ]"
      ],
      "answer": "[ □□□ ]",
      "explanation": "Subtracting the second count from the first leaves unshaded squares (5 − 2 = 3 unshaded)."
    },
    {
      "id": "abs_prep_4_10",
      "section": "abstract",
      "patternPrompt": "Inner/Outer Swap: [ (■) ] → [ [●] ] → [ (▲) ] → [ ? ]",
      "question": "Which pair follows the alternating bracket and inner-shape rule?",
      "options": [
        "[ [◆] ]",
        "[ (●) ]",
        "[ [■] ]",
        "[ (□) ]"
      ],
      "answer": "[ [◆] ]",
      "explanation": "Outer brackets alternate ( ) and [ ], while inner shaded shapes gain 1 side per step (4→circle/0→3→4 diamond)."
    },
    {
      "id": "abs_prep_4_11",
      "section": "abstract",
      "patternPrompt": "Count Conservation (6 shapes per box): [ ■ ●●●●● ] → [ □ ●●●● ] → [ ■ ●●● ] → [ ? ]",
      "question": "If a black square requires an odd number of circles and a white square requires an even number, which box is valid?",
      "options": [
        "[ □ ●● ]",
        "[ ■ ●● ]",
        "[ □ ●●● ]",
        "[ ■ ●●●● ]"
      ],
      "answer": "[ □ ●● ]",
      "explanation": "White square pairs with an even number of circles (2), continuing the −1 circle progression."
    },
    {
      "id": "abs_prep_4_12",
      "section": "abstract",
      "patternPrompt": "Grid Row Rule: Row 1: [ ○ | ⊗ | ● ]   Row 2: [ △ | ▲ | ◬ ]   Row 3: [ □ | ■ | ? ]",
      "question": "Each row contains one plain, one shaded, and one crossed/patterned shape. Which completes Row 3?",
      "options": [
        "[ ⊞ ]",
        "[ □ ]",
        "[ ■ ]",
        "[ ○ ]"
      ],
      "answer": "[ ⊞ ]",
      "explanation": "Row 3 already has plain (□) and shaded (■), so it needs the patterned square (⊞)."
    }
  ],
  "5": [
    {
      "id": "abs_prep_5_1",
      "section": "abstract",
      "patternPrompt": "Sequence: [ ▲ ] → [ ▲▲ ] → [ ▲▲▲ ] → [ ? ]",
      "question": "Which figure logically completes the sequence?",
      "options": [
        "[ ▲▲▲▲ ]",
        "[ ▲▲ ]",
        "[ ▼▼▼▼ ]",
        "[ ▲ ]"
      ],
      "answer": "[ ▲▲▲▲ ]",
      "explanation": "Each step adds one upright triangle (+1)."
    },
    {
      "id": "abs_prep_5_2",
      "section": "abstract",
      "patternPrompt": "Clockwise Rotation (90° per step): [ ⬆ ] → [ ➡ ] → [ ⬇ ] → [ ? ]",
      "question": "Which arrow completes the rotation series?",
      "options": [
        "[ ⬅ ]",
        "[ ⬆ ]",
        "[ ↗ ]",
        "[ ⬇ ]"
      ],
      "answer": "[ ⬅ ]",
      "explanation": "Rotating 90° clockwise from Down (⬇) points Left (⬅)."
    },
    {
      "id": "abs_prep_5_3",
      "section": "abstract",
      "patternPrompt": "Alternating Shading & Sides: [ ○ ] → [ ● ] → [ △ ] → [ ▲ ] → [ □ ] → [ ? ]",
      "question": "Which shape continues the alternating rule?",
      "options": [
        "[ ■ ]",
        "[ ○ ]",
        "[ ▲ ]",
        "[ ◇ ]"
      ],
      "answer": "[ ■ ]",
      "explanation": "Shapes increase sides (circle, triangle, square) in unshaded/shaded pairs."
    },
    {
      "id": "abs_prep_5_4",
      "section": "abstract",
      "patternPrompt": "45° Clockwise Step: [ ↑ ] → [ ↗ ] → [ → ] → [ ↘ ] → [ ? ]",
      "question": "Which arrow comes next in the sequence?",
      "options": [
        "[ ↓ ]",
        "[ ↙ ]",
        "[ ← ]",
        "[ ↑ ]"
      ],
      "answer": "[ ↓ ]",
      "explanation": "Each step rotates 45° clockwise; 45° clockwise from ↘ is ↓."
    },
    {
      "id": "abs_prep_5_5",
      "section": "abstract",
      "patternPrompt": "Subtraction Matrix: [ ■■■■ ] − [ ■■ ] = [ □□ ]   |   [ ■■■■■ ] − [ ■■ ] = [ ? ]",
      "question": "Applying the same horizontal rule, which block completes the second row?",
      "options": [
        "[ □□□ ]",
        "[ ■■■ ]",
        "[ □□ ]",
        "[ ■■■■■ ]"
      ],
      "answer": "[ □□□ ]",
      "explanation": "Subtracting the second count from the first leaves unshaded squares (5 − 2 = 3 unshaded)."
    },
    {
      "id": "abs_prep_5_6",
      "section": "abstract",
      "patternPrompt": "Inner/Outer Swap: [ (■) ] → [ [●] ] → [ (▲) ] → [ ? ]",
      "question": "Which pair follows the alternating bracket and inner-shape rule?",
      "options": [
        "[ [◆] ]",
        "[ (●) ]",
        "[ [■] ]",
        "[ (□) ]"
      ],
      "answer": "[ [◆] ]",
      "explanation": "Outer brackets alternate ( ) and [ ], while inner shaded shapes gain 1 side per step (4→circle/0→3→4 diamond)."
    },
    {
      "id": "abs_prep_5_7",
      "section": "abstract",
      "patternPrompt": "Count Conservation (6 shapes per box): [ ■ ●●●●● ] → [ □ ●●●● ] → [ ■ ●●● ] → [ ? ]",
      "question": "If a black square requires an odd number of circles and a white square requires an even number, which box is valid?",
      "options": [
        "[ □ ●● ]",
        "[ ■ ●● ]",
        "[ □ ●●● ]",
        "[ ■ ●●●● ]"
      ],
      "answer": "[ □ ●● ]",
      "explanation": "White square pairs with an even number of circles (2), continuing the −1 circle progression."
    },
    {
      "id": "abs_prep_5_8",
      "section": "abstract",
      "patternPrompt": "Grid Row Rule: Row 1: [ ○ | ⊗ | ● ]   Row 2: [ △ | ▲ | ◬ ]   Row 3: [ □ | ■ | ? ]",
      "question": "Each row contains one plain, one shaded, and one crossed/patterned shape. Which completes Row 3?",
      "options": [
        "[ ⊞ ]",
        "[ □ ]",
        "[ ■ ]",
        "[ ○ ]"
      ],
      "answer": "[ ⊞ ]",
      "explanation": "Row 3 already has plain (□) and shaded (■), so it needs the patterned square (⊞)."
    },
    {
      "id": "abs_prep_5_9",
      "section": "abstract",
      "patternPrompt": "Sequence: [ ▲ ] → [ ▲▲ ] → [ ▲▲▲ ] → [ ? ]",
      "question": "Which figure logically completes the sequence?",
      "options": [
        "[ ▲▲▲▲ ]",
        "[ ▲▲ ]",
        "[ ▼▼▼▼ ]",
        "[ ▲ ]"
      ],
      "answer": "[ ▲▲▲▲ ]",
      "explanation": "Each step adds one upright triangle (+1)."
    },
    {
      "id": "abs_prep_5_10",
      "section": "abstract",
      "patternPrompt": "Clockwise Rotation (90° per step): [ ⬆ ] → [ ➡ ] → [ ⬇ ] → [ ? ]",
      "question": "Which arrow completes the rotation series?",
      "options": [
        "[ ⬅ ]",
        "[ ⬆ ]",
        "[ ↗ ]",
        "[ ⬇ ]"
      ],
      "answer": "[ ⬅ ]",
      "explanation": "Rotating 90° clockwise from Down (⬇) points Left (⬅)."
    },
    {
      "id": "abs_prep_5_11",
      "section": "abstract",
      "patternPrompt": "Alternating Shading & Sides: [ ○ ] → [ ● ] → [ △ ] → [ ▲ ] → [ □ ] → [ ? ]",
      "question": "Which shape continues the alternating rule?",
      "options": [
        "[ ■ ]",
        "[ ○ ]",
        "[ ▲ ]",
        "[ ◇ ]"
      ],
      "answer": "[ ■ ]",
      "explanation": "Shapes increase sides (circle, triangle, square) in unshaded/shaded pairs."
    },
    {
      "id": "abs_prep_5_12",
      "section": "abstract",
      "patternPrompt": "45° Clockwise Step: [ ↑ ] → [ ↗ ] → [ → ] → [ ↘ ] → [ ? ]",
      "question": "Which arrow comes next in the sequence?",
      "options": [
        "[ ↓ ]",
        "[ ↙ ]",
        "[ ← ]",
        "[ ↑ ]"
      ],
      "answer": "[ ↓ ]",
      "explanation": "Each step rotates 45° clockwise; 45° clockwise from ↘ is ↓."
    }
  ]
};

export const SUPER_TESTS = Array.from({ length: 10 }, (_, idx) => {
  const id = idx + 1;
  const questions = TEST_QUESTION_BANKS[String(id)] || TEST_QUESTION_BANKS["1"];
  return {
    id,
    mode: "super",
    title: `Super Test ${id}`,
    description:
      "Full 3-section timed assessment covering Verbal, Numerical, and Abstract Reasoning.",
    durationSeconds: TEST_CONFIG.totalDurationSeconds,
    questionCount: questions.length,
  };
});

export const ADDITIONAL_NUMERICAL_PREP = Array.from({ length: 5 }, (_, idx) => {
  const prepNum = idx + 1;
  const sourceTestNum = 10 + prepNum;
  const questions = ADDITIONAL_NUMERICAL_PREP_BANKS[String(prepNum)] || [];
  return {
    id: `num-prep-${prepNum}`,
    prepNum,
    mode: "numerical-prep",
    title: `Additional Numerical Prep ${prepNum} (Test ${sourceTestNum})`,
    description: `Targeted numerical reasoning drill drawn from Numerical Reasoning Test ${sourceTestNum}.`,
    durationSeconds: TEST_CONFIG.numPrepDurationSeconds,
    questionCount: questions.length,
  };
});

export const ABSTRACT_REASONING_PREP = Array.from({ length: 5 }, (_, idx) => {
  const prepNum = idx + 1;
  const questions = ABSTRACT_PREP_BANKS[String(prepNum)] || [];
  const labelSuffix = prepNum === 5 ? " (Abstract Test 11 Focus)" : "";
  return {
    id: `abs-prep-${prepNum}`,
    prepNum,
    mode: "abstract-prep",
    title: `Abstract Reasoning Prep ${prepNum}${labelSuffix}`,
    description:
      "Inductive and abstract pattern reasoning practice covering sequence rules, rotations, and shading.",
    durationSeconds: TEST_CONFIG.absPrepDurationSeconds,
    questionCount: questions.length,
  };
});

export function getTestById(testId) {
  const strId = String(testId || "1");
  if (strId.startsWith("num-prep-")) {
    const meta = ADDITIONAL_NUMERICAL_PREP.find((t) => t.id === strId) || ADDITIONAL_NUMERICAL_PREP[0];
    return { ...meta, questions: ADDITIONAL_NUMERICAL_PREP_BANKS[String(meta.prepNum)] || [] };
  }
  if (strId.startsWith("abs-prep-")) {
    const meta = ABSTRACT_REASONING_PREP.find((t) => t.id === strId) || ABSTRACT_REASONING_PREP[0];
    return { ...meta, questions: ABSTRACT_PREP_BANKS[String(meta.prepNum)] || [] };
  }
  const numId = Number(strId) || 1;
  const meta = SUPER_TESTS.find((t) => t.id === numId) || SUPER_TESTS[0];
  const questions = TEST_QUESTION_BANKS[String(meta.id)] || TEST_QUESTION_BANKS["1"];
  return { ...meta, questions };
}
