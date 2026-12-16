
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
import { AuroraBackground } from "@/components/ui/aurora-bg";
import { GridBackground } from "@/components/ui/grid-background";
import { ProjectStoryImage } from "@/components/project-story-image";

export default function NestHomeBuilders() {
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
            words="Building the Nest Home Builders Website"
            delay={40}
          />
        ) : (
          <h1 className="text-4xl font-semibold">
            Building the Nest Home Builders Website
          </h1>
        )}

        <div className="flex mt-5 mb-3 text-cfgray text-sm items-center">
          <FaRegClock />
          <span className="ml-2">5 min read</span>
          <span className="ml-auto">Project Overview</span>
        </div>

        <hr className="py-2 text-secondary" />

        <section className="flex flex-col gap-5 text-lg text-cfgray">
          <p>
            A business website needs to do more than display information. It
            should help visitors understand the business, explore its work, and
            get in touch without unnecessary friction. That was the goal behind
            the website I developed for <strong>Nest Home Builders</strong>.
          </p>

          <p>
            This is an ongoing freelance project where I work on both the
            frontend and backend, connecting the website interface to a
            content-management backend.
          </p>
        </section>

        <ProjectStoryImage
          src="/projectsimage/nesthomesmain.png"
          alt="Nest Home Builders website homepage"
          caption="Nest Home Builders homepage"
        />

        <h2 className="pt-8 pb-5 text-3xl font-semibold">
          Planning the Website
        </h2>

        <section className="flex flex-col gap-5 text-lg text-cfgray">
          <p>
            The website is designed to present the company&apos;s work and make
            important information accessible to potential customers.
            The main areas include:
          </p>

          <ul className="list-disc space-y-2 ml-6">
            <li className="pl-2">
              Company information and project showcases.
            </li>
            <li className="pl-2">
              Gallery and video content to present completed work.
            </li>
            <li className="pl-2">
              Customer reviews and contact enquiry functionality.
            </li>
            <li className="pl-2">
              Location information through an integrated map section.
            </li>
          </ul>

          <p>
            One important requirement was to make website content manageable
            through the backend instead of depending entirely on hardcoded
            frontend data.
          </p>
        </section>

        <ProjectStoryImage
          src="/projectsimage/nesthomes1.png"
          alt="Nest Home Builders project gallery"
          caption="Showcasing construction projects"
        />

        <h2 className="pt-8 pb-5 text-3xl font-semibold">
          Frontend Development
        </h2>

        <section className="flex flex-col gap-5 text-lg text-cfgray">
          <p>
            I developed the frontend using <strong>React</strong>,
            <strong> TanStack</strong>, and <strong>Vite</strong>. The interface
            focuses on presenting the company&apos;s projects and media while
            keeping navigation and contact options accessible.
          </p>

          <p>
            One of the main interactive elements is a 3D house experience
            built with <strong>Three.js</strong>. Instead of presenting the
            house as a regular slideshow, the page uses scroll-based
            progression through different parts of the 3D scene.
          </p>

          <p>
            The 3D experience uses a GLB model and carefully configured
            scroll positions to guide visitors through the visual presentation.
          </p>
        </section>

        <ProjectStoryImage
          src="/projectsimage/nesthomes2.png"
          alt="Nest Home Builders website gallery and chat interface"
          caption="Gallery and website interaction"
        />

        <h2 className="pt-8 pb-5 text-3xl font-semibold">
          Backend and Data Integration
        </h2>

        <section className="flex flex-col gap-5 text-lg text-cfgray">
          <p>
            For the backend, I used <strong>Python</strong> and
            <strong> Django REST Framework</strong> to expose APIs consumed by
            the frontend.
          </p>

          <p>
            The application uses <strong>PostgreSQL</strong> for structured
            data. The backend includes models and API functionality for:
          </p>

          <ul className="list-disc space-y-2 ml-6">
            <li className="pl-2">Company profile information.</li>
            <li className="pl-2">Projects and project images.</li>
            <li className="pl-2">Gallery images and video content.</li>
            <li className="pl-2">Customer reviews.</li>
            <li className="pl-2">Contact enquiries.</li>
          </ul>

          <p>
            I also worked on integrating the enquiry form with the backend
            and configuring email notifications using Resend.
          </p>
        </section>

        <ProjectStoryImage
          src="/projectsimage/nesthomes3.png"
          alt="Nest Home Builders contact and enquiry section"
          caption="Contact and enquiry interface"
        />

        <h2 className="pt-8 pb-5 text-3xl font-semibold">
          Challenges and Implementation
        </h2>

        <section className="flex flex-col gap-5 text-lg text-cfgray">
          <p>
            One of the more challenging parts was bringing together a
            scroll-controlled 3D experience and a content-driven website
            without making the overall experience feel disconnected.
          </p>

          <p>
            I also worked on connecting frontend sections to backend-managed
            content, handling media, and keeping the contact functionality
            integrated with the API.
          </p>

          <p>
            This project gave me practical experience working across the
            frontend, backend, database, API integration, and interactive
            3D elements of a real client website.
          </p>
        </section>

        <h2 className="pt-8 pb-5 text-3xl font-semibold">
          Current Status and What&apos;s Next?
        </h2>

        <section className="flex flex-col gap-5 text-lg text-cfgray">
          <p>
            Nest Home Builders is an ongoing project. The core website
            structure and several integrations have been implemented, while
            further work remains before the website is ready for its final
            production launch.
          </p>

          <p>
            The next steps include completing the remaining content
            integrations, reviewing the full user experience, and preparing
            the website for deployment.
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
            onClick={() => navigator.push("/projects/taskflow-manager")}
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
