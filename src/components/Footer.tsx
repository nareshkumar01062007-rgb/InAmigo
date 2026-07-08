import { Instagram, Facebook, Linkedin, Twitter, Mail, Heart, ArrowUp } from "lucide-react";

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLinkClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-slate-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-16">
          
          {/* Logo and brief about */}
          <div className="md:col-span-4 flex flex-col space-y-4">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                handleScrollToTop();
              }}
              className="flex items-center space-x-2 self-start"
            >
              <div className="relative w-10 h-10 flex items-center justify-center bg-gradient-to-tr from-emerald-500 to-blue-500 rounded-xl text-white shadow-sm">
                <Heart className="w-5 h-5 fill-white/10" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-lg leading-none tracking-tight text-slate-800">
                  InAmigos
                </span>
                <span className="font-sans font-medium text-xs leading-none text-emerald-600 tracking-wider uppercase">
                  Foundation
                </span>
              </div>
            </a>
            <p className="font-sans text-sm text-slate-500 leading-relaxed max-w-sm">
              InAmigos Foundation is a registered community-focused non-profit organization striving to improve life outcomes by facilitating education, public health, ecology campaigns, and social welfare support.
            </p>
            {/* Social media icons with premium interactive styling */}
            <div className="flex items-center space-x-3 pt-2">
              {[
                { icon: Instagram, href: "https://www.instagram.com/inamigos?igsh=emhuY3JjYmRzbm45", label: "Instagram", color: "hover:bg-pink-50 hover:text-pink-600" },
                { icon: Facebook, href: "https://www.facebook.com/share/17ry2LpfBw/", label: "Facebook", color: "hover:bg-blue-50 hover:text-blue-600" },
                { icon: Linkedin, href: "https://www.linkedin.com/company/inamigos-foundation/", label: "LinkedIn", color: "hover:bg-sky-50 hover:text-sky-600" },
                { icon: Twitter, href: "https://x.com/InamigosF?s=20", label: "Twitter", color: "hover:bg-slate-50 hover:text-slate-800" },
                { icon: Mail, href: "mailto:support@inamigosfoundation.org.in", label: "Email", color: "hover:bg-emerald-50 hover:text-emerald-600" },
              ].map((social, i) => {
                const Icon = social.icon;
                return (
                  <a
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className={`w-9 h-9 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 transition-all duration-300 ${social.color}`}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick links */}
          <div className="md:col-span-2">
            <h3 className="font-display font-bold text-slate-800 text-sm uppercase tracking-wider mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3 font-sans text-sm font-medium">
              {[
                { name: "About Us", href: "#about" },
                { name: "Our Mission", href: "#mission" },
                { name: "Our Events", href: "#events" },
                { name: "Publications", href: "#blog" },
                { name: "Our Team", href: "#volunteers" },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.href);
                    }}
                    className="text-slate-500 hover:text-emerald-600 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Projects and Campaigns links */}
          <div className="md:col-span-3">
            <h3 className="font-display font-bold text-slate-800 text-sm uppercase tracking-wider mb-5">
              Campaigns
            </h3>
            <ul className="space-y-3 font-sans text-sm font-medium">
              {[
                { name: "Education Support", href: "#projects" },
                { name: "Tree Plantation", href: "#projects" },
                { name: "Food Distribution", href: "#projects" },
                { name: "Sanjeevani Blood Drive", href: "#projects" },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.href);
                    }}
                    className="text-slate-500 hover:text-emerald-600 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-3">
            <h3 className="font-display font-bold text-slate-800 text-sm uppercase tracking-wider mb-5">
              Get in touch
            </h3>
            <address className="not-italic space-y-4 font-sans text-sm text-slate-500">
              <div>
                <p className="font-bold text-slate-800 text-xs uppercase tracking-wider mb-1">Address</p>
                <p className="leading-relaxed">Ward No. 5, Gram Post, Sipat Ujwal Nagar, Bilaspur, Chhattisgarh Pin-Code: 495555</p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-xs uppercase tracking-wider mb-1">Phone</p>
                <p className="hover:text-emerald-600 transition-colors">
                  <a href="tel:+916267309902" className="font-medium">+91 626 730 9902</a>
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-xs uppercase tracking-wider mb-1">Email</p>
                <p className="hover:text-emerald-600 transition-colors">
                  <a href="mailto:support@inamigosfoundation.org.in" className="font-medium">support@inamigosfoundation.org.in</a>
                </p>
              </div>
            </address>
          </div>

        </div>

        {/* Lower footer copyright details */}
        <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-slate-400">
            © {currentYear} InAmigos Foundation. All rights reserved. Registered Indian NGO.
          </p>
          
          <div className="flex items-center space-x-6 text-xs text-slate-400">
            <a href="#" className="hover:text-emerald-600">Privacy Policy</a>
            <a href="#" className="hover:text-emerald-600">Terms of Service</a>
            <button
              onClick={handleScrollToTop}
              className="p-2 rounded-xl bg-slate-50 hover:bg-emerald-50 hover:text-emerald-600 border border-slate-100 transition-colors cursor-pointer flex items-center space-x-1 font-sans font-semibold text-xs"
              aria-label="Back to Top"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
