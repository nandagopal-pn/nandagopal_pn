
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

export default function TaskFlowManager() {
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
            words="TaskFlow Manager: From Tasks to Consistency"
            delay={40}
          />
        ) : (
          <h1 className="text-4xl font-semibold">
            TaskFlow Manager: From Tasks to Consistency
          </h1>
        )}

        <div className="flex mt-5 mb-3 text-cfgray text-sm items-center">
          <FaRegClock />
          <span className="ml-2">4 min read</span>
          <span className="ml-auto">In Development</span>
        </div>

        <hr className="py-2 text-secondary" />

        <section className="flex flex-col gap-5 text-lg text-cfgray">
          <p>
            Managing tasks is not just about writing down what needs to be
            done. It is also about staying consistent, keeping track of
            progress, and building habits over time.
          </p>
          <p>
            That idea led to <strong>TaskFlow Manager</strong>, a personal
            task management application designed to bring task organisation
            and consistency tracking into one workspace.
          </p>
          <p>
            The application is being developed with a React frontend and a
            Python backend, with Django REST Framework connecting the two.
            It is currently a functional authenticated MVP and remains under
            development.
          </p>
        </section>

        <ProjectStoryImage
          src="/projectsimage/taskflowmain.png"
          alt="TaskFlow Manager application dashboard"
          caption="TaskFlow Manager dashboard"
        />

        <h2 className="pt-8 pb-5 text-3xl font-semibold">
          Building the Application
        </h2>

        <section className="flex flex-col gap-5 text-lg text-cfgray">
          <p>
            The frontend is built with <strong>React and Vite</strong>, while
            the backend uses <strong>Python, Django, and Django REST
            Framework</strong>.
          </p>
          <p>
            The application communicates through REST API endpoints, with
            Vite&apos;s API proxy connecting the frontend to the backend
            during development.
          </p>
          <p>
            Data is stored in a managed MySQL-compatible database in the
            project environment, with SQLite available as a fallback for
            isolated local development.
          </p>
        </section>

        <h2 className="pt-8 pb-5 text-3xl font-semibold">
          Authentication & Personal Workspaces
        </h2>

        <section className="flex flex-col gap-5 text-lg text-cfgray">
          <p>
            Each user gets a personal workspace during registration.
            Users can register with an email and password, log in, and
            securely log out of their account.
          </p>
          <p>
            Authentication uses Django sessions with secure cookies and
            CSRF protection. Tasks are associated with their authenticated
            owners, and the backend protects task APIs from unauthenticated
            access.
          </p>
          <p>
            This keeps each user&apos;s task data within their own workspace
            instead of relying only on browser-side storage.
          </p>
        </section>

        <h2 className="pt-8 pb-5 text-3xl font-semibold">
          A Practical Task Management System
        </h2>

        <section className="flex flex-col gap-5 text-lg text-cfgray">
          <p>
            Users can create, edit, delete, complete, and reopen tasks.
            Tasks can also be assigned scheduled dates and times to help
            organise daily responsibilities.
          </p>
          <p>
            To make organisation easier, tasks can be grouped into five
            categories:
          </p>
          <ul className="list-disc space-y-2 ml-6">
            <li className="pl-2">Work</li>
            <li className="pl-2">Build</li>
            <li className="pl-2">Mindset</li>
            <li className="pl-2">Body</li>
            <li className="pl-2">General</li>
          </ul>
          <p>
            Search and filtering help users find tasks without having to
            navigate through their entire task list. The dashboard also
            adapts to different screen sizes.
          </p>
        </section>

        <ProjectStoryImage
          src="/projectsimage/taskflow1.png"
          alt="TaskFlow Manager task management interface"
          caption="Task management interface"
        />

        <h2 className="pt-8 pb-5 text-3xl font-semibold">
          Turning Consistency into Progress
        </h2>

        <section className="flex flex-col gap-5 text-lg text-cfgray">
          <p>
            One of the main features of TaskFlow Manager is its streak
            tracking system. Users can mark certain tasks as required for
            streak calculations, making consistency about completing
            important responsibilities rather than simply checking off
            everything.
          </p>
          <p>
            The system tracks:
          </p>
          <ul className="list-disc space-y-2 ml-6">
            <li className="pl-2">Current streak</li>
            <li className="pl-2">Longest streak</li>
            <li className="pl-2">28-day streak history</li>
            <li className="pl-2">Late-completion records</li>
          </ul>
          <p>
            Late completions are stored for tracking, but they do not
            receive streak credit. This distinction helps preserve the
            meaning of a streak instead of counting every delayed task
            as an on-time completion.
          </p>
        </section>

        <ProjectStoryImage
          src="/projectsimage/taskflow2.png"
          alt="TaskFlow Manager progress tracking interface"
          caption="TaskFlow Manager progress interface"
        />

        <h2 className="pt-8 pb-5 text-3xl font-semibold">
          Notifications & Current Limitations
        </h2>

        <section className="flex flex-col gap-5 text-lg text-cfgray">
          <p>
            The application currently includes a browser notification
            permission flow. Notifications work while the application is
            open in the browser.
          </p>
          <p>
            Reliable notifications when the browser is closed are not
            implemented yet. That requires additional infrastructure,
            including a service worker, Web Push subscriptions, VAPID
            keys, background scheduling with Celery and Redis, and
            notification logs.
          </p>
          <p>
            Settings functionality is also incomplete. Priority levels,
            password reset, and shared workspaces are not currently
            supported.
          </p>
        </section>

        <h2 className="pt-8 pb-5 text-3xl font-semibold">
          What&apos;s Next?
        </h2>

        <section className="flex flex-col gap-5 text-lg text-cfgray">
          <p>
            TaskFlow Manager has moved beyond a static prototype. It has
            working authentication, database migrations, user-owned
            workspaces, protected REST endpoints, backend integration
            tests, and React-to-Django API integration.
          </p>
          <p>
            The next stage is to complete the remaining functionality,
            strengthen deployment and security configurations, and
            prepare the application for a production release.
          </p>
          <p>
            For now, TaskFlow Manager is a functional authenticated MVP
            that is still under active development.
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
            onClick={() => navigator.push("/projects/resqdock")}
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
