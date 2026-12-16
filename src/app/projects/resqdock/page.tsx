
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

export default function ResQDock() {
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
            words="Building ResQDock: A Disaster Relief Platform"
            delay={40}
          />
        ) : (
          <h1 className="text-4xl font-semibold">
            Building ResQDock: A Disaster Relief Platform
          </h1>
        )}

        <div className="flex mt-5 mb-3 text-cfgray text-sm items-center">
          <FaRegClock />
          <span className="ml-2">4 min read</span>
          <span className="ml-auto">In Progress</span>
        </div>

        <hr className="py-2 text-secondary" />

        <section className="flex flex-col gap-5 text-lg text-cfgray">
          <p>
            Disaster relief involves more than delivering supplies. It requires
            coordination between shelters, NGOs, donors, and volunteers.
            Without a centralised system, keeping track of available resources,
            requests, and people involved can become difficult.
          </p>

          <p>
            That was the idea behind <strong>ResQDock</strong> — a disaster
            relief coordination platform designed to bring these different
            activities together in one place.
          </p>

          <blockquote className="italic">
            &ldquo;The goal is to make relief coordination more organised by
            connecting the people who need help with the people and resources
            available to provide it.&rdquo;
          </blockquote>
        </section>

        <ProjectStoryImage
          src="/projectsimage/resqdockmain.png"
          alt="ResQDock disaster relief dashboard"
          caption="The ResQDock dashboard"
        />

        <h2 className="pt-8 pb-5 text-3xl font-semibold">
          Bringing Relief Activities Together
        </h2>

        <section className="flex flex-col gap-5 text-lg text-cfgray">
          <p>
            Instead of treating shelters, volunteers, donations, and relief
            campaigns as separate activities, ResQDock brings them into a
            shared platform.
          </p>

          <p>
            The platform is designed around different user roles, including
            NGOs, donors, volunteers, and shelter coordinators. Each plays a
            different part in the relief process.
          </p>
        </section>

        <h2 className="pt-8 pb-5 text-3xl font-semibold">
          Shelter and Resource Management
        </h2>

        <section className="flex flex-col gap-5 text-lg text-cfgray">
          <p>
            Shelter management is an important part of the platform. It
            provides a way to manage shelter information and track available
            capacity.
          </p>

          <p>
            ResQDock also includes inventory tracking to help organise relief
            resources and monitor available supplies.
          </p>

          <p>
            These features are intended to make resource information easier
            to manage and access during relief operations.
          </p>
        </section>

        <h2 className="pt-8 pb-5 text-3xl font-semibold">
          Volunteer Coordination
        </h2>

        <section className="flex flex-col gap-5 text-lg text-cfgray">
          <p>
            Volunteers are an essential part of disaster response. ResQDock
            includes a volunteer application workflow so that organisations
            can review and manage applications.
          </p>

          <p>
            Applications move through three possible statuses:
          </p>

          <ul className="list-disc space-y-2 ml-6">
            <li className="pl-2">
              <strong>Pending:</strong> The application is awaiting review.
            </li>
            <li className="pl-2">
              <strong>Approved:</strong> The volunteer application has been
              accepted.
            </li>
            <li className="pl-2">
              <strong>Rejected:</strong> The application has not been accepted.
            </li>
          </ul>
        </section>

        <h2 className="pt-8 pb-5 text-3xl font-semibold">
          Managing Donations
        </h2>

        <section className="flex flex-col gap-5 text-lg text-cfgray">
          <p>
            ResQDock supports two donation workflows: physical donations and
            monetary contributions.
          </p>

          <p>
            Physical donations follow a commitment workflow, while monetary
            donations use a separate payment process integrated with
            Razorpay in test mode.
          </p>

          <p>
            Keeping these workflows separate helps the platform handle
            different types of contributions without mixing their processes.
          </p>
        </section>

        <ProjectStoryImage
          src="/projectsimage/resqdock4.png"
          alt="ResQDock donation payment confirmation"
          caption="Monetary donation payment flow — Razorpay test mode"
        />

        <h2 className="pt-8 pb-5 text-3xl font-semibold">
          Campaigns and Inventory
        </h2>

        <section className="flex flex-col gap-5 text-lg text-cfgray">
          <p>
            The platform also includes campaign management to organise
            relief-related activities and connect them with available
            resources.
          </p>

          <p>
            Inventory tracking complements this by helping manage supplies
            associated with relief activities.
          </p>
        </section>

        <ProjectStoryImage
          src="/projectsimage/resqdock3.png"
          alt="ResQDock campaigns interface"
          caption="Campaign management interface"
        />

        <h2 className="pt-8 pb-5 text-3xl font-semibold">
          Technical Implementation
        </h2>

        <section className="flex flex-col gap-5 text-lg text-cfgray">
          <p>
            The backend is built using <strong>Python</strong> and{" "}
            <strong>Django</strong>. These technologies provide the foundation
            for handling application logic, data management, and the different
            workflows within the platform.
          </p>

          <p>
            Working on ResQDock has involved thinking beyond individual
            features — especially how different user roles, application
            statuses, donation processes, and resource information should
            interact with one another.
          </p>
        </section>

        <ProjectStoryImage
          src="/projectsimage/resqdock5.png"
          alt="ResQDock notifications interface"
          caption="Notifications interface"
        />

        <h2 className="pt-8 pb-5 text-3xl font-semibold">
          What&apos;s Next?
        </h2>

        <section className="flex flex-col gap-5 text-lg text-cfgray">
          <p>
            ResQDock is still a work in progress. Development has been put on
            hold temporarily while I focus on other commitments, but the
            project is not abandoned.
          </p>

          <p>
            One of the planned improvements is a critical-needs map that can
            help identify areas requiring urgent resources. Further
            development and testing are also needed before the platform is
            ready for deployment.
          </p>

          <p>
            This project has been a valuable opportunity to work through a
            system involving multiple user roles and interconnected workflows.
            I plan to return to it and continue improving it.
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
            onClick={() => navigator.push("/projects/streakline")}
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
