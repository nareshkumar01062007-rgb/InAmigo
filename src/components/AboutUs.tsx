import { 
  Award, 
  ShieldCheck, 
  Check, 
  Heart, 
  BookOpen, 
  Utensils, 
  Users, 
  Leaf, 
  Briefcase, 
  Calendar, 
  MapPin, 
  UserCheck 
} from "lucide-react";
import { motion } from "motion/react";

export default function AboutUs() {
  const credentials = [
    {
      title: "Registered under Section 8",
      description: "Licensed by the Central Government",
    },
    {
      title: "80G & 12A Certified",
      description: "Ensuring transparency, accountability, and tax exemptions for donors",
    },
    {
      title: "CSR-1 Registered",
      description: "Eligible for corporate CSR partnerships",
    },
    {
      title: "NITI Aayog Registered",
      description: "Aligning with national development goals",
    },
    {
      title: "IAF ISO 9001:2015 Certified",
      description: "Committed to maintaining high-quality standards",
    },
  ];

  const initiatives = [
    {
      id: "seva",
      title: "Project SEVA",
      description: "Over 50,000+ meals and clothing distributed to the underprivileged.",
      icon: Utensils,
      color: "border-amber-100 bg-amber-50/40 text-amber-600 shadow-amber-100/10",
    },
    {
      id: "bachpanshala",
      title: "Project BACHPANSHALA",
      description: "Bridging educational gaps by training underprivileged children in basic digital literacy, life skills, and school education support.",
      icon: BookOpen,
      color: "border-blue-100 bg-blue-50/40 text-blue-600 shadow-blue-100/10",
    },
    {
      id: "jeev",
      title: "Project JEEV",
      description: "Dedicated to animal welfare, feeding 50+ stray animals daily through our volunteer network.",
      icon: Heart,
      color: "border-rose-100 bg-rose-50/40 text-rose-600 shadow-rose-100/10",
    },
    {
      id: "udaan",
      title: "Project UDAAN",
      description: "Empowering women by collaborating with self-help groups in rural areas, promoting financial independence, skill development, and menstrual hygiene awareness.",
      icon: Users,
      color: "border-purple-100 bg-purple-50/40 text-purple-600 shadow-purple-100/10",
    },
    {
      id: "prakriti",
      title: "Project PRAKRITI",
      description: "Advocating for sustainability and environmental conservation by planting 20,000+ saplings and supporting eco-friendly agriculture.",
      icon: Leaf,
      color: "border-emerald-100 bg-emerald-50/40 text-emerald-600 shadow-emerald-100/10",
    },
    {
      id: "vikas",
      title: "Project VIKAS",
      description: "Facilitating employment and skill development through internships in various fields, having trained 30,000+ interns in the last four years in data operations, finance, research, content writing, digital marketing, social work, and more.",
      icon: Briefcase,
      color: "border-sky-100 bg-sky-50/40 text-sky-600 shadow-sky-100/10",
    },
  ];

  return (
    <section id="about" className="py-24 bg-white relative scroll-mt-12 overflow-hidden">
      {/* Decorative ambient background elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-50/30 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-50/30 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* About Section Header & Story */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-20">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center space-x-2 bg-emerald-50 border border-emerald-100 px-4 py-1.5 rounded-full mb-6">
              <Heart className="w-4 h-4 text-emerald-600 fill-emerald-50" />
              <span className="font-sans font-bold text-xs text-emerald-800 uppercase tracking-wider">
                Who We Are
              </span>
            </div>
            <h2 className="font-display font-black text-4xl sm:text-5xl text-slate-900 tracking-tighter leading-[1.1] mb-6">
              About Us - InAmigos Foundation
            </h2>
            <div className="space-y-6 text-slate-600 font-sans text-base sm:text-lg leading-relaxed">
              <p>
                <strong>InAmigos Foundation</strong>, founded on <strong>September 23, 2020</strong>, by <strong>Mr. Govind Shukla (Founder & CEO)</strong>, is a Section 8 registered non-profit organization committed to creating lasting social impact.
              </p>
              <p>
                With its base in <strong>Chhattisgarh</strong>, the foundation operates across India, addressing critical societal issues through a network of dedicated professionals and volunteers.
              </p>
              <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-y-4 gap-x-6">
                <div className="flex items-center space-x-2 text-sm text-slate-500">
                  <Calendar className="w-4 h-4 text-emerald-600" />
                  <span>Founded Sept 23, 2020</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-slate-500">
                  <MapPin className="w-4 h-4 text-emerald-600" />
                  <span>Base: Chhattisgarh, India</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-slate-500">
                  <UserCheck className="w-4 h-4 text-emerald-600" />
                  <span>Founder & CEO: Mr. Govind Shukla</span>
                </div>
              </div>
            </div>
          </div>

          {/* Credentials Column */}
          <div className="lg:col-span-6 bg-slate-50/50 rounded-[32px] p-8 border border-slate-100/80 shadow-sm relative">
            <div className="absolute top-4 right-4 text-slate-200/50 pointer-events-none">
              <Award className="w-24 h-24 stroke-[1]" />
            </div>
            <h3 className="font-display font-bold text-2xl text-slate-900 mb-6 flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-emerald-600" />
              Our Credentials & Recognitions
            </h3>
            <div className="space-y-5 relative z-10">
              {credentials.map((cred, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="flex items-start gap-3"
                >
                  <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-slate-800 text-sm sm:text-base">
                      {cred.title}
                    </h4>
                    <p className="font-sans text-slate-500 text-xs sm:text-sm mt-0.5">
                      {cred.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Initiatives & Impact Grid */}
        <div>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h3 className="font-display font-black text-3xl sm:text-4xl text-slate-900 tracking-tighter mb-4">
              Our Key Initiatives & Impact
            </h3>
            <p className="font-sans text-slate-500 text-sm sm:text-base">
              Explore our core grassroots initiatives dedicated to educational excellence, ecological stability, and socio-economic empowerment across India.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {initiatives.map((initiative, idx) => {
              const Icon = initiative.icon;
              return (
                <motion.div
                  key={initiative.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className={`p-8 rounded-[32px] border shadow-sm flex flex-col justify-between transition-all hover:shadow-lg hover:-translate-y-1 duration-300 ${initiative.color}`}
                >
                  <div>
                    <div className="p-3.5 bg-white rounded-2xl shadow-sm border border-slate-100 flex-shrink-0 w-12 h-12 flex items-center justify-center mb-6">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h4 className="font-display font-bold text-xl text-slate-800 mb-3">
                      {initiative.title}
                    </h4>
                    <p className="font-sans text-slate-600 text-sm sm:text-base leading-relaxed">
                      {initiative.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Closing Footer of About Us Section */}
        <div className="mt-16 text-center max-w-3xl mx-auto">
          <p className="font-sans text-slate-500 text-sm italic">
            At InAmigos Foundation, we believe in the power of collective action. Our transparent operations and strong partnerships enable us to address critical challenges and build a sustainable future together.
          </p>
        </div>

      </div>
    </section>
  );
}
