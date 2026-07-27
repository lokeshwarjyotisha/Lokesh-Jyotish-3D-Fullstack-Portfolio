// Location & Region Localization Utility
// Automatically detects if the visitor is in India (IN) or Global (GLOBAL)
// Supports Hinglish voice for India region and International English voice for Global region

export type Region = 'IN' | 'GLOBAL';

export interface LocalizedSectionInfo {
  title: string;
  hint: string;
  speech: string;
  keyHighlight: string;
  tags: string[];
}

// Automatically detect region from browser timezone / locale
export const detectUserRegion = (): { region: Region; city: string; country: string } => {
  if (typeof window === 'undefined') {
    return { region: 'IN', city: 'Mumbai', country: 'India' };
  }

  // Check saved preference first
  const saved = localStorage.getItem('user_region_preference');
  if (saved === 'IN' || saved === 'GLOBAL') {
    return {
      region: saved,
      city: saved === 'IN' ? 'Mumbai' : 'Global',
      country: saved === 'IN' ? 'India' : 'Worldwide'
    };
  }

  try {
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    const userLang = (navigator.language || '').toLowerCase();

    const isIndiaTimeZone = /Kolkata|Calcutta|India|Colombo|Karachi|Dhaka/i.test(timeZone);
    const isIndiaLang = userLang.includes('hi') || userLang.includes('en-in');

    if (isIndiaTimeZone || isIndiaLang) {
      // Try to extract city from timezone
      let city = 'Mumbai';
      if (timeZone.includes('/')) {
        const parts = timeZone.split('/');
        city = parts[parts.length - 1].replace('_', ' ');
      }
      return { region: 'IN', city, country: 'India' };
    }
  } catch (e) {
    // Fallback
  }

  return { region: 'GLOBAL', city: 'International', country: 'Worldwide' };
};

// Listeners for Region Change
type RegionChangeListener = (region: Region, details: { city: string; country: string }) => void;
const listeners: Set<RegionChangeListener> = new Set();

let currentRegionState = detectUserRegion();

export const getCurrentRegionDetails = () => currentRegionState;

export const setUserRegion = (region: Region) => {
  const city = region === 'IN' ? 'Mumbai' : 'International';
  const country = region === 'IN' ? 'India' : 'Worldwide';
  currentRegionState = { region, city, country };
  
  if (typeof window !== 'undefined') {
    localStorage.setItem('user_region_preference', region);
  }

  listeners.forEach(fn => fn(region, { city, country }));
};

export const subscribeRegionChange = (fn: RegionChangeListener) => {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
};

// Section Localization Content Maps
export const REGION_CONTENT: Record<Region, Record<string, LocalizedSectionInfo>> = {
  IN: {
    hero: {
      title: "Welcome to Lokesh's Portfolio!",
      hint: "Full Stack Web Developer based in Mumbai, India.",
      speech: "Namaste dosto! Main Lokesh Jyotish hu, Mumbai se Full Stack Web Developer. Mere 3D portfolio me aapka swagat hai!",
      keyHighlight: "Built with React 19, Three.js WebGL & 60 FPS performance.",
      tags: ["React 19", "Three.js", "WebGL", "Full Stack"]
    },
    about: {
      title: "About Lokesh Jyotish",
      hint: "Full Stack Engineer specializing in React, Node.js, PHP & MySQL.",
      speech: "Mera naam Lokesh Jyotish hai. Main React, Node.js, PHP aur MySQL me scalable applications banata hu. Aaiye meri journey dekhiye!",
      keyHighlight: "Clean architecture, modular design & scalable database systems.",
      tags: ["Modular Architecture", "PHP & Node", "UI/UX Design"]
    },
    education: {
      title: "Academic Background",
      hint: "B.Sc. Computer Science from G.J. College, Rambagh, Bihta, Patna.",
      speech: "Maine G.J. College, Bihta, Patna se Computer Science me graduation kiya hai, aur Full Stack engineering me specialization ki hai.",
      keyHighlight: "Bachelor's Degree in Computer Science with Full Stack Certification.",
      tags: ["G.J. College Degree", "CS Fundamentals", "Full Stack"]
    },
    experience: {
      title: "Work Experience",
      hint: "Commercial experience crafting production ERPs & enterprise web portals.",
      speech: "Maine real estate ERPs, Property Negotiators aur client portals ke liye high performance web systems develop kiye hain.",
      keyHighlight: "Developed Property Negotiators ERP & S&S Security platforms.",
      tags: ["Enterprise ERPs", "Property Negotiators", "Client Portals"]
    },
    skills: {
      title: "3D Tech Stack Matrix",
      hint: "Proficient in React, TypeScript, PHP, MySQL, Tailwind CSS & Three.js.",
      speech: "Mera tech stack React, PHP, Laravel, MySQL aur Three.js se bana hai. Iss 3D sphere ko rotate karke meri skills dekhein!",
      keyHighlight: "Interactive 3D particle sphere rendering 15+ core full stack skills.",
      tags: ["React & TS", "PHP & Laravel", "MySQL & APIs"]
    },
    projects: {
      title: "Flagship Production Work",
      hint: "Real-world production apps: Property ERP, AI Resume Rankers & Portals.",
      speech: "Ye mere live production projects hain, jaise Property ERP aur AI resume tools. Kisi bhi card par click karke details padhein.",
      keyHighlight: "Deployed production software for Property Negotiators & S&S Security.",
      tags: ["Live Deployments", "Custom ERPs", "AI Integrations"]
    },
    services: {
      title: "Services & Custom Apps",
      hint: "Offering Full Stack Development, Custom REST APIs & Responsive UI.",
      speech: "Kya aapko custom web application ya enterprise software banana hai? Aaiye saath me discuss karte hain!",
      keyHighlight: "End-to-end full stack web applications and API design.",
      tags: ["Web Dev", "REST APIs", "UI/UX Architecture"]
    },
    achievements: {
      title: "Milestones & Diplomas",
      hint: "Graduation Degree, Full Stack Certifications & Client Deployments.",
      speech: "Yahan meri Computer Science degree, certifications aur clients ke sath kiye gaye key achievements hain.",
      keyHighlight: "Graduation Degree with 100% client rating and production launches.",
      tags: ["Degree Honors", "100% Client Rating", "Certifications"]
    },
    contact: {
      title: "Let's Connect Directly!",
      hint: "Reach out via Email, Phone, or WhatsApp (+91 93263 46800).",
      speech: "Mujhse direct contact karein! Aap mujhe email, call ya WhatsApp par 93263 46800 par message bhej sakte hain!",
      keyHighlight: "Fast response time via direct Email, Phone call, or WhatsApp chat.",
      tags: ["Direct WhatsApp", "Email Consultation", "Available for Hire"]
    }
  },
  GLOBAL: {
    hero: {
      title: "Welcome to My Portfolio!",
      hint: "I am Lokesh Jyotish, a Full Stack Developer based in Mumbai, India.",
      speech: "Hello and welcome! I am Lokesh Jyotish, a Full Stack Developer based in Mumbai, India. Welcome to my interactive 3D portfolio!",
      keyHighlight: "Built with React 19, Three.js WebGL & high performance graphics.",
      tags: ["React 19", "Three.js", "WebGL", "Full Stack"]
    },
    about: {
      title: "About Lokesh Jyotish",
      hint: "Full Stack Engineer specializing in React, Node.js, PHP & WebGL.",
      speech: "I am a Full Stack Engineer specializing in React, Node.js, PHP, and scalable database systems. Feel free to explore my background!",
      keyHighlight: "Clean architecture, modular design & scalable database systems.",
      tags: ["Modular Architecture", "PHP & Node", "UI Design"]
    },
    education: {
      title: "Academic Qualifications",
      hint: "Computer Science Graduate from G.J. College, Bihta, Patna.",
      speech: "I graduated with a Bachelor's Degree in Computer Science from G.J. College in Patna, paired with full stack certifications.",
      keyHighlight: "Bachelor's Degree in Computer Science + Certified Full Stack Developer.",
      tags: ["G.J. College Degree", "CS Fundamentals", "Full Stack"]
    },
    experience: {
      title: "Commercial Work Experience",
      hint: "Experienced in building enterprise ERPs & client web applications.",
      speech: "I have extensive commercial experience developing production ERP systems, client portals, and web platforms.",
      keyHighlight: "Led development of real estate ERPs, client portals & security software.",
      tags: ["Enterprise ERPs", "Property Negotiators", "Client Portals"]
    },
    skills: {
      title: "3D Tech Stack Matrix",
      hint: "Proficient in React, TypeScript, PHP, MySQL, Tailwind & Three.js.",
      speech: "My core tech stack includes React, TypeScript, PHP, MySQL, Tailwind CSS, and Three.js. Spin the 3D sphere to inspect my skills!",
      keyHighlight: "Interactive 3D particle sphere rendering 15+ core engineering skills.",
      tags: ["React & TS", "PHP & Laravel", "MySQL & APIs"]
    },
    projects: {
      title: "Featured Live Projects",
      hint: "Production applications: Enterprise ERPs, AI Tools & Web Portals.",
      speech: "Check out my live production projects! Click on any case study card to explore the architecture and implementation.",
      keyHighlight: "Deployed production systems for global client requirements.",
      tags: ["Live Deployments", "Custom ERPs", "AI Integrations"]
    },
    services: {
      title: "Services & Custom Solutions",
      hint: "Full Stack Web Development, REST API Design & UI/UX Architecture.",
      speech: "Looking for a custom web application or enterprise solution? Let's discuss your project requirements!",
      keyHighlight: "End-to-end full stack web applications and scalable APIs.",
      tags: ["Web Dev", "REST APIs", "UI/UX Architecture"]
    },
    achievements: {
      title: "Key Achievements & Diplomas",
      hint: "Graduation Degree, Full Stack Certifications & Client Deployments.",
      speech: "Here are my key professional milestones, academic achievements, and client success stories.",
      keyHighlight: "Graduation Degree, 100% client satisfaction & successful software launches.",
      tags: ["Degree Honors", "100% Client Rating", "Certifications"]
    },
    contact: {
      title: "Get In Touch",
      hint: "Contact via Email, Phone, or Direct WhatsApp (+91 93263 46800).",
      speech: "Ready to collaborate? Reach out via email, call me, or chat with me directly on WhatsApp at +91 93263 46800!",
      keyHighlight: "Prompt response via direct Email, Call, or WhatsApp chat.",
      tags: ["Direct WhatsApp", "Email Consultation", "Available for Hire"]
    }
  }
};
