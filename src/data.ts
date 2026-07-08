export interface Mission {
  id: string;
  title: string;
  description: string;
  iconName: string; // Lucide icon name to be resolved dynamically
  colorClass: string; // Tailwind bg/text accent classes
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  impactBadge: string;
  category: string;
}

export interface Stat {
  id: string;
  label: string;
  value: number;
  suffix: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
}

export interface Benefit {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  image: string;
  stars: number;
}

export const missions: Mission[] = [
  {
    id: "edu",
    title: "Education Support",
    description: "Empowering children in underserved areas by providing quality learning materials, mentoring, and setting up digital classrooms.",
    iconName: "GraduationCap",
    colorClass: "from-blue-50 to-blue-100 text-blue-600 border-blue-200",
  },
  {
    id: "health",
    title: "Healthcare Initiatives",
    description: "Organizing free medical checkup camps, blood donation drives, and distributing essential medicines and hygiene kits.",
    iconName: "HeartPulse",
    colorClass: "from-rose-50 to-rose-100 text-rose-600 border-rose-200",
  },
  {
    id: "env",
    title: "Environmental Protection",
    description: "Conducting tree plantation drives, waste management awareness campaigns, and promoting renewable, green energy alternatives.",
    iconName: "Trees",
    colorClass: "from-emerald-50 to-emerald-100 text-emerald-600 border-emerald-200",
  },
  {
    id: "community",
    title: "Community Development",
    description: "Focusing on sustainable rural livelihood, vocational training programs, and strengthening local infrastructure.",
    iconName: "Users",
    colorClass: "from-sky-50 to-sky-100 text-sky-600 border-sky-200",
  },
];

export const projects: Project[] = [
  {
    id: "proj-seva",
    title: "Project SEVA (Meal & Nutrition Drive)",
    description: "Our flagship food and nutrition distribution program, delivering freshly prepared lunch plates, nutritional fruit juices, midnight meals, and dry ration packages to daily-wage workers, hospital patient caregivers, and families in marginalized communities.",
    image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=800&auto=format&fit=crop",
    impactBadge: "25,000+ Meals Distributed",
    category: "Social Welfare",
  },
  {
    id: "proj-bachpan",
    title: "Project BACHPANSHALA (Underprivileged Education)",
    description: "A continuous grassroot education campaign hosting informal learning circles, essential digital literacy workshops, national holiday celebrations, and donating textbook/stationery kits to children in urban slums to encourage school continuation.",
    image: "https://images.unsplash.com/photo-1540479859555-17af45c78a90?q=80&w=800&auto=format&fit=crop",
    impactBadge: "2,500+ Children Empowered",
    category: "Education",
  },
  {
    id: "proj-vikas",
    title: "Project VIKAS (Youth Careers & Internships)",
    description: "Our certified skill-building and career-focused internship initiative providing college students and graduates nationwide with remote/hybrid programs in data analysis, content creation, social sector operations, and web development.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop",
    impactBadge: "30,000+ Interns Trained",
    category: "Empowerment",
  },
  {
    id: "proj-prakriti",
    title: "Project PRAKRITI (Eco Conservation & Mission Life)",
    description: "Aligning with global 'Mission Life' directives to fight climate change. We conduct native sapling plantation drives in degraded zones, run water-conservation campaigns, and promote household waste recycling systems.",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=600&auto=format&fit=crop",
    impactBadge: "10,000+ Trees Planted",
    category: "Environment",
  },
  {
    id: "proj-jeev",
    title: "Project JEEV (Stray Animal Welfare)",
    description: "Promoting co-existence and animal compassion. Volunteers arrange daily feeding circles for community stray dogs and cats, construct safe water bowls during harsh summers, and coordinate urgent rescue and local veterinary aid.",
    image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=600&auto=format&fit=crop",
    impactBadge: "5,000+ Strays Nourished",
    category: "Social Welfare",
  },
  {
    id: "proj-udaan",
    title: "Project UDAAN (Women Empowerment & Hygiene)",
    description: "Enabling complete self-reliance for rural and semi-urban women. We organize free tailoring, craft-making training, and financial planning classes, alongside distributing menstrual hygiene awareness materials to women's self-help groups.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop",
    impactBadge: "450+ Financially Independent",
    category: "Empowerment",
  },
];

export const stats: Stat[] = [
  { id: "stat-vol", label: "Volunteers Registered", value: 1000, suffix: "+" },
  { id: "stat-ben", label: "Lives Impacted", value: 5000, suffix: "+" },
  { id: "stat-cam", label: "Campaigns Executed", value: 150, suffix: "+" },
  { id: "stat-cit", label: "Cities Reached", value: 25, suffix: "+" },
];

export const galleryItems: GalleryItem[] = [
  {
    id: "gal-jeev-dogs",
    title: "Project JEEV - Stray Dog Feeding Drive",
    category: "Project JEEV",
    image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "gal-seva-night",
    title: "Project SEVA - Midnight Meal Distribution",
    category: "Project SEVA",
    image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "gal-vikas-ration",
    title: "Project VIKAS - Ration and Safety Kit Distribution",
    category: "Project VIKAS",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "gal-seva-hospital",
    title: "Project SEVA - Hospital Patient Care & Food Distribution",
    category: "Project SEVA",
    image: "https://images.unsplash.com/photo-1584515901107-56971be354c8?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "gal-prakriti-plant",
    title: "Project PRAKRITI - Sapling Plantation Initiative",
    category: "Project PRAKRITI",
    image: "https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "gal-bachpan-republic",
    title: "Project BACHPANSHALA - Interactive Play & Outdoor Activities",
    category: "Project BACHPANSHALA",
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "gal-bachpan-study",
    title: "Project BACHPANSHALA - Grassroots Education and Study Circles",
    category: "Project BACHPANSHALA",
    image: "https://images.unsplash.com/photo-1540479859555-17af45c78a90?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "gal-seva-stack",
    title: "Project SEVA - Freshly Prepared Food Packages for Daily Drives",
    category: "Project SEVA",
    image: "https://images.unsplash.com/photo-1541802645635-11f2286a7482?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "gal-seva-juice",
    title: "Project SEVA - Nutritional Refreshments and Juice Distribution",
    category: "Project SEVA",
    image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?q=80&w=800&auto=format&fit=crop",
  },
];

export const benefits: Benefit[] = [
  {
    id: "ben-impact",
    title: "Make a Tangible Impact",
    description: "Directly touch lives and see the difference your time and effort make in improving grassroots communities.",
    iconName: "Gift",
  },
  {
    id: "ben-lead",
    title: "Build Leadership Skills",
    description: "Lead local drives, manage volunteer circles, and orchestrate large-scale awareness and supply programs.",
    iconName: "Sparkles",
  },
  {
    id: "ben-team",
    title: "Learn Dynamic Teamwork",
    description: "Collaborate with passionate individuals from all walks of life, building high-empathy working relationships.",
    iconName: "Briefcase",
  },
  {
    id: "ben-society",
    title: "Help Transform Society",
    description: "Be the driving force for sustainable change, addressing inequalities in health, ecology, and literacy.",
    iconName: "Heart",
  },
  {
    id: "ben-exp",
    title: "Gain Invaluable Experience",
    description: "Receive recognized certificates and build a portfolio of public service that enriches your professional resume.",
    iconName: "FileCheck",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "test-1",
    name: "Aarav Sharma",
    role: "Lead Volunteer, Mumbai",
    quote: "Joining InAmigos Foundation changed my perspective on grassroots service. The dedication of the team to actual, transparent field work is incredible. Helping plant over 500 saplings in my city was a lifetime memory.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop",
    stars: 5,
  },
  {
    id: "test-2",
    name: "Priya Patel",
    role: "Education Mentor, Pune",
    quote: "Teaching underprivileged children through Project Vidya was deeply rewarding. The kids are incredibly bright, they just need structured guidance. InAmigos has built an amazing pathway for people to teach easily.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop",
    stars: 5,
  },
  {
    id: "test-3",
    name: "Rahul Verma",
    role: "Support Campaigner, Delhi",
    quote: "The food distribution and hygiene awareness drives during crisis times were executed with extreme order. I highly recommend volunteering here for anyone looking for authentic, direct community empowerment.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop",
    stars: 5,
  },
];
