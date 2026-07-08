/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import AboutUs from "./components/AboutUs";
import Mission from "./components/Mission";
import Projects from "./components/Projects";
import SocialImpact from "./components/SocialImpact";
import Gallery from "./components/Gallery";
import Events from "./components/Events";
import Blog from "./components/Blog";
import WhyVolunteer from "./components/WhyVolunteer";
import Testimonials from "./components/Testimonials";
import CallToAction from "./components/CallToAction";
import Footer from "./components/Footer";
import JoinModal from "./components/JoinModal";
import SupportModal from "./components/SupportModal";

export default function App() {
  const [isJoinOpen, setIsJoinOpen] = useState(false);
  const [isSupportOpen, setIsSupportOpen] = useState(false);

  const handleLearnMore = () => {
    const element = document.querySelector("#about");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen bg-white overflow-x-hidden antialiased select-none selection:bg-emerald-500 selection:text-white">
      {/* Navigation Header */}
      <Header onJoinClick={() => setIsJoinOpen(true)} />

      {/* Hero Block */}
      <Hero 
        onJoinClick={() => setIsJoinOpen(true)} 
        onLearnMoreClick={handleLearnMore} 
      />

      {/* About Us Narrative & Cards */}
      <AboutUs />

      {/* Core Pillar Mission Cards */}
      <Mission />

      {/* Filterable Campaign Projects */}
      <Projects />

      {/* Numerical Animated Social Impact */}
      <SocialImpact />

      {/* Fully Interactive Zoom Gallery */}
      <Gallery />

      {/* Events Conducted Section */}
      <Events />

      {/* Publications / Blog Section */}
      <Blog />

      {/* Career & Mental Benefit Grid */}
      <WhyVolunteer />

      {/* Feedbacks Grid */}
      <Testimonials />

      {/* Double Call to Action Panel */}
      <CallToAction 
        onJoinClick={() => setIsJoinOpen(true)}
        onSupportClick={() => setIsSupportOpen(true)}
      />

      {/* Footer Navigation & Socials */}
      <Footer />

      {/* Dynamic Popups */}
      <JoinModal 
        isOpen={isJoinOpen} 
        onClose={() => setIsJoinOpen(false)} 
      />
      <SupportModal 
        isOpen={isSupportOpen} 
        onClose={() => setIsSupportOpen(false)} 
      />
    </div>
  );
}
