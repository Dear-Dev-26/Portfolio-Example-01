"use client";

import React from "react";
import { cn } from "../../lib/utils";

type CustomGlassFolderProps = {
  icon?: React.ReactNode;
  className?: string;
  colorScheme?: 'primary' | 'secondary' | 'accent' | 'mixed';
  isOpen?: boolean;
};

const CustomGlassFolder: React.FC<CustomGlassFolderProps> = ({ 
  icon, 
  className,
  colorScheme = 'primary',
  isOpen = false
}) => {
  // Define color schemes based on your site's primary, secondary, and accent colors
  const colorClasses = {
    primary: {
      topTab: "bg-primary/30",
      layers: "bg-primary/10",
      frontLayer: "bg-primary/20",
      accent: "bg-primary/30",
    },
    secondary: {
      topTab: "bg-secondary/30",
      layers: "bg-secondary/10",
      frontLayer: "bg-secondary/20",
      accent: "bg-secondary/30",
    },
    accent: {
      topTab: "bg-accent/30",
      layers: "bg-accent/10",
      frontLayer: "bg-accent/20",
      accent: "bg-accent/30",
    },
    mixed: {
      topTab: "bg-gradient-to-br from-primary/30 to-secondary/30",
      layers: "bg-gradient-to-br from-primary/10 to-secondary/10",
      frontLayer: "bg-gradient-to-br from-primary/20 to-secondary/20",
      accent: "bg-gradient-to-br from-primary/30 to-secondary/30",
    }
  };

  const colors = colorClasses[colorScheme];

  // Determine if we should apply open state styles
  const isEffectActive = isOpen;

  return (
    <section
      className={cn(
        "relative group flex flex-col items-center justify-center",
        className
      )}
    >
      <div className="relative w-60 h-40 cursor-pointer origin-bottom [perspective:1500px] z-50">
        {/* Top tab */}
        <div
          className={`${colors.topTab} backdrop-blur-md w-full h-full origin-top rounded-2xl rounded-tl-none 
          ${isEffectActive ? 'shadow-[0_20px_40px_rgba(0,0,0,.2)]' : 'group-hover:shadow-[0_20px_40px_rgba(0,0,0,.2)]'} transition-all ease duration-300 relative 
          after:absolute after:content-[''] after:bottom-[99%] after:left-0 after:w-20 after:h-4 ${colors.accent} after:backdrop-blur-md after:rounded-t-2xl 
          before:absolute before:content-[''] before:-top-[15px] before:left-[75.5px] before:w-4 before:h-4 ${colors.accent} before:backdrop-blur-md before:[clip-path:polygon(0_35%,0%_100%,50%_100%);]`}
        ></div>

        {/* Folder layers */}
        <div className={`absolute inset-1 ${colors.layers} backdrop-blur-md rounded-2xl transition-all ease duration-300 origin-bottom select-none ${isEffectActive ? '[transform:rotateX(-20deg)]' : 'group-hover:[transform:rotateX(-20deg)]'}`}></div>
        <div className={`absolute inset-1 ${colors.layers} backdrop-blur-md rounded-2xl transition-all ease duration-300 origin-bottom ${isEffectActive ? '[transform:rotateX(-30deg)]' : 'group-hover:[transform:rotateX(-30deg)]'}`}></div>
        <div className={`absolute inset-1 ${colors.layers} backdrop-blur-md rounded-2xl transition-all ease duration-300 origin-bottom ${isEffectActive ? '[transform:rotateX(-38deg)]' : 'group-hover:[transform:rotateX(-38deg)]'}`}></div>

        {/* Front folder layer with icon */}
        <div
          className={`absolute bottom-0 ${colors.frontLayer} backdrop-blur-md w-full h-[156px] rounded-2xl rounded-tr-none 
          after:absolute after:content-[''] after:bottom-[99%] after:right-0 after:w-[146px] after:h-[16px] ${colors.frontLayer} after:backdrop-blur-md after:rounded-t-2xl 
          before:absolute before:content-[''] before:-top-[10px] before:right-[142px] before:size-3 ${colors.frontLayer} before:backdrop-blur-md before:[clip-path:polygon(100%_14%,50%_100%,100%_100%);] 
          transition-all ease duration-300 origin-bottom flex items-center justify-center 
          ${isEffectActive ? 'shadow-[inset_0_20px_40px_rgba(100,149,237,0.4),inset_0_-20px_40px_rgba(65,105,225,0.3)] [transform:rotateX(-46deg)_translateY(1px)]' : 'group-hover:shadow-[inset_0_20px_40px_rgba(100,149,237,0.4),inset_0_-20px_40px_rgba(65,105,225,0.3)] group-hover:[transform:rotateX(-46deg)_translateY(1px)]'}`}
        >
          <div className="text-foreground text-4xl">{icon}</div>
        </div>
      </div>
    </section>
  );
};

export default CustomGlassFolder;