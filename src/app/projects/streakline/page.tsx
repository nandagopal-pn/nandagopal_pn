
"use client";

import { SideBar } from "@/components/sidebar";
import { TextRandomizerEffect } from "@/components/ui/text-randomizer";
import { handleScrollTo } from "@/lib/utilfunctions";
import { useRouter } from "next/navigation";
import { FaAngleDoubleUp, FaAngleRight } from "react-icons/fa";
import { FaRegClock } from "react-icons/fa6";
import { motion } from "framer-motion";
import { useTailwindBreakpoint } from "@/components/hooks/breakpoint";
import { ThemeChanger } from "@/components/ui/theme-changer";
import { GridBackground } from "@/components/ui/grid-background";
import { AuroraBackground } from "@/components/ui/aurora-bg";
import { ProjectStoryImage } from "@/components/project-story-image";

export default function Streakline() {
  const navigator = useRouter();
  const { orientation } = useTailwindBreakpoint();

  return (
    <div className="flex flex-col items-center w-full h-fit font-light overflow-x-hidden">
      <AuroraBackground />
      <GridBackground />
      <SideBar />
      <ThemeChanger />

      <motion.div
        className="w-full max-w-[850px] p-5 py-25"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {orientation === "landscape" ? (
          <TextRandomizerEffect
            className="text-4xl text-header font-semibold"
            words="Building Streakline: A Habit Tracker"
            delay={40}
          />
        ) : (
          <h1 className="text-4xl font-semibold">
            Building Streakline: A Habit Tracker
          </h1>
        )}

        <div className="flex mt-5 mb-3 text-cfgray text-sm items-center">
          <FaRegClock />
          <span className="ml-2">4 min read</span>
          <span className="ml-auto">Project Overview</span>
        </div>

        <hr className="py-2 text-secondary" />

        <section className="flex flex-col gap-5 text-lg text-cfgray">
          <p>
            Building habits sounds simple. You decide what you want to do,
            make a plan, and try to stay consistent. But keeping track of
            everyday progress can become difficult when everything is managed
            manually.
          </p>

          <p>
            That idea led to <strong>Streakline</strong>, a habit tracking
            application designed to help users organise their daily habits
            and keep track of their completion progress.
          </p>

          <blockquote className="italic">
            &ldquo;Small actions repeated consistently can make a difference.
            Streakline is built around making those actions easier to track.&rdquo;
          </blockquote>
        </section>

        <h2 className="pt-8 pb-5 text-3xl font-semibold">
          The Idea Behind Streakline
        </h2>

        <section className="flex flex-col gap-5 text-lg text-cfgray">
          <p>
            The main goal was to create a simple place where users could
            manage their habits and see what they had completed during the
            day.
          </p>

          <p>
            Rather than making the application unnecessarily complicated,
            the focus was on the core habit-tracking experience: retrieving
            habits, displaying them, and allowing users to mark their daily
            progress.
          </p>
        </section>

        <ProjectStoryImage
          src="/projectsimage/habittrackermain.png"
          alt="Streakline habit tracking dashboard"
          caption="The Streakline dashboard"
        />

        <h2 className="pt-8 pb-5 text-3xl font-semibold">
          Building the Frontend
        </h2>

        <section className="flex flex-col gap-5 text-lg text-cfgray">
          <p>
            The frontend was built using <strong>React</strong>. It provides
            the interface through which users can view their habits and
            interact with their daily completion status.
          </p>

          <p>
            The focus was on connecting the interface to the backend so that
            habit information and completion updates could be handled through
            API requests instead of relying only on temporary frontend state.
          </p>
        </section>

        <ProjectStoryImage
          src="/projectsimage/habittracker3.png"
          alt="Streakline habit and calendar interface"
          caption="Managing habits and daily activities"
        />

        <h2 className="pt-8 pb-5 text-3xl font-semibold">
          Connecting the Backend
        </h2>

        <section className="flex flex-col gap-5 text-lg text-cfgray">
          <p>
            For the backend, I used <strong>Python</strong> with{" "}
            <strong>Django REST Framework</strong>. The API handles the
            application&apos;s habit-related data and provides endpoints for the
            frontend to communicate with.
          </p>

          <p>
            The backend is connected to a <strong>PostgreSQL</strong> database,
            which stores the application&apos;s data.
          </p>

          <p>
            This separation between frontend and backend also made it easier
            to work on the interface and API functionality independently.
          </p>
        </section>

        <ProjectStoryImage
          src="/projectsimage/habittracker4.png"
          alt="Streakline account interface"
          caption="Account interface"
        />

        <h2 className="pt-8 pb-5 text-3xl font-semibold">
          Tracking Daily Progress
        </h2>

        <section className="flex flex-col gap-5 text-lg text-cfgray">
          <p>
            One of the central parts of Streakline is tracking whether a
            habit has been completed on a particular day.
          </p>

          <p>
            The application uses separate frontend functions for its main
            interactions:
          </p>

          <ul className="list-disc space-y-2 ml-6">
            <li className="pl-2">
              <strong>getHabits:</strong> Retrieves the user&apos;s habit data.
            </li>
            <li className="pl-2">
              <strong>getTodayCompletions:</strong> Retrieves completion
              information for the current day.
            </li>
            <li className="pl-2">
              <strong>toggleHabitCompletion:</strong> Updates a habit&apos;s completion status.
            </li>
          </ul>

          <p>
            These operations connect the daily interactions in the frontend
            with the backend API, allowing completion changes to be stored
            and retrieved.
          </p>
        </section>

        <ProjectStoryImage
          src="/projectsimage/habittracker2.png"
          alt="Streakline progress and analytics interface"
          caption="Visualising habit progress"
        />

        <h2 className="pt-8 pb-5 text-3xl font-semibold">
          What I Learned
        </h2>

        <section className="flex flex-col gap-5 text-lg text-cfgray">
          <p>
            Streakline gave me practical experience working with a separate
            React frontend and Django REST backend. It also helped me
            understand how API requests, database records, and frontend
            state work together in a full-stack application.
          </p>

          <p>
            One important part of the process was handling daily completion
            data consistently. A simple interaction, such as marking a
            habit complete, involves more than just changing something on
            the screen — the update also needs to be communicated to the
            backend.
          </p>
        </section>

        <h2 className="pt-8 pb-5 text-3xl font-semibold">
          What&apos;s Next?
        </h2>

        <section className="flex flex-col gap-5 text-lg text-cfgray">
          <p>
            Streakline is an ongoing project. There is room to improve the
            overall experience, refine the existing functionality, and
            expand the application as development continues.
          </p>

          <p>
            For now, the project represents a practical step in learning
            how to build a full-stack application where the frontend,
            backend, and database work together.
          </p>
        </section>

        <div className="flex mt-5 lg:mt-10 text-cfgray">
          <button
            onClick={() => handleScrollTo("")}
            className="flex items-center hover:-translate-y-1 transition duration-300 cursor-pointer animate-pulse hover:text-secondary"
          >
            <FaAngleDoubleUp />
            <span className="ml-2">Back to Top</span>
          </button>

          <button
            onClick={() => navigator.push("/projects/nest-home-builders")}
            className="flex items-center hover:-translate-y-1 transition duration-300 cursor-pointer ml-auto hover:text-secondary"
          >
            <FaAngleRight />
            <span className="ml-2">Next Article</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
