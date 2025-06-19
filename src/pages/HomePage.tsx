import React from "react";
import Portfolio from "../components/Portfolio";
import Services from "../components/Services";
import RecentPosts from "../components/blog/RecentPosts";

export function HomePage() {
  
  return (
    <>
      <Portfolio />
      <Services />
      <RecentPosts />
    </>
  );
}

export default HomePage; 