import { Icons } from "@/components/icons";
import {
HomeIcon,
NotebookIcon,
Headphones,
Wrench,
Monitor,
Network,
FolderTree,
ShieldCheck,
Lock,
KeyRound,
AlertTriangle,
ClipboardCheck,
} from "lucide-react";

export const DATA = {
  name: "Valerie Edo-Osagie",
  initials: "VE",
  url: "https://github.com/valerie-eo",
  location: "Abuja, Nigeria",
  locationLink: "https://www.google.com/maps/search/?api=1&query=Abuja%2C%20Nigeria",
  description:
  "Tech enthusiast, problem solver and your friendly neighbourhood IT support girl. A little bit of IT, a little bit of cyber, and a lot of curiosity.",
summary: "I like making technology work the way it should — helping people solve problems, making systems easier to use, and finding practical ways to keep things running smoothly.\n\nMy experience spans IT support, troubleshooting and cybersecurity, but what I enjoy most is understanding a problem and figuring out how to make things better.",
 avatarUrl: "/myself.jpg",
  skills: [
   { name: "IT Support", icon: Headphones },
{ name: "Technical Troubleshooting", icon: Wrench },
{ name: "Windows Administration", icon: Monitor },
{ name: "Networking Fundamentals", icon: Network },
{ name: "Active Directory", icon: FolderTree },
{ name: "Cybersecurity Fundamentals", icon: ShieldCheck },
{ name: "Information Security", icon: Lock },
{ name: "Security Awareness", icon: ClipboardCheck },
{ name: "Access Management", icon: KeyRound },
{ name: "Incident Management", icon: AlertTriangle },
{ name: "Risk Management", icon: ShieldCheck },
],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "edoosagievalerie@gmail.com",
    tel: "+123456789",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/valerie-eo",
        icon: Icons.github,
        navbar: true,
      },

      LinkedIn: {
        name: "LinkedIn",
        url: "www.linkedin.com/in/valerie-edo-osagie-718933287",
        icon: Icons.linkedin,

        navbar: true,
      },
  
      email: {
        name: "Send Email",
        url: "#",
        icon: Icons.email,

        navbar: false,
      },
    },
  },

 


work: [
  {
    company: "SPC Universe",
    href: "",
    badges: [],
    location: "Nigeria",
    title: "Cybersecurity Intern",
    logoUrl: "/spc-universe.jpg",
    start: "Sep 2026",
    end: "Oct 2026",
    description:
      "Contributed to vulnerability assessment activities to identify potential security weaknesses and supported security monitoring activities to help identify and flag potential security concerns.",
  },
  {
    company: "KPMG",
    href: "https://kpmg.com/",
    badges: [],
    location: "Nigeria",
    title: "Information Technology Intern",
    logoUrl: "/kpmg.svg",
    start: "Jul 2026",
    end: "Sep 2026",
    description:
      "Supported day-to-day helpdesk operations by assisting users with IT-related issues, carrying out technical troubleshooting, and helping address technology problems that affected their daily work.",
  },
  {
    company: "Pluralcode",
    href: "",
    badges: [],
    location: "Nigeria",
    title: "Cybersecurity Intern",
   logoUrl: "/pluralcode.jpg",
    start: "Nov 2025",
    end: "May 2026",
    description:
      "Participated in hands-on cybersecurity labs and practical exercises, developing foundational skills in Linux command-line operations, virtualisation and cybersecurity tools. Gained practical exposure to technical environments and core cybersecurity concepts.",
  },
],


  education: [
  {
    school: "Nile University of Nigeria",
    href: "",
    degree: "Bachelor of Science (BSc) in Computer Science",
    logoUrl: "/nile-university.svg",
    start: "2024",
    end: "Present",
  },
  {
    school: "Bridge House College",
    href: "",
    degree: "University Foundation Programme",
    logoUrl: "/BHC-logo.png",
    start: "2022",
    end: "2023",
  },
],

projects: [
  {
    title: "Windows System Administration & Troubleshooting",
    href: "",
    dates: "2026",
    shortDescription:
  "A Windows 11 system assessment focused on investigating performance, reviewing system errors and examining endpoint security configuration.",
    active: false,
    description:
      "A practical Windows 11 system health assessment focused on identifying performance bottlenecks, investigating system errors and reviewing security configuration. WORK PERFORMED: Assessed CPU, memory and disk utilisation; investigated resource-intensive applications and startup programmes; reviewed Windows Event Viewer records; examined recurring service failures; and checked BitLocker status. KEY FINDINGS: Identified resource-intensive applications, recurring Service Control Manager errors and a BitLocker configuration requiring further review. The volume was fully encrypted, but protection was reported as off. WHAT THIS DEMONSTRATES: The ability to investigate endpoint performance, interpret system records, document findings and identify configuration issues that may require further attention.",
    technologies: [
      "Windows 11",
      "Task Manager",
      "Event Viewer",
      "BitLocker",
      "System Diagnostics",
      "Windows Administration",
    ],
    links: [],
   image: "/projects/windows-system-administration/System%20Info.png",
    video: "",
  },
  {
    title: "Network Troubleshooting & Diagnostics",
    href: "",
    dates: "2026",
    shortDescription:
  "A practical networking exercise investigating connectivity, DNS resolution, latency and packet loss using Windows diagnostic tools.",
    active: false,
    description:
      "A practical network diagnostic exercise investigating connectivity problems, elevated latency and potential packet loss. WORK PERFORMED: Examined network configuration using IPConfig; tested connectivity using Ping; investigated DNS resolution using NSLookup; compared local and external connectivity; and examined network routes and latency patterns. KEY FINDINGS: Local connectivity tests recorded no packet loss, while external tests showed elevated latency and intermittent packet loss. DNS queries successfully resolved the tested domain. WHAT THIS DEMONSTRATES: A structured approach to network troubleshooting, using diagnostic tools to investigate connectivity, interpret test results and narrow down possible sources of network problems.",
    technologies: [
      "Windows Networking",
      "Command Prompt",
      "Ping",
      "IPConfig",
      "NSLookup",
      "Trace Route",
      "Network Diagnostics",
    ],
    links: [],
    image: "/network-troubleshooting/wireshark-tcp-analysis.png",
    video: "",
  },
 {
  title: "Service Desk Incident Management",
  href: "",
  dates: "2026",
  shortDescription:
    "An Excel-based IT service desk solution for recording, prioritising, tracking and reporting employee support incidents.",
  active: false,
  description:
    "A practical IT service desk incident management project developed using Microsoft Excel within a simulated organisation, Nexus Technologies. OBJECTIVE: Develop a structured system for documenting IT support requests, monitoring incident progress and improving visibility into service desk activities. WORK PERFORMED: Designed an incident register containing 12 fields for recording employee issues and tracking tickets; implemented dropdown lists for incident categories, priorities and statuses; applied conditional formatting to highlight ticket priorities and statuses; created an automated dashboard using COUNTA and COUNTIF formulas; and developed charts to visualise incident priority distribution and ticket categories. TESTING: Entered five simulated incidents and tested the dashboard by changing a ticket status, confirming that the summary figures updated automatically. WHAT THIS DEMONSTRATES: Practical understanding of incident logging, categorisation, prioritisation, status tracking, resolution documentation, spreadsheet-based reporting and service desk administration.",
  technologies: [
    "Microsoft Excel",
    "Microsoft Word",
    "Incident Management",
    "Data Validation",
    "Conditional Formatting",
    "Excel Formulas",
    "Dashboard Reporting",
    "IT Service Desk",
  ],
  links: [],
image: "/service-desk-incident-management/02-incident-dashboard.png",
  video: "",
},
],
  hackathons: [
    {
      title: "Hack Western 5",
      dates: "November 23rd - 25th, 2018",
      location: "London, Ontario",
      description:
        "Developed a mobile application which delivered bedtime stories to children using augmented reality.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-western.png",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2019/mlh-trust-badge-2019-white.svg",
      links: [],
    },
    {
      title: "Hack The North",
      dates: "September 14th - 16th, 2018",
      location: "Waterloo, Ontario",
      description:
        "Developed a mobile application which delivers university campus wide events in real time to all students.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-the-north.png",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2019/mlh-trust-badge-2019-white.svg",
      links: [],
    },
    {
      title: "FirstNet Public Safety Hackathon",
      dates: "March 23rd - 24th, 2018",
      location: "San Francisco, California",
      description:
        "Developed a mobile application which communcicates a victims medical data from inside an ambulance to doctors at hospital.",
      icon: "public",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/firstnet.png",
      links: [],
    },
    {
      title: "DeveloperWeek Hackathon",
      dates: "February 3rd - 4th, 2018",
      location: "San Francisco, California",
      description:
        "Developed a web application which aggregates social media data regarding cryptocurrencies and predicts future prices.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/developer-week.jpg",
      links: [
        {
          title: "Github",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/cryptotrends/cryptotrends",
        },
      ],
    },
    {
      title: "HackDavis",
      dates: "January 20th - 21st, 2018",
      location: "Davis, California",
      description:
        "Developed a mobile application which allocates a daily carbon emission allowance to users to move towards a sustainable environment.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-davis.png",
      win: "Best Data Hack",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2018/white.svg",
      links: [
        {
          title: "Devpost",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://devpost.com/software/my6footprint",
        },
        {
          title: "ML",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/Wallet6/my6footprint-machine-learning",
        },
        {
          title: "iOS",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/Wallet6/CarbonWallet",
        },
        {
          title: "Server",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/Wallet6/wallet6-server",
        },
      ],
    },
    {
      title: "ETH Waterloo",
      dates: "October 13th - 15th, 2017",
      location: "Waterloo, Ontario",
      description:
        "Developed a blockchain application for doctors and pharmacists to perform trustless transactions and prevent overdosage in patients.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/eth-waterloo.png",
      links: [
        {
          title: "Organization",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/ethdocnet",
        },
      ],
    },
    {
      title: "Hack The North",
      dates: "September 15th - 17th, 2017",
      location: "Waterloo, Ontario",
      description:
        "Developed a virtual reality application allowing users to see themselves in third person.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-the-north.png",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2017/white.svg",
      links: [
        {
          title: "Streamer Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/justinmichaud/htn2017",
        },
        {
          title: "Client Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/RTSPClient",
        },
      ],
    },
    {
      title: "Hack The 6ix",
      dates: "August 26th - 27th, 2017",
      location: "Toronto, Ontario",
      description:
        "Developed an open platform for people shipping items to same place to combine shipping costs and save money.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-the-6ix.jpg",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2017/white.svg",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/ShareShip/ShareShip",
        },
        {
          title: "Site",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://share-ship.herokuapp.com/",
        },
      ],
    },
    {
      title: "Stupid Hack Toronto",
      dates: "July 23rd, 2017",
      location: "Toronto, Ontario",
      description:
        "Developed a chrome extension which tracks which facebook profiles you have visited and immediately texts your girlfriend if you visited another girls page.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/stupid-hackathon.png",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/nsagirlfriend/nsagirlfriend",
        },
      ],
    },
    {
      title: "Global AI Hackathon - Toronto",
      dates: "June 23rd - 25th, 2017",
      location: "Toronto, Ontario",
      description:
        "Developed a python library which can be imported to any python game and change difficulty of the game based on real time emotion of player. Uses OpenCV and webcam for facial recognition, and a custom Machine Learning Model trained on a [Kaggle Emotion Dataset](https://www.kaggle.com/c/challenges-in-representation-learning-facial-expression-recognition-challenge/leaderboard) using [Tensorflow](https://www.tensorflow.org/Tensorflow) and [Keras](https://keras.io/). This project recieved 1st place prize at the Global AI Hackathon - Toronto and was also invited to demo at [NextAI Canada](https://www.nextcanada.com/next-ai).",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/global-ai-hackathon.jpg",
      win: "1st Place Winner",
      links: [
        {
          title: "Article",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://syncedreview.com/2017/06/26/global-ai-hackathon-in-toronto/",
        },
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/TinySamosas/",
        },
      ],
    },
    {
      title: "McGill AI for Social Innovation Hackathon",
      dates: "June 17th - 18th, 2017",
      location: "Montreal, Quebec",
      description:
        "Developed realtime facial microexpression analyzer using AI",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/ai-for-social-good.jpg",
      links: [],
    },
    {
      title: "Open Source Circular Economy Days Hackathon",
      dates: "June 10th, 2017",
      location: "Toronto, Ontario",
      description:
        "Developed a custom admin interface for food waste startup <a href='http://genecis.co/'>Genecis</a> to manage their data and provide analytics.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/open-source-circular-economy-days.jpg",
      win: "1st Place Winner",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/genecis",
        },
      ],
    },
    {
      title: "Make School's Student App Competition 2017",
      dates: "May 19th - 21st, 2017",
      location: "International",
      description: "Improved PocketDoc and submitted to online competition",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/make-school-hackathon.png",
      win: "Top 10 Finalist | Honourable Mention",
      links: [
        {
          title: "Medium Article",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://medium.com/make-school/the-winners-of-make-schools-student-app-competition-2017-a6b0e72f190a",
        },
        {
          title: "Devpost",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://devpost.com/software/pocketdoc-react-native",
        },
        {
          title: "YouTube",
          icon: <Icons.youtube className="h-4 w-4" />,
          href: "https://www.youtube.com/watch?v=XwFdn5Rmx68",
        },
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/pocketdoc-react-native",
        },
      ],
    },
    {
      title: "HackMining",
      dates: "May 12th - 14th, 2017",
      location: "Toronto, Ontario",
      description: "Developed neural network to optimize a mining process",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-mining.png",
      links: [],
    },
    {
      title: "Waterloo Equithon",
      dates: "May 5th - 7th, 2017",
      location: "Waterloo, Ontario",
      description:
        "Developed Pocketdoc, an app in which you take a picture of a physical wound, and the app returns common solutions or cures to the injuries or diseases.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/waterloo-equithon.png",
      links: [
        {
          title: "Devpost",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://devpost.com/software/pocketdoc-react-native",
        },
        {
          title: "YouTube",
          icon: <Icons.youtube className="h-4 w-4" />,
          href: "https://www.youtube.com/watch?v=XwFdn5Rmx68",
        },
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/pocketdoc-react-native",
        },
      ],
    },
    {
      title: "SpaceApps Waterloo",
      dates: "April 28th - 30th, 2017",
      location: "Waterloo, Ontario",
      description:
        "Developed Earthwatch, a web application which allows users in a plane to virtually see important points of interest about the world below them. They can even choose to fly away from their route and then fly back if they choose. Special thanks to CesiumJS for providing open source world and plane models.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/space-apps.png",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/earthwatch",
        },
      ],
    },
    {
      title: "MHacks 9",
      dates: "March 24th - 26th, 2017",
      location: "Ann Arbor, Michigan",
      description:
        "Developed Super Graphic Air Traffic, a VR website made to introduce people to the world of air traffic controlling. This project was built completely using THREE.js as well as a node backend server.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/mhacks-9.png",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2017/white.svg",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/threejs-planes",
        },
      ],
    },
    {
      title: "StartHacks I",
      dates: "March 4th - 5th, 2017",
      location: "Waterloo, Ontario",
      description:
        "Developed at StartHacks 2017, Recipic is a mobile app which allows you to take pictures of ingredients around your house, and it will recognize those ingredients using ClarifAI image recognition API and return possible recipes to make. Recipic recieved 1st place at the hackathon for best pitch and hack.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/starthacks.png",
      win: "1st Place Winner",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2017/white.svg",
      links: [
        {
          title: "Source (Mobile)",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/mattBlackDesign/recipic-ionic",
        },
        {
          title: "Source (Server)",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/mattBlackDesign/recipic-rails",
        },
      ],
    },
    {
      title: "QHacks II",
      dates: "February 3rd - 5th, 2017",
      location: "Kingston, Ontario",
      description:
        "Developed a mobile game which enables city-wide manhunt with random lobbies",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/qhacks.png",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2017/white.svg",
      links: [
        {
          title: "Source (Mobile)",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/human-huntr-react-native",
        },
        {
          title: "Source (API)",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/mattBlackDesign/human-huntr-rails",
        },
      ],
    },
    {
      title: "Terrible Hacks V",
      dates: "November 26th, 2016",
      location: "Waterloo, Ontario",
      description:
        "Developed a mock of Windows 11 with interesting notifications and functionality",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/terrible-hacks-v.png",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/justinmichaud/TerribleHacks2016-Windows11",
        },
      ],
    },
    {
      title: "Portal Hackathon",
      dates: "October 29, 2016",
      location: "Kingston, Ontario",
      description:
        "Developed an internal widget for uploading assignments using Waterloo's portal app",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/portal-hackathon.png",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/UWPortalSDK/crowmark",
        },
      ],
    },
  ],
} as const;
