"use client";
import { ThemeProvider } from "next-themes";

const HeroUiTheming = ({ children }) => {
  return (
    <ThemeProvider attribute="class" defaultTheme="light">
      {children}
    </ThemeProvider>
  );
};

export default HeroUiTheming;
