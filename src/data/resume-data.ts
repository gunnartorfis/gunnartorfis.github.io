export const contact = {
  name: "Gunnar Torfi Steinarsson",
  locationLink: "https://www.google.com/maps/place/Kópavogur",
  email: "gunnartorfis@gmail.com",
  tel: "+354 865 3230",
  linkedIn: "https://www.linkedin.com/in/gunnartorfis/",
  github: "https://github.com/gunnartorfis",
  x: "https://x.com/gunnarthedev",
};

export const cv = {
  about: "Technology leadership, digital commerce and AI in operations",
  summary:
    "I co-founded Noona and worked there as CTO for 6 years. Over 2,000 businesses now use Noona’s systems. Today I build AI agents at Icelandair and run Milliverk, where I help clients decide when a simple integration will do the job and when AI is worth the cost.",
  work: [
    {
      company: "Icelandair",
      link: "https://www.icelandair.com",
      title: "Tech Lead",
      period: "September 2026 to present",
      highlights: [
        "Independently evaluated commercial and in-house options, then designed and built a working prototype of a shared platform using Claude Managed Agents.",
        "Required human approval for changes and logged every agent action. Tested recovery after a crash and verified that the system reported each result only once.",
        "Proposed a way for teams to share integrations while tracking costs separately.",
        "Build apps and workflows with 50skills Journeys, Power Automate, Power Apps and Windmill.",
        "Review system architecture and AI security with colleagues, focusing on data access and privacy.",
      ],
    },
    {
      company: "Noona Labs",
      link: "https://noona.app/hq",
      title: "Co-founder",
      roles: [
        { title: "Tech Lead", period: "February 2024 to August 2026" },
        { title: "CTO", period: "September 2018 to February 2024" },
      ],
      highlights: [
        "Led development of Noona’s point-of-sale system and worked with the CEO on product decisions.",
        "Built the web and mobile marketplace that now has over 150,000 users. Designed booking systems for restaurants and service businesses.",
        "Worked with partners on contracts and system integrations. After Noona acquired SalesCloud, that work extended to e-commerce, self-service kiosks and kitchen displays.",
        "Built an AI assistant that used internal data to answer support questions from staff and customers.",
        "Used Amplitude, PostHog and Segment to understand how customers used Noona.",
      ],
    },
    {
      company: "Milliverk",
      link: "https://milliverk.is/",
      title: "AI and operations consulting",
      period: "Independent consultancy",
      highlights: [
        "At OCHE, our AI assistant reviewed 112 event records and identified about 50 that required post-event billing. It also flags incorrect dates and missing amounts before staff issue invoices.",
        "Our assistant forecasts payroll costs for OCHE’s managers using the proposed shift schedule.",
        "For Verkeining, our assistant reads tender documents, finds suitable subcontractors and drafts requests for quotes. Staff review each request and decide whether to send it.",
      ],
    },
    {
      company: "Memento Payments",
      link: "https://mementopayments.com",
      title: "iOS developer",
      period: "2015–2018",
      highlights: [
        "Helped build Kass, a mobile payments app developed with Íslandsbanki.",
      ],
    },
  ],
  earlierWork: [
    {
      company: "Tipster",
      title: "Co-founder and iOS developer",
      period: "2014–2019",
      link: "https://tipster.is",
    },
    {
      company: "Stefna hugbúnaðarhús",
      title: "Web development and customer support",
      period: "2014–2015",
      link: "https://stefna.is",
    },
  ],
  projectsAndData: [
    {
      title: "Financial systems",
      description:
        "Learned how finance teams use Microsoft Dynamics 365 Business Central through regular informal discussions with a CFO implementing it.",
    },
    {
      title: "Data analysis",
      description:
        "Trained a machine learning model in Python to classify my own bank transactions. I have also used Power BI and attended dbt’s Coalesce conference in London in 2023.",
    },
    {
      title: "Digital marketing",
      description:
        "Automated the creation and publishing of social media posts for Gisk ahead of the 2026 World Cup.",
    },
  ],
  education: {
    school: "Reykjavík University",
    degree: "BSc in Software Engineering",
    coursework: "Coursework in machine learning",
    period: "2015–2018",
    languages: "Icelandic and English",
  },
  projects: [
    {
      title: "Sonner Native",
      techStack: ["React Native", "RN Reanimated", "RN Gesture Handler"],
      description:
        "I ported Emil Kowalski’s Sonner library to React Native so mobile apps can display short, animated notifications.",
      link: { href: "https://github.com/gunnartorfis/sonner-native" },
    },
  ],
  testimonials: [
    {
      quote:
        "Gunnar is an excellent React Native developer. Internally we take his feedback on the product to heart - it has led to meaningful improvements in the product. Point being, his thoughts on app development are well worth following.",
      author: "Expo Team",
      source: "Expo Blog",
      link: "https://expo.dev/blog",
    },
  ],
  publications: [
    {
      title:
        "Going Universal: From a brownfield React Native and Next.js stack to one Expo app",
      publisher: "Expo Blog",
      description:
        "How we combined Noona’s React Native and Next.js applications in a single Expo app.",
      link: "https://expo.dev/blog/from-a-brownfield-react-native-and-next-js-stack-to-one-expo-app",
    },
  ],
};

export type Resume = typeof cv;
