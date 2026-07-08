import React, { useState } from "react";
import { 
  Heart, 
  BookOpen, 
  Utensils, 
  Users, 
  Leaf, 
  Briefcase, 
  Award, 
  Sparkles, 
  Image as ImageIcon 
} from "lucide-react";

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  referrerPolicy?: React.HTMLAttributeReferrerPolicy;
  category?: string;
  fallbackText?: string;
}

export default function SafeImage({
  src,
  alt,
  className = "",
  referrerPolicy = "no-referrer",
  category = "",
  fallbackText = ""
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    // Determine gradient and icon based on category or alt text keywords
    const lowerCategory = (category || alt || "").toLowerCase();
    
    let gradient = "from-emerald-500 to-blue-500";
    let IconComponent = ImageIcon;
    let label = category || fallbackText || "InAmigos Initiative";

    if (lowerCategory.includes("seva") || lowerCategory.includes("welfare") || lowerCategory.includes("food") || lowerCategory.includes("nutrition") || lowerCategory.includes("meal")) {
      gradient = "from-amber-500 to-rose-500";
      IconComponent = Utensils;
      label = "Project SEVA";
    } else if (lowerCategory.includes("bachpansha") || lowerCategory.includes("education") || lowerCategory.includes("child") || lowerCategory.includes("study")) {
      gradient = "from-blue-600 to-indigo-600";
      IconComponent = BookOpen;
      label = "Project BACHPANSHALA";
    } else if (lowerCategory.includes("prakriti") || lowerCategory.includes("environment") || lowerCategory.includes("eco") || lowerCategory.includes("tree") || lowerCategory.includes("plant") || lowerCategory.includes("water")) {
      gradient = "from-emerald-500 to-teal-600";
      IconComponent = Leaf;
      label = "Project PRAKRITI";
    } else if (lowerCategory.includes("jeev") || lowerCategory.includes("animal") || lowerCategory.includes("stray") || lowerCategory.includes("dog")) {
      gradient = "from-pink-500 to-rose-600";
      IconComponent = Heart;
      label = "Project JEEV";
    } else if (lowerCategory.includes("udaan") || lowerCategory.includes("women") || lowerCategory.includes("gender")) {
      gradient = "from-purple-600 to-pink-600";
      IconComponent = Users;
      label = "Project UDAAN";
    } else if (lowerCategory.includes("vikas") || lowerCategory.includes("intern") || lowerCategory.includes("skill") || lowerCategory.includes("career")) {
      gradient = "from-sky-500 to-blue-600";
      IconComponent = Briefcase;
      label = "Project VIKAS";
    } else if (lowerCategory.includes("volunteer") || lowerCategory.includes("team") || lowerCategory.includes("member")) {
      gradient = "from-slate-700 to-slate-900";
      IconComponent = Award;
      label = "Team InAmigos";
    }

    return (
      <div className={`relative flex flex-col items-center justify-center bg-gradient-to-br ${gradient} text-white p-6 ${className}`}>
        {/* Abstract background pattern for depth */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
        
        <IconComponent className="w-12 h-12 mb-3 stroke-[1.5] animate-pulse" />
        <span className="font-display font-bold text-sm tracking-wide uppercase text-white/90 text-center px-4">
          {label}
        </span>
        <span className="font-sans text-[10px] text-white/70 mt-1 uppercase tracking-widest font-semibold">
          Active Drive
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      referrerPolicy={referrerPolicy}
      onError={() => {
        console.warn(`SafeImage: Failed to load ${src}. Rendering custom CSS gradient placeholder.`);
        setHasError(true);
      }}
    />
  );
}
