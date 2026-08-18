// Common App supplemental essay prompts — 2025–2026 application cycle.
// Prompts may change annually; verify current prompts at commonapp.org.
// Short-answer questions (50 words or fewer) are excluded — this list
// focuses on essay prompts suitable for full-draft review.

export type CollegePrompt = {
  id: string;
  label: string;
  text: string;
  wordLimit: number;
};

export type College = {
  id: string;
  name: string;
  prompts: CollegePrompt[];
};

export const COLLEGES: College[] = [
  {
    id: "boston-university",
    name: "Boston University",
    prompts: [
      {
        id: "bu-1",
        label: "Social or community issue",
        text: "Reflect on a social or community issue that deeply resonates with you. Why is it important to you, and how have you been involved in addressing or raising awareness about it?",
        wordLimit: 300,
      },
    ],
  },
  {
    id: "brown",
    name: "Brown University",
    prompts: [
      {
        id: "brown-1",
        label: "Academic interests at Brown / Open Curriculum",
        text: "Brown's Open Curriculum allows students to explore broadly while also diving deeply into their academic pursuits. Tell us about any academic interests that excite you, and how you might pursue them at Brown.",
        wordLimit: 250,
      },
      {
        id: "brown-2",
        label: "Growing up — inspiration or challenge",
        text: "Students entering Brown often find that making their home on College Hill naturally invites reflection on where they came from. Share how an aspect of your growing up has inspired or challenged you, and what unique contributions this might allow you to make to the Brown community.",
        wordLimit: 250,
      },
      {
        id: "brown-3",
        label: "Something that brings you joy",
        text: "Brown students care deeply about their work and the world around them. Students find contentment, satisfaction, and meaning in daily interactions and major discoveries. Whether big or small, mundane or spectacular, tell us about something that brings you joy.",
        wordLimit: 250,
      },
    ],
  },
  {
    id: "columbia",
    name: "Columbia University",
    prompts: [
      {
        id: "col-1",
        label: "List — Texts, resources, and outlets",
        text: "List a selection of texts, resources and outlets that have contributed to your intellectual development outside of academic courses, including but not limited to books, journals, websites, podcasts, essays, plays, presentations, videos, museums and other content that you enjoy.",
        wordLimit: 100,
      },
      {
        id: "col-2",
        label: "Lived experience and contribution to Columbia",
        text: "Tell us about an aspect of your life so far or your lived experience that is important to you, and describe how it has shaped the way you would learn from and contribute to Columbia's multidimensional and collaborative environment.",
        wordLimit: 150,
      },
      {
        id: "col-3",
        label: "Disagreement and dialogue",
        text: "At Columbia, students representing a wide range of perspectives are invited to live and learn together. Please describe a time when you did not agree with someone and discuss how you engaged with them and what you took away from the interaction.",
        wordLimit: 150,
      },
      {
        id: "col-4",
        label: "Navigating adversity",
        text: "In college/university, students are often challenged in ways that they could not anticipate. Please describe a situation in which you have navigated through adversity and discuss how you changed as a result.",
        wordLimit: 150,
      },
      {
        id: "col-5",
        label: "Why Columbia",
        text: "Why are you interested in attending Columbia University? We encourage you to consider the aspect(s) that you find unique and compelling about Columbia.",
        wordLimit: 150,
      },
      {
        id: "col-6",
        label: "Preferred area of study",
        text: "What attracts you to your preferred areas of study at Columbia College or Columbia Engineering?",
        wordLimit: 150,
      },
    ],
  },
  {
    id: "duke",
    name: "Duke University",
    prompts: [
      {
        id: "duke-1",
        label: "Why Duke (required)",
        text: "What is your impression of Duke as a university and community, and why do you believe it is a good match for your goals, values, and interests? If there is something specific that attracts you to our academic offerings in Trinity College of Arts and Sciences or the Pratt School of Engineering, or to our co-curricular opportunities, feel free to include that too.",
        wordLimit: 250,
      },
      {
        id: "duke-2",
        label: "Optional — Navigating disagreement",
        text: "Describe a time when you encountered a difference of perspectives or opinions with someone you care about. How did you navigate this situation?",
        wordLimit: 250,
      },
      {
        id: "duke-3",
        label: "Optional — AI and your values",
        text: "Tell us about a situation when you would or would not choose to use AI (when possible and permitted) and why.",
        wordLimit: 250,
      },
    ],
  },
  {
    id: "emory",
    name: "Emory University",
    prompts: [
      {
        id: "emory-1",
        label: "Academic interests at Emory",
        text: "What academic areas are you interested in exploring at Emory University and why?",
        wordLimit: 200,
      },
      {
        id: "emory-2",
        label: "Choice essay — Cultural awareness",
        text: "Reflect on a personal experience where you intentionally expanded your cultural awareness.",
        wordLimit: 150,
      },
    ],
  },
  {
    id: "harvard",
    name: "Harvard University",
    prompts: [
      {
        id: "harvard-1",
        label: "Your contribution to Harvard",
        text: "Harvard has long recognized the importance of enrolling a student body with a diversity of perspectives and experiences. How will the life experiences that shaped who you are today enable you to contribute to Harvard?",
        wordLimit: 150,
      },
      {
        id: "harvard-2",
        label: "Disagreement",
        text: "Describe a time when you strongly disagreed with someone about an idea or issue. How did you communicate or engage with this person? What did you learn from this experience?",
        wordLimit: 150,
      },
      {
        id: "harvard-3",
        label: "Extracurricular or life experiences",
        text: "Briefly describe any of your extracurricular activities, employment experience, travel, or family responsibilities that have shaped who you are.",
        wordLimit: 150,
      },
      {
        id: "harvard-4",
        label: "Future goals",
        text: "How do you hope to use your Harvard education in the future?",
        wordLimit: 150,
      },
      {
        id: "harvard-5",
        label: "Note to your future roommates",
        text: "Top three things your roommates might like to know about you.",
        wordLimit: 150,
      },
    ],
  },
  {
    id: "northwestern",
    name: "Northwestern University",
    prompts: [
      {
        id: "nw-1",
        label: "Your background and Northwestern community (required)",
        text: "We want to be sure we're considering your application in the context of your personal experiences: What aspects of your background (your identity, your school setting, your community, your household, etc.) have most shaped how you see yourself engaging in Northwestern's community, be it academically, extracurricularly, culturally, politically, socially, or otherwise?",
        wordLimit: 300,
      },
      {
        id: "nw-2",
        label: "Optional — Painting The Rock",
        text: "Painting 'The Rock' is a tradition at Northwestern that invites all forms of expression. What would you paint on The Rock, and why?",
        wordLimit: 200,
      },
      {
        id: "nw-3",
        label: "Optional — Dream class, project, or creative effort",
        text: "Northwestern fosters a distinctively interdisciplinary culture. We believe discovery and innovation thrive at the intersection of diverse ideas, perspectives, and academic interests. Within this setting, if you could dream up an undergraduate class, research project, or creative effort (a start-up, a design prototype, a performance, etc.), what would it be? Who might be some ideal classmates or collaborators?",
        wordLimit: 200,
      },
      {
        id: "nw-4",
        label: "Optional — Campus communities and groups",
        text: "Tell us about one or more communities, networks, or student groups you see yourself connecting with on campus.",
        wordLimit: 200,
      },
      {
        id: "nw-5",
        label: "Optional — Northwestern's location",
        text: "What aspects of Northwestern's location on the shores of Lake Michigan, and in proximity to Evanston and Chicago, are most compelling to you, and why?",
        wordLimit: 200,
      },
    ],
  },
  {
    id: "nyu",
    name: "New York University",
    prompts: [
      {
        id: "nyu-1",
        label: "Bridge builders — connecting people and ideas",
        text: "We are looking for students who want to be bridge builders — students who can connect people, groups, and ideas to span divides, foster understanding, and promote collaboration within a dynamic, interconnected, and vibrant global academic community. We are eager for you to tell us how your experiences have helped you understand what qualities and efforts are needed to bridge divides so that people can better learn and work together.",
        wordLimit: 250,
      },
    ],
  },
  {
    id: "penn",
    name: "University of Pennsylvania",
    prompts: [
      {
        id: "penn-1",
        label: "Thank-you note (required, all schools)",
        text: "Write a short thank-you note to someone you have not yet thanked and would like to acknowledge.",
        wordLimit: 200,
      },
      {
        id: "penn-2",
        label: "Community at Penn (required, all schools)",
        text: "How will you explore community at Penn? Consider how Penn will help shape your perspective, and how your experiences and perspective will help shape Penn.",
        wordLimit: 200,
      },
      {
        id: "penn-3",
        label: "School-specific — College of Arts and Sciences",
        text: "Describe something you are curious about — something you'd like to learn more about or find a new approach to — and how you might pursue that curiosity in the College.",
        wordLimit: 200,
      },
      {
        id: "penn-4",
        label: "School-specific — Wharton School",
        text: "Explain a current issue of importance to you and how you hope a Wharton education would help you explore it.",
        wordLimit: 200,
      },
      {
        id: "penn-5",
        label: "School-specific — School of Engineering",
        text: "Describe how you plan to pursue your engineering interests at Penn, particularly within the intended major you selected.",
        wordLimit: 200,
      },
      {
        id: "penn-6",
        label: "School-specific — School of Nursing",
        text: "Why are you applying to Nursing, where do you see yourself professionally in the future, and how will you contribute to our mission of promoting equity in healthcare?",
        wordLimit: 200,
      },
    ],
  },
  {
    id: "princeton",
    name: "Princeton University",
    prompts: [
      {
        id: "princeton-voice",
        label: "Your Voice — lived experience and community",
        text: "Princeton values community and encourages students, faculty, staff and leadership to engage in respectful conversations that can expand their perspectives and challenge their ideas and beliefs. As a prospective member of this community, reflect on how your lived experiences will impact the conversations you will have in the classroom, the dining hall or other campus spaces. What lessons have you learned in life thus far? What will your classmates learn from you? In short, how has your lived experience shaped you?",
        wordLimit: 500,
      },
      {
        id: "princeton-service",
        label: "Service and civic engagement",
        text: "Princeton has a longstanding commitment to understanding our responsibility to society through service and civic engagement. How does your own story intersect with these ideals?",
        wordLimit: 250,
      },
      {
        id: "princeton-ab",
        label: "Academic interests (A.B. / undecided)",
        text: "As a research institution that also prides itself on its liberal arts curriculum, Princeton allows students to explore areas across the humanities and the arts, the natural sciences, and the social sciences. What academic areas most pique your curiosity, and how do the programs offered at Princeton suit your particular interests?",
        wordLimit: 250,
      },
      {
        id: "princeton-bse",
        label: "Academic interests (B.S.E. — Engineering)",
        text: "Please describe why you are interested in studying engineering at Princeton. Include any of your experiences in or exposure to engineering, and how you think the programs offered at the University suit your particular interests.",
        wordLimit: 250,
      },
    ],
  },
  {
    id: "stanford",
    name: "Stanford University",
    prompts: [
      {
        id: "stanford-1",
        label: "Excited about learning",
        text: "The Stanford community is deeply curious and driven to learn in and out of the classroom. Reflect on an idea or experience that makes you genuinely excited about learning.",
        wordLimit: 250,
      },
      {
        id: "stanford-2",
        label: "Note to your future roommate",
        text: "Virtually all of Stanford's undergraduates live on campus. Write a note to your future roommate that reveals something about you or that will help your roommate — and us — get to know you better.",
        wordLimit: 250,
      },
      {
        id: "stanford-3",
        label: "Distinctive contribution to Stanford",
        text: "Please describe what aspects of your life experiences, interests, and character would help you make a distinctive contribution as an undergraduate to Stanford University.",
        wordLimit: 250,
      },
    ],
  },
  {
    id: "tulane",
    name: "Tulane University",
    prompts: [
      {
        id: "tulane-1",
        label: "Why Tulane / contribution to the community",
        text: "Describe why you are interested in joining the Tulane community. Consider your experiences, talents, and values to illustrate what you would contribute to the Tulane community if admitted.",
        wordLimit: 250,
      },
    ],
  },
  {
    id: "usc",
    name: "University of Southern California",
    prompts: [
      {
        id: "usc-1",
        label: "Academic interests at USC",
        text: "Describe how you plan to pursue your academic interests and why you want to explore them at USC specifically. Please feel free to address your first- and second-choice major selections.",
        wordLimit: 250,
      },
    ],
  },
  {
    id: "vanderbilt",
    name: "Vanderbilt University",
    prompts: [
      {
        id: "vandy-1",
        label: "Dare to grow — identity, culture, or background",
        text: 'Vanderbilt University\'s motto, Crescere aude, is Latin for "dare to grow." In your response, reflect on how one or more aspects of your identity, culture, or background has played a role in your personal growth, and how it will contribute to our campus community as you dare to grow at Vanderbilt.',
        wordLimit: 250,
      },
    ],
  },
  {
    id: "wake-forest",
    name: "Wake Forest University",
    prompts: [
      {
        id: "wfu-1",
        label: "Why Wake Forest (required)",
        text: "Why have you decided to apply to Wake Forest? Share with us anything that has made you interested in our institution.",
        wordLimit: 150,
      },
      {
        id: "wfu-2",
        label: "Optional — Intellectual curiosity",
        text: "Tell us what piques your intellectual curiosity or has helped you understand the world's complexity. This can include a work you've read, a project you've completed for a class, and even co-curricular activities in which you have been involved.",
        wordLimit: 150,
      },
      {
        id: "wfu-3",
        label: "Optional — Maya Angelou quote",
        text: "Dr. Maya Angelou, renowned author, poet, civil-rights activist, and former Wake Forest University Reynolds Professor of American Studies, inspired others to celebrate their identities and to honor each person's dignity. Choose one of Dr. Angelou's powerful quotes. How does this quote relate to your lived experience or reflect how you plan to contribute to the Wake Forest community?",
        wordLimit: 300,
      },
    ],
  },
  {
    id: "yale",
    name: "Yale University",
    prompts: [
      {
        id: "yale-main-1",
        label: "Yale essay — Opposing view (choose 1 of 3)",
        text: "Reflect on a time you discussed an issue important to you with someone holding an opposing view. Why did you find the experience meaningful?",
        wordLimit: 400,
      },
      {
        id: "yale-main-2",
        label: "Yale essay — Community membership (choose 1 of 3)",
        text: "Reflect on your membership in a community to which you feel connected. Why is this community meaningful to you? You may define community however you like.",
        wordLimit: 400,
      },
      {
        id: "yale-main-3",
        label: "Yale essay — Personal experience (choose 1 of 3)",
        text: "Reflect on an element of your personal experience that you feel will enrich your college. How has it shaped you?",
        wordLimit: 400,
      },
      {
        id: "yale-academic",
        label: "Academic topic or idea",
        text: "Tell us about a topic or idea that excites you and is related to one or more academic areas you selected above. Why are you drawn to it?",
        wordLimit: 200,
      },
    ],
  },
];
