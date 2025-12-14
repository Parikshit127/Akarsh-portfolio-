export const siteConfig = {
  name: "Akarsh Shrivastav",
  headline: "Full-Stack Developer & UI/UX Enthusiast",
  pitch: "Crafting immersive digital experiences with clean code and stunning designs. I bridge the gap between functionality and aesthetics.",
  headshotUrl: "https://placehold.co/400x400/3b82f6/FFFFFF?text=AS",
  email: "contact@akarsh.dev",
  calendlyUrl: "https://calendly.com/akarsh-shrivastav",
  socialLinks: {
    github: "https://github.com/akarshshrivastav",
    linkedin: "https://linkedin.com/in/akarshshrivastav",
    twitter: "https://twitter.com/akarsh_dev",
  },
  bio: "I'm Akarsh, a passionate developer based in India. I specialize in building modern web applications that are not only performant but also visually appealing. With a deep understanding of both frontend and backend technologies, I creating seamless user journeys from start to finish.",

  timeline: [
    {
      date: "2023 - Present",
      title: "Senior Software Engineer",
      subtitle: "Innovate Tech Labs",
      description: "Leading the frontend team in migrating legacy systems to Next.js. Improved site performance by 60% and established a comprehensive design system."
    },
    {
      date: "2021 - 2023",
      title: "Full Stack Developer",
      subtitle: "WebFlow Solutions",
      description: "Built and deployed 20+ client websites. Integrated complex APIs and payment gateways, ensuring secure and reliable transactions."
    },
    {
      date: "2017 - 2021",
      title: "B.Tech in Computer Science",
      subtitle: "Institute of Technology",
      description: "Graduated with distinction. Active member of the coding club and lead organizer of the annual hackathon."
    }
  ],

  values: [
    {
      icon: "Code",
      title: "Pixel Perfection",
      description: "I obsess over every pixel to ensure the final product looks exactly like the design, if not better."
    },
    {
      icon: "Zap",
      title: "High Performance",
      description: "Fast load times and smooth interactions are non-negotiable. I optimize for the best possible user experience."
    },
    {
      icon: "Globe", // Changed icon name to match Lucide likely
      title: "Scalability",
      description: "Building systems that can grow with your business. I write code that is modular, testable, and ready for the future."
    }
  ],

  failureStory: {
    title: "The Deployment Disaster",
    description: "I once pushed code to production on a Friday evening without proper testing. It took down the payment service for 2 hours. It was a nightmare, but it taught me the importance of rigorous testing and CI/CD pipelines. Now, I never deploy without a safety net.", // Fixed key to 'description' or 'story' based on usage seeing below 
    story: "I once pushed code to production on a Friday evening without proper testing. It took down the payment service for 2 hours. It was a nightmare, but it taught me the importance of rigorous testing and CI/CD pipelines. Now, I never deploy without a safety net."
  },

  services: [
    {
      title: "UI/UX Design",
      price: "$1k - $3k",
      description: "Modern, user-centric designs for web and mobile applications.",
      features: [
        "User Research",
        "Wireframing & Prototyping",
        "High-Fidelity UI",
        "Design Systems",
      ],
      isPopular: false,
    },
    {
      title: "Web Development",
      price: "$2k - $10k",
      description: "Full-stack web applications built with modern technologies.",
      features: [
        "React / Next.js",
        "API Integration",
        "Database Design",
        "Performance Optimization",
        "SEO Ready",
      ],
      isPopular: true,
    },
    {
      title: "Consulting",
      price: "$100/hr",
      description: "Expert advice on tech stack, architecture, and best practices.",
      features: [
        "Code Reviews",
        "Architecture Planning",
        "Performance Audits",
        "Mentoring",
      ],
      isPopular: false,
    }
  ],

  retainer: {
    title: "Monthly Retainer",
    description: "Secure my time for ongoing support, feature updates, and technical maintenance.",
    benefits: [
      "Guaranteed Availability",
      "Bug Fixes & Updates",
      "Server Monitoring",
      "Regular Backups"
    ]
  },

  projects: [
    {
      id: 1,
      title: 'Neon E-Commerce',
      category: 'Web App',
      summary: 'A futuristic e-commerce platform with 3D product previews.',
      imageUrl: 'https://placehold.co/600x400/1e1e2e/cba6f7?text=Neon+Shop',
      tags: ['Next.js', 'Three.js', 'Tailwind', 'Stripe'],
      metric: '4x Conversion Rate',
      liveUrl: '#',
      repoUrl: '#',
      problem: "Traditional e-commerce sites felt flat and unengaging for the target Gen-Z audience.",
      solution: "Created an immersive shopping experience using WebGL to allow users to interact with products in 3D space.",
      role: "Lead Developer",
      process: [
        "Modeled product assets in Blender.",
        "Integrated React Three Fiber for web rendering.",
        "Optimized 3D assets for fast loading on mobile.",
      ],
      deliverables: ["3D Product Viewer", "Custom Checkout Flow", "Admin Panel"],
      galleryImages: [
        'https://placehold.co/800x600/1e1e2e/cba6f7?text=View+1',
        'https://placehold.co/800x600/1e1e2e/cba6f7?text=View+2'
      ]
    },
    {
      id: 2,
      title: 'TaskFlow Pro',
      category: 'SaaS',
      summary: 'AI-powered project management tool for remote teams.',
      imageUrl: 'https://placehold.co/600x400/1e1e2e/89b4fa?text=TaskFlow',
      tags: ['React', 'Python', 'OpenAI', 'PostgreSQL'],
      metric: '10k+ Active Users',
      liveUrl: '#',
      repoUrl: '#',
      problem: "Remote teams struggled to keep track of asynchronous communication and automated tasks.",
      solution: "Built a platform that uses AI to summarize threads and auto-assign tasks based on context.",
      role: "Full Stack Developer",
      process: [
        "Trained custom models on project data.",
        "Built real-time collaboration features using WebSockets.",
        "Designed a dark-mode first UI for prolonged usage."
      ],
      deliverables: ["Web Application", "Slack Bot Integration", "Mobile App"],
      galleryImages: [
        'https://placehold.co/800x600/1e1e2e/89b4fa?text=Dashboard',
        'https://placehold.co/800x600/1e1e2e/89b4fa?text=Mobile+View'
      ]
    },
    {
      id: 3,
      title: 'CryptoTracker',
      category: 'Fintech',
      summary: 'Real-time cryptocurrency portfolio tracker with predictive analytics.',
      imageUrl: 'https://placehold.co/600x400/1e1e2e/a6e3a1?text=CryptoTracker',
      tags: ['Vue 3', 'D3.js', 'Firebase', 'Serverless'],
      metric: '1M+ API Requests/Day',
      repoUrl: '#',
      problem: "Existing trackers were either too simple or too expensive for casual traders.",
      solution: "Developed a lightweight, free-to-use tracker that aggregates data from 10+ exchanges in real-time.",
      role: "Frontend Engineer",
      process: [
        "Developed a high-performance chart engine.",
        "Implemented local-first architecture for offline support.",
        "Ensured data accuracy across multiple sources."
      ],
      deliverables: ["SPA Dashboard", "Public API", "Browser Extension"],
      galleryImages: [
        'https://placehold.co/400x800/1e1e2e/a6e3a1?text=Phone+Mockup',
        'https://placehold.co/400x800/1e1e2e/a6e3a1?text=Tablet+Mockup'
      ]
    },
  ],
  resume: {
    pdfUrl: "https://example.com/akarsh-resume.pdf",
    summary: "Experienced Full Stack Developer with a knack for building visually stunning and high-performing web applications. I thrive in collaborative environments and enjoy solving complex technical challenges.",
    experience: [
      {
        role: "Senior Software Engineer",
        company: "Innovate Tech Labs",
        date: "2023 - Present",
        description: "Leading the frontend migration to Next.js and mentoring junior developers."
      },
      {
        role: "Full Stack Developer",
        company: "WebFlow Solutions",
        date: "2021 - 2023",
        description: "Developed custom websites and e-commerce solutions for diverse clients."
      }
    ],
    education: [
      {
        degree: "B.Tech in Computer Science",
        institution: "Institute of Technology",
        date: "2017 - 2021",
        description: "Specialized in Software Engineering and Artificial Intelligence."
      }
    ],
    skills: {
      "Frontend": ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Three.js"],
      "Backend": ["Node.js", "Express", "Python", "PostgreSQL", "MongoDB", "GraphQL"],
      "DevOps": ["Docker", "AWS", "CI/CD", "Git", "Vercel"],
      "Design": ["Figma", "Adobe XD", "UI/UX Principles", "Design Systems"]
    }
  },
  privacyPolicy: {
    lastUpdated: "June 1, 2025",
    sections: [
      {
        title: "Introduction",
        content: "Welcome to my personal portfolio. This Privacy Policy explains how I collect, use, and disclose information about you when you visit my website."
      },
      {
        title: "Information I Collect",
        content: "I may collect personal information that you voluntarily provide to me, such as your name and email address when you use the contact form. I also use analytics tools (like Plausible or GA4) to collect anonymous data about website traffic and usage patterns to improve the site."
      },
      {
        title: "How I Use Your Information",
        content: "I use the information I collect to respond to your inquiries, provide you with requested services, and analyze website performance. I will not sell or share your personal information with third parties for marketing purposes."
      },
      {
        title: "Cookies",
        content: "This website may use cookies to enhance your browsing experience. You can set your browser to refuse cookies, but some parts of the site may not function properly."
      },
      {
        title: "Your Rights",
        content: "You have the right to access, correct, or delete your personal information. If you wish to do so, please contact me at the email address provided on the contact page."
      }
    ]
  }
};
