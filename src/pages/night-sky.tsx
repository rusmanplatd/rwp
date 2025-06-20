import React from "react";
import { FluidBackground } from "../components/ui/FluidBackground";
import { useTheme } from "../components/ThemeProvider";

export default function NightSky() {
  const { setTheme } = useTheme();
  
  // Force dark theme for night sky
  React.useEffect(() => {
    setTheme("dark");
    // Clean up function to restore previous theme if needed
    return () => {};
  }, [setTheme]);
  
  return (
    <div className="relative w-full h-screen overflow-hidden">
      <FluidBackground starCount={300} />
      
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="bg-black/30 backdrop-blur-md p-8 rounded-lg max-w-2xl text-center">
          <h1 className="text-4xl font-bold text-white mb-4">
            Night Sky Visualization
          </h1>
          <p className="text-white/80 text-lg">
            A realistic night sky with twinkling stars, nebulae, and occasional shooting stars.
            Watch the sky for a while to see shooting stars appear!
          </p>
        </div>
      </div>
    </div>
  );
} 