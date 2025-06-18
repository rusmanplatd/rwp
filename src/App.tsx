import React from "react";
import Portfolio from "./components/Portfolio";
import { Header } from "./components/Header";
import { ThemeProvider } from "./components/ThemeProvider";

function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="portfolio-theme">
      <div className="bg-white dark:bg-gray-900 min-h-screen text-gray-900 dark:text-gray-100">
        <Header />
        <Portfolio />
      </div>
    </ThemeProvider>
  );
}

export default App;
