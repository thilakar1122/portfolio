/* All editable content lives here. Empty strings hide the related link or block.
   Source: Thilakar's resume. Lines marked VERIFY are not in the resume. */
window.SITE = {
  name: "Thilakar",
  initials: "T",
  role: "React Developer",
  headline: "Building thoughtful",
  headlineAccent: "digital experiences.",   // shown in the accent colour on a second line
  tagline: "Fast, accessible React interfaces for real-time dashboards, IoT platforms and the people who use them.",
  company: "KritiLabs Technologies",
  intro: "I'm a front-end developer with over 3 years of hands-on experience building web apps with React. I work closely with designers and backend developers to ship clean, fast interfaces.",
  roles: ["React Developer", "Front-end Engineer", "Dashboard Builder", "Component Library Author"],
  available: true,                       // VERIFY: shows "Available for opportunities"
  location: "Chennai, India",            // VERIFY
  email: "thilakarp0@gmail.com",
  resume: "assets/resume.pdf",
  social: { github: "", linkedin: "" },  // full URLs
  github: { username: "", showContributions: true },
  form: {
    /* "vercel": the form posts to api/contact.js on your own Vercel deployment, which sends it through your Gmail
       (set GMAIL_USER and GMAIL_APP_PASSWORD in Vercel's environment variables).
       Other options: "formsubmit" (no account, one-time activation email), "formspree" (set formspreeId)
       or "emailjs" (set the three keys). "" = open the visitor's email app. */
    provider: "vercel",
    formsubmitTo: "",                    // optional: the random alias FormSubmit gives you after activation, to hide your address
    formspreeId: "",
    emailjs: { serviceId: "", templateId: "", publicKey: "" }
  },
  /* About: written for recruiters. Summary, what I bring, and quick facts (built from the fields above). */
  about: {
    summary: "React developer with 3+ years of experience building fast, responsive web apps: real-time tracking dashboards, IoT portals and the reusable components behind them.",
    detail: "At KritiLabs Technologies since February 2023, I turn Figma designs into production React interfaces, connect them to REST and WebSocket APIs, and keep them fast with lazy loading and code splitting. I work closely with designers and backend developers, and I help new interns get up to speed.",
    highlights: [
      "Built a shared React component library used across 10+ production apps",
      "95%+ fidelity from Figma designs to working UI",
      "Real-time interfaces: live maps, vehicle tracking and event feeds",
      "14 applications built: 6 live with customers, 8 internal"
    ],
    stack: "React, JavaScript (ES6+), Redux, Tailwind CSS"
  },
  stats: [
    { value: 3,  suffix: "+", label: "Years of experience" },
    { value: 14, suffix: "",  label: "Projects built (6 live, 8 internal)" },
    { value: 10, suffix: "+", label: "Production apps using my component library" },
    { value: 95, suffix: "%+",label: "Design fidelity from Figma to UI" }
  ],
  /* Technical skills ("My toolkit").
     icon: a devicon name (e.g. "react"), or "lucide:<name>" for a generic icon; "" shows a letter.
     Each technology is [name, icon, short practical note shown on hover/focus]. */
  skills: {
    core: [
      { name: "React.js", icon: "react",
        text: "My main framework at work: reusable component architecture, shared state with Redux and Context API, and lazy loading and code splitting to keep screens fast.",
        uses: ["Component architecture", "State management", "Performance"] },
      { name: "JavaScript (ES6+)", icon: "javascript",
        text: "The language under everything I build: moving API data into the UI, handling live updates, and tracing data-flow issues end to end.",
        uses: ["API integration", "Async data", "Debugging"] },
      { name: "Frontend development", icons: ["html5", "css3", "tailwindcss"],
        text: "Figma mockups turned into responsive, accessible interfaces with semantic HTML and mobile-first CSS, built once and reused.",
        uses: ["Figma to UI", "Responsive layouts", "Accessibility"] }
    ],
    groups: [
      { title: "Languages & Web Fundamentals", text: "The base layer: structure, styling and logic for every interface.",
        items: [["JavaScript (ES6+)", "javascript", "Primary language for UI logic and data handling"], ["HTML5", "html5", "Semantic, accessible markup"], ["CSS3", "css3", "Layout and responsive styling"]] },
      { title: "Frontend Engineering", text: "Building, styling and wiring up component-based React applications.",
        items: [["React.js", "react", "Main framework at work"], ["Redux", "redux", "Predictable state across screens"], ["Context API", "lucide:share-2", "Lightweight shared state"], ["Hooks & Custom Hooks", "lucide:anchor", "Reusable logic between components"], ["Tailwind CSS", "tailwindcss", "Styling tracking and analytics dashboards"], ["Bootstrap", "bootstrap", "Lock portal and internal tools"]] },
      { title: "Real-Time & Interactive Applications", text: "Live data on screen: maps, positions and status that update without a reload.",
        items: [["Leaflet.js", "lucide:map", "Live vehicle maps and route history"], ["WebSocket", "lucide:radio", "Real-time updates pushed to the UI"]] },
      { title: "Backend & APIs", text: "Enough server-side JavaScript to build and connect the APIs the UI depends on.",
        items: [["Node.js", "nodejs", "Server-side JavaScript"], ["Express.js", "express", "REST APIs"]] },
      { title: "Version Control & Delivery", text: "Keeping changes reviewable and releases routine.",
        items: [["Git", "git", "Version control and code review"], ["CI/CD", "lucide:git-merge", "Delivery pipelines"]] },
      { title: "Development Workflow", text: "The tools between a design file and a production build.",
        items: [["Vite", "vitejs", "Fast local builds"], ["Webpack", "webpack", "Bundling"], ["Babel", "babel", "Transpiling"], ["Figma", "figma", "Design handoff"], ["VS Code", "vscode", "Everyday editor"]] }
    ],
    practice: [
      { title: "Reusable React components", text: "Building interface pieces once and reusing them, including a shared component library for the team's apps.", tech: ["React.js", "Hooks", "Tailwind CSS"] },
      { title: "Real-time vehicle tracking interfaces", text: "Live vehicle positions and status pushed to the browser and kept in sync without page reloads.", tech: ["WebSocket", "Leaflet.js", "React.js"] },
      { title: "Managing complex application state", text: "Keeping shared data predictable across screens and components as an app grows.", tech: ["Redux", "Context API", "Custom Hooks"] },
      { title: "Interactive maps and analytics dashboards", text: "Live maps, route history and dashboard views that make tracking data easy to read.", tech: ["Leaflet.js", "React.js", "Tailwind CSS"] },
      { title: "Integrating backend APIs", text: "Connecting the UI to REST APIs, handling loading and error states, and debugging data flow end to end.", tech: ["JavaScript", "Node.js", "Express.js"] },
      { title: "Efficient development and delivery", text: "Fast local builds, clean version control and pipelines that keep releases routine.", tech: ["Vite", "Webpack", "Git", "CI/CD"] }
    ]
  },
  experience: [{
    company: "KritiLabs Technologies", logo: "", mark: "KL",
    title: "React Developer", duration: "Feb 2023 – Present",
    responsibilities: [
      "Build and maintain interactive web apps with React, from component architecture to API integration and state management with Redux and Context API.",
      "Turn Figma mockups into responsive UIs with the design team.",
      "Work on performance: lazy loading, code splitting and fixing unnecessary re-renders.",
      "Integrate APIs and debug data-flow issues."
    ],
    achievements: [
      "Built a shared component library used across 10+ production apps, significantly cutting development time.",
      "Consistently reach 95%+ fidelity to design mockups.",
      "Onboarded and trained new interns on the codebase, review process and release flow."
    ],
    tech: ["React.js","JavaScript","HTML5","CSS3","Tailwind CSS","Bootstrap","Redux","Context API","Vite","Webpack","Babel"]
  }],
  education: [{ degree: "B.E. Electronics and Communication Engineering", school: "Misrimal Navajee Munoth Jain Engineering College", years: "2017 – 2021", note: "CGPA 7.59" }],
  certifications: [{ name: "Full Stack Development", issuer: "Besant Technologies", url: "" }],
  achievements: ["Shared component library adopted across 10+ production apps", "Mentored new interns through onboarding"]
};
