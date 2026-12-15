'use client';
import type { TechStack } from "@/components/interface/types";
import React, { useEffect } from "react";
import { Spotlight } from "@/components/ui/spotlight";
import { SideBar } from "@/components/sidebar";
import { handleScrollTo } from "@/lib/utilfunctions";
import { Project } from "@/components/project";
import { Experience } from "@/components/experience";
import { ContactSection } from "@/components/contact";
import { HomeSection } from "@/components/home";
import { ViewCVButton } from "@/components/ui/curriculum-vitae";
import { SocialMediaLinks } from "@/components/ui/social-media";
import { useTailwindBreakpoint } from "@/components/hooks/breakpoint";
import { FaAnglesDown } from "react-icons/fa6";
import { ThemeChanger } from "@/components/ui/theme-changer";
import { useTheme } from "@/components/context/theme-context";
import { GridBackground } from "@/components/ui/grid-background";
import { AuroraBackground } from "@/components/ui/aurora-bg";


type PortfolioProject = {
  title: string;
  description: string;
  imageUrl: string;
  logo: string;
  number: number;
  techstacks: TechStack[];
  project_story_path: string;
};

const projects: PortfolioProject[] = [
  {
    title: "ResQDock",
    description:
      "A disaster relief coordination platform connecting shelters, NGOs, donors, and volunteers. Includes shelter capacity management, campaigns, donation workflows, and inventory tracking.",
    imageUrl: "/projectsimage/resqdockmain.png",
    logo: "/project-placeholder.svg",
    number: 1,
    techstacks: [
      "Python",
      "Django",
      "Django REST Framework",
      "HTML",
      "CSS",
      "MySQL",
    ],
    project_story_path: "/projects/resqdock",
  },
  {
    title: "Streakline",
    description:
      "A habit tracking application that helps users manage daily habits and track their completion progress through an interactive interface.",
    imageUrl: "/projectsimage/habittrackermain.png",
    logo: "/project-placeholder.svg",
    number: 2,
    techstacks: [
      "React",
      "JavaScript",
      "Django",
      "Django REST Framework",
      "PostgreSQL",
    ],
    project_story_path: "/projects/streakline",
  },
  {
    title: "Nest Home Builders",
    description:
      "A website developed for a construction client, featuring project showcases, company information, media sections, and enquiry functionality.",
    imageUrl: "/projectsimage/nesthomesmain.png",
    logo: "/project-placeholder.svg",
    number: 3,
    techstacks: [
      "React",
      "JavaScript",
      "Django REST Framework",
      "PostgreSQL",
      "Three.js",
      "Vite",
    ],
    project_story_path: "/projects/nest-home-builders",
  },
  {
    title: "TaskFlow Manager",
    description:
      "An authenticated task management application featuring personal workspaces, scheduled tasks, task categories, and consistency tracking through a streak system.",
    imageUrl: "/projectsimage/taskflowmain.png",
    logo: "/project-placeholder.svg",
    number: 4,
    techstacks: [
      "React",
      "Vite",
      "Python",
      "Django",
      "Django REST Framework",
      "MySQL",
    ],
    project_story_path: "/projects/taskflow-manager",
  },
];

function Home() {
  const [scrollIconOpacity, setScrollIconOpacity] = React.useState(0);
  const handleScroll = () => {
    setScrollIconOpacity(80 - window.scrollY);
  };

  const { breakpoint } = useTailwindBreakpoint();
  const { isDarkMode } = useTheme();

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <main className="w-full min-h-screen overflow-hidden">
      {/* {
        isDarkMode ? <Spotlight height={breakpoint == 'xs' ? 850 : breakpoint == 'md' ? 1000 : breakpoint == 'lg' ? 1200 : 1380} />
        : <Spotlight height={breakpoint == 'xs' ? 850 : breakpoint == 'md' ? 1000 : breakpoint == 'lg' ? 1200 : 1380}
        gradientFirst = "radial-gradient(68.54% 68.72% at 60.02% 31.46%, hsla(30, 50%, 70%, .08) 0, hsla(30, 45%, 50%, .02) 50%, hsla(30, 40%, 35%, 0) 80%)"
        gradientSecond = "radial-gradient(50% 50% at 50% 60%, hsla(30, 55%, 75%, .06) 0, hsla(30, 45%, 45%, .02) 80%, transparent 100%)"
        gradientThird = "radial-gradient(50% 50% at 50% 60%, hsla(30, 50%, 70%, .04) 0, hsla(30, 40%, 35%, .02) 80%, transparent 100%)" />
      } */}
      <AuroraBackground />
      <GridBackground />
      <SocialMediaLinks />
      <ViewCVButton />
      <ThemeChanger />
      <SideBar />
      {scrollIconOpacity > 0 && (
        <div className="fixed flex flex-col justify-end items-center bottom-[50px] left-0 right-0 space-y-3 transition duration-200 z-999 text-header" style={{ opacity: scrollIconOpacity / 100 }}>
          <div className="select-none text-xs">Scroll</div>
          <FaAnglesDown
            className="animate-pulse transition text-2xl cursor-pointer"
            onClick={(e) => {
              e.preventDefault();
              handleScrollTo("#project1");
            }}
          />
        </div>
      )}
      <HomeSection />

      {projects.map((project) => (
        <Project
          key={project.number}
          {...project}
          breakpoint={breakpoint}
        />
      ))}

      <Experience />
      <ContactSection />
    </main>
  );
}

export default Home;
