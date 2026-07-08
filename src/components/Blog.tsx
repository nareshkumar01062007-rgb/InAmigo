import React, { useState } from "react";
import { Calendar, Eye, MessageSquare, ChevronRight, X, Heart, Search, BookOpen, Clock, Tag } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import SafeImage from "./SafeImage";

interface BlogPost {
  id: string;
  title: string;
  date: string;
  views: number;
  comments: number;
  category: string;
  image: string;
  excerpt: string;
  fullText: string;
}

export default function Blog() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [appreciatedPosts, setAppreciatedPosts] = useState<Record<string, boolean>>({});

  const blogPosts: BlogPost[] = [
    {
      id: "blog-seva",
      title: "Project SEVA: Fueling Underprivileged Communities with Nutrition and Care",
      date: "15 Feb 2025",
      views: 12435,
      comments: 0,
      category: "Social Change",
      image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=800&auto=format&fit=crop",
      excerpt: "Project SEVA is our flagship nutrition initiative addressing hunger across marginalized communities by serving healthy meals and fresh fruit juices.",
      fullText: "Project SEVA (Social Endeavors for Vulnerable Advancement) is our flagship nutrition initiative addressing hunger across marginalized Indian communities. Operating under strict hygiene standards, our dedicated volunteer teams cook, package, and distribute freshly prepared lunch plates, nutritional fruit juices, midnight meals, and dry ration kits directly to daily-wage workers, hospital patient caretakers, and underprivileged families. By tackling malnutrition and severe food insecurity, Project SEVA is fostering a healthier, more compassionate society.",
    },
    {
      id: "blog-mission-life",
      title: "Mission Life: Great Vision",
      date: "30 Jan 2025",
      views: 2692,
      comments: 0,
      category: "Environment",
      image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=800&auto=format&fit=crop",
      excerpt: "Mission Life (Lifestyle For Environment) is an initiative to promote sustainable living and combat climate change. It advocates for mindful resource utilization.",
      fullText: "Mission Life (Lifestyle For Environment) is an initiative to promote sustainable living and combat climate change. It was introduced with the core vision of shifting human behaviors from mindless consumption to mindful utilization. At InAmigos Foundation, Project PRAKRITI aligns completely with Mission Life by educating households on plastic waste reduction, water conservation techniques, and zero-chemical local urban farming. Our goal is to convert climate awareness into practical daily habits, starting with small individual steps that lead to massive environmental transformation.",
    },
    {
      id: "blog-udaan",
      title: "Udaan: Where Women Rise",
      date: "30 Jan 2025",
      views: 16566,
      comments: 0,
      category: "Women Empowerment",
      image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop",
      excerpt: "Project Udaan is an empowerment initiative transforming the lives of women across India by providing essential skill sets and resources.",
      fullText: "Project Udaan is an empowerment initiative transforming the lives of women across India by providing skills, resources, and menstrual hygiene awareness. Working directly with self-help groups (SHGs) in rural and peri-urban communities, we facilitate professional training in tailoring, organic craft making, and basic financial planning. By enabling financial independence, Project Udaan breaks systematic poverty cycles and gives women a platform to voice, decide, and lead their families confidently.",
    },
    {
      id: "blog-vikas",
      title: "Project Vikas: Transforming Careers, One Internship At A Time",
      date: "01 Mar 2025",
      views: 6715,
      comments: 0,
      category: "Education & Skill Development",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop",
      excerpt: "For the past four years, InAmigos Foundation has been committed to empowering young minds and shaping future professionals.",
      fullText: "For the past four years, InAmigos Foundation has been committed to empowering young minds. Project VIKAS acts as a launchpad for thousands of college students and fresh graduates nationwide. Offering specialized internships in data analysis, finance, digital marketing, content writing, and community social work, we bridge academic concepts with corporate execution. With over 30,000+ interns trained and certified, Project VIKAS is establishing a highly skilled workforce ready to contribute to India's dynamic digital economy.",
    },
    {
      id: "blog-bachpanshal",
      title: "BachpanShala: Shaping Dreams",
      date: "30 Jan 2025",
      views: 8599,
      comments: 0,
      category: "Child Education",
      image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=800&auto=format&fit=crop",
      excerpt: "Discover how BachpanShala, an initiative by InAmigos Foundation, is transforming the lives of underprivileged children.",
      fullText: "Discover how BachpanShala, an initiative by InAmigos Foundation, is transforming the lives of underprivileged children by providing continuous educational support and basic digital literacy. By running informal study circles in slum localities, we fill academic gaps for children attending municipal schools. Through computer workshops, soft skills training, and regular interactive learning drives, we empower children with confidence, paving a reliable path for school continuation and professional aspirations.",
    },
    {
      id: "blog-transforming-lives",
      title: "InAmigos Foundation: Transforming Lives",
      date: "30 Jan 2025",
      views: 4065,
      comments: 0,
      category: "Social Change",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop",
      excerpt: "Discover how the InAmigos Foundation, through its core programs, is driving grassroot level social change and building a compassionate society.",
      fullText: "Discover how the InAmigos Foundation, through its five core programs, is driving social change and building a compassionate nation. Starting in 2020, our collaborative ecosystem brings together professionals, ground teams, and local donors. By addressing nutrition, secondary education, animal welfare, and women-led rural cooperatives simultaneously, we create integrated community loops where beneficiaries of one project become helpers for another, sustaining growth organically.",
    },
    {
      id: "blog-save-water",
      title: "Save Water, Save Life: A Vital Call",
      date: "30 Jan 2025",
      views: 3879,
      comments: 0,
      category: "Environment",
      image: "https://images.unsplash.com/photo-1468421870903-4df1664ac249?q=80&w=800&auto=format&fit=crop",
      excerpt: "Water is life. Despite covering 70% of the Earth's surface, less than 1% of water is accessible and safe for human consumption.",
      fullText: "Water is life. Despite covering 70% of the Earth's surface, less than 1% of water is accessible and safe for human consumption. This blog calls for structural reforms in home rainwater harvesting and local pond rejuvenation. InAmigos Foundation works with village panchayats to repair traditional stepwells and conducts urban household campaigns to eliminate flowing pipe wastes. Every single drop saved guarantees security for the upcoming generation.",
    },
    {
      id: "blog-healthy-lifestyle",
      title: "Adopt a Healthy Lifestyle: Actions",
      date: "30 Jan 2025",
      views: 1436,
      comments: 0,
      category: "Well-being",
      image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=800&auto=format&fit=crop",
      excerpt: "Discover the importance of a healthy lifestyle and simple, actionable steps to achieve holistic well-being for your body.",
      fullText: "Discover the importance of a healthy lifestyle and simple, actionable steps to achieve holistic well-being for your body and mind. Health is not merely the absence of disease; it is the presence of physical fitness, mental peace, and social connection. Through our workshops on physical yoga, breathing routines, and pure organic diets, we inspire individuals to make daily active choices that promote cellular renewal and calm modern stress patterns.",
    },
  ];

  const categories = ["All", "Environment", "Women Empowerment", "Education & Skill Development", "Child Education", "Social Change", "Well-being"];

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === "All" || post.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section id="blog" className="py-24 bg-white scroll-mt-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center space-x-2 bg-emerald-50 border border-emerald-100 px-4 py-1.5 rounded-full mb-6">
              <BookOpen className="w-4 h-4 text-emerald-600" />
              <span className="font-sans font-bold text-xs text-emerald-800 uppercase tracking-wider">
                Insights & Updates
              </span>
            </div>
            <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-slate-900 tracking-tight leading-tight">
              Our Publication Hub
            </h2>
            <p className="font-sans text-slate-500 text-sm sm:text-base mt-4">
              Explore informative columns, structural campaign reports, and insights written by our volunteers on sustainability, education, and community reform.
            </p>
          </div>

          {/* Real-time Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4.5 h-4.5" />
            <input
              type="text"
              placeholder="Search publications..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white outline-none rounded-xl text-sm font-sans transition-all text-slate-800"
            />
          </div>
        </div>

        {/* Categories Pills */}
        <div className="flex flex-wrap gap-2 mb-12 pb-2 overflow-x-auto scrollbar-thin">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-sans font-semibold whitespace-nowrap transition-all duration-200 border cursor-pointer ${
                activeCategory === cat
                  ? "bg-slate-900 border-slate-900 text-white shadow-sm"
                  : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid of Posts */}
        {filteredPosts.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, idx) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col group h-full"
              >
                {/* Post Image & category overlay */}
                <div className="relative aspect-[16/10] bg-slate-50 overflow-hidden">
                  <SafeImage
                    src={post.image}
                    alt={post.title}
                    category={post.category}
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Category Tag */}
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm border border-slate-100 text-slate-800 font-sans font-bold text-xs px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-sm">
                    <Tag className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{post.category}</span>
                  </div>
                </div>

                {/* Info & Metadata */}
                <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between">
                  <div>
                    {/* Metrics: Date, comments, views matching screenshot perfectly */}
                    <div className="flex items-center space-x-4 text-xs font-sans text-slate-400 mb-4 flex-wrap gap-y-2">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MessageSquare className="w-3.5 h-3.5 text-slate-400" />
                        <span>{post.comments} Comments</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Eye className="w-3.5 h-3.5 text-slate-400" />
                        <span>{post.views} Views</span>
                      </div>
                    </div>

                    <h3 className="font-sans font-black text-xl text-slate-900 tracking-tight leading-snug group-hover:text-emerald-600 transition-colors duration-200 mb-3 line-clamp-2">
                      {post.title}
                    </h3>

                    <p className="font-sans text-slate-500 text-sm leading-relaxed mb-6 line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  {/* Read More Action */}
                  <div>
                    <button
                      onClick={() => setSelectedPost(post)}
                      className="font-sans font-bold text-sm text-[#00c88f] hover:text-[#009b6e] transition-colors flex items-center space-x-1.5 cursor-pointer"
                    >
                      <span>read more</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-slate-50/50 rounded-3xl border border-dashed border-slate-200">
            <p className="font-sans text-slate-400 text-base">
              No articles found matching "{searchTerm}" under "{activeCategory}".
            </p>
          </div>
        )}

      </div>

      {/* Slide-over or Modal view for reading the blog post fully */}
      <AnimatePresence>
        {selectedPost && (
          <div className="fixed inset-0 z-55 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white rounded-[32px] w-full max-w-2xl overflow-hidden shadow-2xl border border-slate-100 relative max-h-[90vh] flex flex-col"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedPost(null)}
                className="absolute top-4 right-4 p-2 bg-slate-900/80 text-white rounded-full hover:bg-black transition-colors z-20"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Banner */}
              <div className="relative h-48 sm:h-56 bg-slate-100 flex-shrink-0">
                <SafeImage
                  src={selectedPost.image}
                  alt={selectedPost.title}
                  category={selectedPost.category}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/25 to-transparent" />
                
                {/* Category absolute */}
                <div className="absolute bottom-4 left-6 bg-emerald-500 text-white font-sans font-bold text-xs px-3.5 py-1 rounded-full uppercase tracking-wider">
                  {selectedPost.category}
                </div>
              </div>

              {/* Scrollable Content Area */}
              <div className="p-6 sm:p-8 overflow-y-auto">
                <div className="flex items-center space-x-4 text-xs font-sans text-slate-400 mb-3">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{selectedPost.date}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Eye className="w-3.5 h-3.5" />
                    <span>{selectedPost.views + 1} Views</span>
                  </div>
                </div>

                <h3 className="font-display font-black text-2xl sm:text-3xl text-slate-900 tracking-tight leading-tight mb-6">
                  {selectedPost.title}
                </h3>

                <div className="prose prose-slate max-w-none">
                  <p className="font-sans text-slate-600 text-base sm:text-lg leading-relaxed mb-6 font-semibold border-l-4 border-emerald-500 pl-4">
                    {selectedPost.excerpt}
                  </p>
                  <p className="font-sans text-slate-600 text-sm sm:text-base leading-relaxed whitespace-pre-wrap">
                    {selectedPost.fullText}
                  </p>
                </div>

                {/* Appreciation Footer inside Post */}
                <div className="border-t border-slate-100 mt-8 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <span className="font-sans text-slate-400 text-xs">
                    Published by InAmigos Foundation Editorial Team
                  </span>
                  <div className="flex items-center space-x-3 self-end sm:self-auto">
                    {appreciatedPosts[selectedPost.id] && (
                      <motion.span 
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="font-sans text-xs text-emerald-600 font-semibold"
                      >
                        Thank you for appreciating!
                      </motion.span>
                    )}
                    <button 
                      onClick={() => {
                        setAppreciatedPosts(prev => ({ ...prev, [selectedPost.id]: !prev[selectedPost.id] }));
                      }}
                      className={`flex items-center space-x-1.5 text-xs font-bold px-3.5 py-1.5 rounded-full border transition-all cursor-pointer ${
                        appreciatedPosts[selectedPost.id]
                          ? "text-white bg-rose-500 border-rose-500 shadow-md shadow-rose-500/15"
                          : "text-rose-500 hover:text-rose-600 bg-rose-50 border-rose-100"
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${appreciatedPosts[selectedPost.id] ? "fill-white text-white" : "fill-rose-500 text-rose-500"}`} />
                      <span>{appreciatedPosts[selectedPost.id] ? "Appreciated" : "Appreciate"}</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
