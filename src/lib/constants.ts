import { NavItem, NavServiceItem, NavResourceItem, ServiceItem, ProcessStep, Testimonial, ResourceArticle, FAQItem, HeroConfig, Announcement } from "@/types";

export const HUBSPOT_CONSULTATION_URL =
  "https://meetings-na2.hubspot.com/bluestars/initial-consultation";

// The 75-minute Strategy Consultation booking page (HubSpot "discovery-session") is shared
// privately with families after their Initial Consultation, so it is intentionally not linked
// anywhere on the public site or by the chatbot. Old blog posts that still contain it are
// rewritten to the Initial Consultation link by `rewriteLegacyBookingLinks` in src/lib/links.ts.

export const DEFAULT_HERO_CONFIG: HeroConfig = {
  kicker: "Boutique college counseling since 2010",
  headingLine1: "A small team.",
  headingLine2: "Your student\u2019s",
  headingLine3: "whole story.",
  description:
    "Blue Stars is a boutique practice led by Dr. Amy Morgenstern, Ph.D., MFA. Every family works with one dedicated counselor, often from 8th grade through the final decision, with a plan that is personalized, data driven, and results oriented.",
  primaryBtnText: "Book a Consultation",
  primaryBtnHref: HUBSPOT_CONSULTATION_URL,
  secondaryBtnText: "Meet Our Team",
  secondaryBtnHref: "/#team",
  image: "/images/teams/hero-team-blended.webp",
  feature1: "Personalized\nGuidance",
  feature2: "Clear Application\nStrategy",
  feature3: "Support at\nEvery Step",
  card1: "Personalized\nGuidance",
  card2: "Holistic\nApproach",
  card3: "Student-Centric\nSupport",
};

export const SITE_CONFIG = {
  name: "Blue Stars Admissions Consulting",
  shortName: "Blue Stars",
  tagline: "ADMISSIONS CONSULTING",
  description:
    "Personalized admissions consulting to help you find the right colleges, build a strong application and achieve your academic goals with confidence.",
  url: "https://bluestars.us",
  consultationUrl: HUBSPOT_CONSULTATION_URL,
  initialConsultationUrl: HUBSPOT_CONSULTATION_URL,
  contact: {
    email: "info@bluestars.us",
    phone: "415-426-9444",
    address: "San Francisco, CA",
  },
  socials: {
    facebook: "https://www.facebook.com/bluestarsadmissionsconsulting/",
    instagram: "https://www.instagram.com/bluestarsadmissions/",
    pinterest: "https://www.pinterest.com/bluestarsadmissions/",
    linkedin: "https://www.linkedin.com/company/blue-stars-consulting/",
    youtube: "https://www.youtube.com/channel/UChxR3UpVaFnySlXL2zhQWFw",
  },
};

export const NAV_LINKS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Our Services", href: "/services", hasDropdown: true },
  { label: "Successes", href: "/successes" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// One services structure everywhere: the three main services, then what is included where needed.
export const CONTACT_INTERESTS = [
  "College Planning",
  "College Admissions",
  "Art Admissions",
  "Research and internships",
  "Application strategy and positioning",
  "Essay and personal statement guidance",
  "Something else",
];

export const NAV_RESOURCES: NavResourceItem[] = [
  {
    id: "free-workbook",
    title: "Free College Planning Workbook",
    shortDescription: "Official 4-year planning roadmap and reflection prompts for students & parents.",
    href: "/free-workbook",
    badge: "Free PDF",
    accent: "blue",
    iconName: "book",
  },
  {
    id: "guides",
    title: "Application Guides & Toolkits",
    shortDescription: "Comprehensive roadmaps, UC PIQ guides, Common App timelines, and checklists.",
    href: "/resources/guides",
    badge: "Free Downloads",
    accent: "blue",
    iconName: "book",
  },
  {
    id: "webinars",
    title: "Live Webinars & Workshops",
    shortDescription: "Interactive masterclasses, live Q&As, and seasonal strategy workshops with experts.",
    href: "/resources/webinars",
    badge: "Interactive",
    accent: "green",
    iconName: "radio",
  },
  {
    id: "videos",
    title: "Video Library & Masterclasses",
    shortDescription: "Curated admissions videos, campus tours, and student interview highlights.",
    href: "/resources/videos",
    badge: "On-Demand",
    accent: "blue",
    iconName: "video",
  },
  {
    id: "faq",
    title: "Admissions FAQ & Knowledge Base",
    shortDescription: "Detailed answers to 50+ common questions on applications, testing, and timelines.",
    href: "/resources/faq",
    badge: "Knowledge Base",
    accent: "green",
    iconName: "help",
  },
  {
    id: "blogs",
    title: "Admissions Blog & Articles",
    shortDescription: "In-depth insights, essay breakdowns, and educational strategies from counselors.",
    href: "/blog",
    badge: "Articles",
    accent: "blue",
    iconName: "newspaper",
  },
  {
    id: "stories",
    title: "Student Success Stories",
    shortDescription: "Explore 50+ real admissions journeys and client transformations from 16+ years.",
    href: "/testimonials",
    badge: "50+ Stories",
    accent: "green",
    iconName: "award",
  },
];

export const NAV_SERVICES: NavServiceItem[] = [
  {
    id: "college-admissions-consulting",
    title: "College Admissions Consulting",
    shortDescription: "Personalized advising and mentoring to craft standout, authentic college applications.",
    href: "/services/college-admissions-consulting",
    badge: "Most Popular",
    accent: "blue",
    iconName: "compass",
  },
  {
    id: "research-internships",
    title: "Research & Internships",
    shortDescription: "Independent scientific & humanities research, lab placements, and summer program applications.",
    href: "/services/research-internships",
    badge: "Academic Spike",
    accent: "blue",
    iconName: "research",
  },
  {
    id: "college-planning",
    title: "College & University Planning",
    shortDescription: "Strategic multi-year high school roadmap and personalized college list development.",
    href: "/services/college-planning",
    badge: "Foundational",
    accent: "green",
    iconName: "building",
  },
  {
    id: "application-strategy",
    title: "Application Strategy",
    shortDescription: "Competitive positioning, balanced college lists, timeline planning, and application polish.",
    href: "/services/application-strategy",
    badge: "Strategic",
    accent: "blue",
    iconName: "doc",
  },
  {
    id: "essay-guidance",
    title: "Essay & Personal Statement Guidance",
    shortDescription: "Authentic storytelling, topic ideation, structural coaching, and meticulous line editing.",
    href: "/services/essay-guidance",
    badge: "Core Skill",
    accent: "blue",
    iconName: "pencil",
  },
  {
    id: "art-admissions-consulting",
    title: "Art Admissions Consulting",
    shortDescription: "Portfolio curation and artist statements for top art, design, and architecture programs.",
    href: "/services/art-admissions-consulting",
    badge: "Specialized",
    accent: "green",
    iconName: "palette",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "college-admissions-consulting",
    title: "College Admissions Consulting",
    description: "Individually tailored advising, coaching, and mentoring to ignite curiosity and build authentic applications.",
    iconName: "compass",
    accent: "blue",
    linkHref: "/services/college-admissions-consulting",
  },
  {
    id: "research-internships",
    title: "Research & Internships",
    description: "Mentorship for lab placements, Ivy League faculty outreach, original research papers, and prestigious summer programs.",
    iconName: "research",
    accent: "blue",
    linkHref: "/services/research-internships",
  },
  {
    id: "college-planning",
    title: "College & University Planning",
    description: "Find the right colleges that match your goals, interests and profile.",
    iconName: "building",
    accent: "green",
    linkHref: "/services/college-planning",
  },
  {
    id: "application-strategy",
    title: "Application Strategy",
    description: "Build a strong application with the right strategy and timeline.",
    iconName: "doc",
    accent: "blue",
    linkHref: "/services/application-strategy",
  },
  {
    id: "essay-guidance",
    title: "Essay & Personal Statement Guidance",
    description: "Tell your story effectively with expert feedback and support.",
    iconName: "pencil",
    accent: "blue",
    linkHref: "/services/essay-guidance",
  },
  {
    id: "art-admissions-consulting",
    title: "Art Admissions Consulting",
    description: "Build a stunning art portfolio and create a captivating artist statement for top art & design programs.",
    iconName: "palette",
    accent: "green",
    linkHref: "/services/art-admissions-consulting",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: "01",
    title: "Discover",
    description: "Understand your goals, interests and strengths.",
    iconName: "search",
  },
  {
    stepNumber: "02",
    title: "Plan",
    description: "Create a personalized college list and strategy.",
    iconName: "doc",
  },
  {
    stepNumber: "03",
    title: "Prepare",
    description: "Work on applications, essays and requirements.",
    iconName: "gear",
  },
  {
    stepNumber: "04",
    title: "Apply",
    description: "Submit strong applications with confidence.",
    iconName: "send",
    isFinal: true,
  },
];

export const WHY_CHOOSE_BENEFITS = [
  "One-on-one guidance from experienced consultants",
  "Personalized strategies for your goals",
  "Support for all aspects of the application process",
  "A caring and encouraging approach",
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "sandy-saratoga",
    name: "Sandy",
    title: "Trusted Guidance for All Three of Our Children",
    quote:
      "We have trusted Blue Stars with all three of our children. Our first was admitted to NYU Stern, our second to UC Berkeley, and our third was admitted to both Stanford and Harvard. Each child is completely different, and Blue Stars found the story true to each of them. We are deeply grateful for their guidance throughout each journey.",
    image: "/images/person/person1.png",
    authorRole: "Blue Stars Parent · Saratoga, CA",
    location: "Saratoga, CA",
    admittedTo: "NYU Stern, UC Berkeley, Stanford & Harvard",
    rating: 5,
    accent: "blue",
    fullStory: [
      "We have trusted Blue Stars with all three of our children. Our first was admitted to NYU Stern, our second to UC Berkeley, and our third was admitted to both Stanford and Harvard.",
      "Each child is completely different, and Blue Stars found the story true to each of them. We are deeply grateful for their guidance throughout each journey.",
    ],
    tags: ["All 3 Children", "Stanford & Harvard", "UC Berkeley", "NYU Stern"],
  },
  {
    id: "sharon-washu-ed",
    name: "Sharon",
    title: "Calm, Structure, and a First-Choice Early Decision Acceptance",
    quote:
      "Helen has been an absolute gift to our family over the past four years. From the beginning, she respected my daughter’s clarity of purpose and academic direction, supporting her goals rather than trying to reshape her into someone else for the sake of admissions optics.",
    image: "/images/person/person2.png",
    authorRole: "Blue Stars Parent",
    location: "United States",
    admittedTo: "Washington University in St. Louis (ED)",
    rating: 5,
    accent: "blue",
    fullStory: [
      "Helen has been an absolute gift to our family over the past four years. From the beginning, she respected my daughter’s clarity of purpose and academic direction, supporting her goals rather than trying to reshape her into someone else for the sake of admissions optics. Instead, Helen elevated those goals by offering thoughtful ideas, strategic guidance, and encouragement that helped my daughter grow into her strongest, most authentic self.",
      "Helen has also been an invaluable sounding board for me as a parent. Whenever I had questions about college strategy or timing, she was consistently responsive, thoughtful, and reassuring. Her turnaround time is remarkable, and it is clear that she takes genuine pride in both her work and the success of the students she supports.",
      "During application season, Helen brought calm and structure to what can easily feel overwhelming. She helped my daughter map out a clear, manageable essay timeline and provided feedback that was timely, precise, and empowering. The process felt organized, focused, and never stressful.",
      "The result speaks for itself. My daughter was admitted to her first choice school through Early Decision. We are deeply grateful to Helen and the entire Blue Stars team for their dedication, care, and unwavering belief in our daughter.",
    ],
    tags: ["Early Decision", "Washington University", "Essay Timeline"],
  },
  {
    id: "jeanie-risd-arts",
    name: "Jeanie",
    title: "With Blue Stars’ Guidance, I Was Admitted into My Dream School, RISD!",
    quote:
      "When I first started working with Blue Stars, I wasn’t completely sure I wanted to pursue art. She encouraged me to immerse myself in the art world by visiting art museums and listening to podcasts. With Blue Stars’ guidance during the college admissions process, I was admitted into my dream school, RISD!",
    image: "/images/person/person3.png",
    authorRole: "Blue Stars Student · Palo Alto, CA",
    location: "Palo Alto, CA",
    admittedTo: "Rhode Island School of Design (RISD)",
    rating: 5,
    accent: "green",
    fullStory: [
      "When I first started working with Blue Stars, I wasn’t completely sure I wanted to pursue art. She encouraged me to immerse myself in the art world by visiting art museums and listening to art related podcasts. These engaging activities inspired me and I became more passionate about studying art in the future. Through our weekly zoom meetings, Blue Stars gave me advice on setting goals for school and walked me through summer program applications.",
      "With Blue Stars’ guidance during the college admissions process, I was admitted into my dream school, RISD! I was very nervous because the applications felt overwhelming at first, but it became easier to complete everything once it was broken down into specific tasks. Blue Stars gave me lots of excellent feedback on my essays, and I became more confident in what I wanted to convey in my writing.",
      "Not only did Blue Stars help me academically, but she also enthusiastically instilled me with valuable life skills that I will take into the future.",
    ],
    tags: ["RISD", "Art Portfolio"],
  },
  {
    id: "adrian-brown-env",
    name: "Adrian",
    title: "Her Positive Encouragement Was a Great Influence on My Son and Eventually He Was Offered a Place at Brown",
    quote:
      "Our son was introduced to Blue Stars in 10th grade. Although at that time he studied well and loved reading, he was not very confident and did not know which major to choose for college. After consulting his assigned counselor and Dr. Amy, he decided to major in environmental engineering. She assisted us in applying for summer programs like Brown University Summer Camp and the COSMOS program. She also gave useful advice on college application essays and made sure our son was always staying on top of his college application schedule. We are deeply grateful to Blue Stars for their prompt and proper guidance and encouragement at each stage of the application process. The positive encouragement had a great influence on our son, and eventually, he was offered a place at Brown.",
    image: "/images/person/person2.png",
    authorRole: "Blue Stars Parent",
    location: "California",
    admittedTo: "Brown University",
    rating: 5,
    accent: "green",
    fullStory: [
      "Our son was introduced to Blue Stars in 10th grade. Although at that time he studied well and loved reading, he was not very confident and did not know which major to choose for college. After consulting his assigned counselor and Dr. Amy, he decided to major in environmental engineering. She assisted us in applying for summer programs like Brown University Summer Camp and the COSMOS program.",
      "She also gave useful advice on college application essays and made sure our son was always staying on top of his college application schedule. We are deeply grateful to Blue Stars for their prompt and proper guidance and encouragement at each stage of the application process. The positive encouragement had a great influence on our son, and eventually, he was offered a place at Brown.",
    ],
    tags: ["Brown University", "COSMOS Program", "10th Grade Start"],
  },
];

export const RESOURCE_ARTICLES: ResourceArticle[] = [
  {
    id: "college-admissions-results-2026-blue-stars",
    title: "Harvard, Stanford, CMU, NYU & More: Blue Stars 2026 Admissions Results",
    description: "Explore the standout early and regular decision results, top scholarship awards, and strategic insights.",
    image: "/images/resources/guides/Ivy_League_Top_20_Admissions_Playbook.png",
    readMoreHref: "/blog/college-admissions-results-2026-blue-stars",
    category: "Admissions Strategy",
  },
  {
    id: "cs-job-crisis-future-of-stem-careers-2026",
    title: "The CS Job Crisis: What Parents & Students Must Know About STEM Careers",
    description: "Strategic insights into AI-resistant majors, tech job market shifts, and high-impact undergraduate positioning.",
    image: "/images/services/research-internships/Original_Independent_Research_Capstone.png",
    readMoreHref: "/blog/cs-job-crisis-future-of-stem-careers-2026",
    category: "STEM & Research",
  },
  {
    id: "demystifying-the-uc-personal-insight-questions",
    title: "Demystifying the University of California Personal Insight Questions",
    description: "A comprehensive guide to answering all 8 UC PIQ prompts, avoiding cliché traps, and highlighting authentic impact.",
    image: "/images/services/essay-guidance/Deep_Dive_Narrative_Brainstorming.png",
    readMoreHref: "/blog/demystifying-the-uc-personal-insight-questions",
    category: "UC PIQs & Essays",
  },
];

export const FAQS: FAQItem[] = [
  {
    question: "How does the consultation process work?",
    answer: "You start by booking an Initial Consultation so we can learn about your student's profile and family goals. This is followed by a 75-minute in-depth Strategy Consultation where we diagnose strengths, evaluate transcripts, and present an actionable college roadmap.",
  },
  {
    question: "Do you help with international college applications?",
    answer: "Yes. We guide students applying to colleges in different countries, including requirements, timelines and documentation.",
  },
  {
    question: "Do you help students find research opportunities and internships?",
    answer: "Yes! Our Research Academy and internship mentorship connects students with university laboratory positions (including Ivy League labs), faculty cold-email frameworks, and prestigious summer research fellowships.",
  },
  {
    question: "When should I start the college planning process?",
    answer: "The earlier the better. Ideally start 12 to 18 months before applications are due, but we support students at every stage.",
  },
];

export const DEFAULT_ANNOUNCEMENTS: Announcement[] = [
  {
    id: "announcement-cohort-2026",
    title: "Class of 2026 & 2027 Admissions Cohort",
    message: "Now accepting high school students for comprehensive 1-on-1 college admissions mentoring. Limited advisory spots available.",
    badge: "LIMITED SPOTS",
    linkText: "Book Your Initial Consultation",
    linkUrl: "/contact",
    type: "banner",
    isActive: true,
    priority: 10,
    createdAt: "2026-11-08T00:00:00Z",
  },
  {
    id: "announcement-live-webinar",
    title: "Live Admissions Masterclass",
    message: "How to Build an Authentic Extracurricular Profile Spike That Stanford & Ivies Can't Ignore — with Dr. Amy Morgenstern.",
    badge: "FREE WEBINAR",
    linkText: "Reserve Free Seat",
    linkUrl: "/resources/webinars",
    type: "webinar",
    isActive: true,
    priority: 8,
    createdAt: "2026-11-07T00:00:00Z",
  },
  {
    id: "announcement-early-outcomes",
    title: "Proven College Acceptance Outcomes",
    message: "Explore our newly published student success case studies and accepted essays for Stanford, WashU, RISD & UC Berkeley.",
    badge: "NEW RESULTS",
    linkText: "Explore Student Stories",
    linkUrl: "/testimonials",
    type: "success",
    isActive: true,
    priority: 6,
    createdAt: "2026-11-06T00:00:00Z",
  },
];

