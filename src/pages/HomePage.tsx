import React from "react";
import Portfolio from "../components/Portfolio";
import { Header } from "../components/Header";
import RecentPosts from "../components/blog/RecentPosts";

export function HomePage() {
  return (
    <>
      <Header />
      <Portfolio />
      <RecentPosts />
    </>
  );
}

export default HomePage; 