import React from "react";
import Portfolio from "../components/Portfolio";
import RecentPosts from "../components/blog/RecentPosts";

export function HomePage() {
  return (
    <>
      <Portfolio />
      <RecentPosts />
    </>
  );
}

export default HomePage; 