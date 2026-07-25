// Central content store. Keeping copy here (instead of hardcoded inside
// components) is what lets the section components stay generic/reusable —
// swap this file and the whole page's content changes.

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Stats", href: "#stats" },
  { label: "Clients", href: "#clients" },
  { label: "Accredian Edge", href: "#edge" },
  { label: "CAT", href: "#cat" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "FAQs", href: "#faqs" },
  { label: "Testimonials", href: "#testimonials" },
];

export const stats = [
  { value: "10K+", label: "Professionals Trained For Exceptional Career Success" },
  { value: "200+", label: "Sessions Delivered With Unmatched Learning Excellence" },
  { value: "5K+", label: "Active Learners Engaged In Dynamic Courses" },
];

export const partners = ["Reliance Industries", "HCL", "IBM", "CRIF", "ADP", "Bayer"];

export const edgeAspects = [
  { title: "Tailored Solutions", desc: "Programs customized to your organization's goals and challenges." },
  { title: "Innovative Framework", desc: "Proprietary methods for impactful, application-driven results." },
  { title: "Diverse Offerings", desc: "Courses across industries, skill levels, and emerging fields." },
  { title: "Flexible Delivery", desc: "Online and offline options tailored to your needs." },
];

export const trustPoints = [
  { title: "Expert Guidance", desc: "Learn from industry leaders with real-world success." },
  { title: "Advanced Technology", desc: "State-of-the-art LMS for seamless learning experiences." },
  { title: "Proven Impact", desc: "Trusted by leading organizations for measurable ROI." },
];

export const domains = [
  { name: "Product & Innovation Hub", icon: "fa-regular fa-lightbulb" },
  { name: "Gen-AI Mastery", icon: "fa-solid fa-brain" },
  { name: "Leadership Elevation", icon: "fa-solid fa-people-group" },
  { name: "Tech & Data Insights", icon: "fa-solid fa-chart-line" },
  { name: "Operations Excellence", icon: "fa-solid fa-gears" },
  { name: "Digital Enterprise", icon: "fa-solid fa-globe" },
  { name: "Fintech Innovation Lab", icon: "fa-solid fa-laptop" },
];

export const courseSegments = [
  { title: "Program Specific", desc: "Certificate, Executive, Post Graduate Certificate", image: "https://images.unsplash.com/photo-1603201667141-5a2d4c673378?q=80&w=2096&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { title: "Industry Specific", desc: "IT, Healthcare, Retail, Finance, Education, Manufacturing", image: "https://plus.unsplash.com/premium_photo-1710118990459-07ad42731385?q=80&w=2134&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { title: "Topic Specific", desc: "Machine Learning, Design, Analytics, Cybersecurity, Cloud", image: "https://plus.unsplash.com/premium_photo-1682141007707-1f09c5a1d814?q=80&w=3132&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { title: "Level Specific", desc: "Senior Leadership, Mid-Career Professionals, Freshers", image: "https://images.unsplash.com/photo-1605868587355-5acbe10a8fab?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGxldmVsJTIwcHJvZ3JhbW1pbmclMjB0ZWFtfGVufDB8fDB8fHww" },
];

export const whoShouldJoin = [
  { title: "Tech Professionals", desc: "Enhance expertise, embrace tech, drive innovation.", included: true },
  { title: "Non-Tech Professionals", desc: "Adapt digitally, collaborate in tech environments.", included: false },
  { title: "Emerging Professionals", desc: "Develop powerful skills for rapid career growth.", included: true },
  { title: "Senior Professionals", desc: "Strengthen leadership, enhance strategic decisions.", included: true },
];

export const catFramework = [
  { step: "Concept", desc: "Foundational knowledge for deep subject understanding.", icon: "fa-solid fa-scroll" },
  { step: "Application", desc: "Practical implementation through real-world scenarios.", icon: "fa-solid fa-computer" },
  { step: "Tools", desc: "Resources and techniques for effective skill mastery.", icon: "fa-solid fa-gears" },
];

export const deliverySteps = [
  { title: "Skill Gap Analysis", desc: "Assess team skill gaps and developmental needs.", icon: "fa-solid fa-chart-pie" },
  { title: "Customized Training Plan", desc: "Create a tailored roadmap addressing organizational goals.", icon: "fa-solid fa-network-wired" },
  { title: "Flexible Program Delivery", desc: "Deliver adaptable programs aligned with industry and organizational needs.", icon: "fa-solid fa-laptop-file" },
];

export const faqCategories = {
  "About the Course": [
    {
      q: "What types of corporate training programs does Accredian offer?",
      a: "Accredian designs certificate, executive, and post-graduate style programs spanning Gen-AI, product management, leadership, data, operations, and fintech, built around your organization's goals rather than generic curricula.",
    },
    {
      q: "What domain specializations are available?",
      a: "Seven domain tracks are available: Product & Innovation Hub, Gen-AI Mastery, Leadership Elevation, Tech & Data Insights, Operations Excellence, Digital Enterprise, and Fintech Innovation Lab.",
    },
  ],
  "About the Delivery": [
    {
      q: "Is training delivered online or in person?",
      a: "Both — programs are offered online, offline, or in a blended format depending on what fits your team's schedule and location.",
    },
    {
      q: "How long does a typical program run?",
      a: "Session length and program duration are customized after a skill-gap analysis, so timelines vary by cohort and objective.",
    },
  ],
  Miscellaneous: [
    {
      q: "Who can enroll in Accredian Enterprise programs?",
      a: "Programs are built for tech and non-tech professionals alike, from emerging talent to senior leaders.",
    },
    {
      q: "How do we get started?",
      a: "Use the enquiry form and an advisor will follow up to scope a tailored training plan for your team.",
    },
  ],
};

export const testimonials = [
  {
    company: "ADP",
    quote:
      "Accredian's team turned our vision into a smooth, well-run rollout, with dedication and expertise at every step.",
  },
  {
    company: "Bayer",
    quote:
      "Accredian consistently goes the extra mile, delivering reliable support and high-quality service throughout.",
  },
];
