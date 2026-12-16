
/* eslint-disable react-hooks/exhaustive-deps */
import Image from "next/image";
import CustomButton from "./custom-button";
import { TextRandomizerEffect } from "./ui/text-randomizer";
import { IoSend } from "react-icons/io5";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useTailwindBreakpoint } from "./hooks/breakpoint";
import { useTheme } from "./context/theme-context";

export const ContactSection = () => {
  const [openMessagePage, setOpenMessagePage] = useState(false);

  const { breakpoint, orientation } = useTailwindBreakpoint();
  const { isDarkMode } = useTheme();

  const [scrollPosition, setScrollPosition] = useState(0);
  const [isAtBottom, setIsAtBottom] = useState(false);

  const handleScroll = () => {
    const position = window.pageYOffset;
    setScrollPosition(position);
    setIsAtBottom(
      position + window.innerHeight >= document.body.scrollHeight - 100
    );
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const router = useRouter();

  useEffect(() => {
    if (openMessagePage) {
      setTimeout(() => {
        router.push("/send-message");
      }, 500);
    }
  }, [openMessagePage]);

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center landscape:px-30"
      id="contact"
    >
      {orientation === "landscape" ? (
        <div
          className={`flex flex-row items-center justify-center gap-10 xl:gap-20 transition-opacity ${
            openMessagePage ? "opacity-0" : "opacity-100"
          }`}
        >
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="relative"
          >
            <motion.div
              className={`absolute rotate-270 left-[-170px] top-[100px] my-5 italic text-6xl font-primary text-header font-bold ${
                isDarkMode
                  ? "drop-shadow-[0_1.1px_1.1px_rgba(1,1,1,1)]"
                  : "drop-shadow-[0_1.1px_1.1px_rgba(255,255,255,1)]"
              } z-[999] whitespace-nowrap`}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
            >
              {"DEVELOPER"}
            </motion.div>

            <Image
              src="/nandagopalpn.jpeg"
              alt="Nandagopal pn"
              draggable={false}
              width={400}
              height={517}
              style={{ height: "auto" }}
            />
          </motion.div>

          <div className="flex flex-col max-w-[350px] lg:max-w-[400px] xl:max-w-[550px]">
            <TextRandomizerEffect
              className="text-2xl md:text-3xl lg:text-5xl font-semibold text-header"
              words={"Hello World!"}
              placeholder
            />

            <p className="text-md xl:text-lg mb-8 text-cfgray mt-5 text-justify font-inter">
              I&apos;m Nandagopal, a{" "}
              <strong>Python Full Stack Developer</strong> focused on building
              practical web applications using{" "}
              <strong>
                Python, Django, React, and modern web technologies
              </strong>
              . I enjoy turning ideas into working products, solving problems,
              and exploring different ways to build better software.
            </p>

            <p className="text-md xl:text-lg mb-8 text-cfgray text-justify font-inter">
              I believe in learning by building. From{" "}
              <strong>backend APIs and database design</strong> to{" "}
              <strong>interactive frontend experiences</strong>, I enjoy
              working across the full stack and continuously improving my
              skills.
            </p>

            <CustomButton onClick={() => setOpenMessagePage(true)}>
              <div className="flex items-center justify-center gap-2">
                <IoSend className="text-xl" />
                <div>Send me a message</div>
              </div>
            </CustomButton>
          </div>
        </div>
      ) : (
        <div
          className={`flex flex-col items-center justify-center gap-10 pr-10 pl-12 py-5 transition-opacity ${
            openMessagePage ? "opacity-0" : "opacity-100"
          }`}
          id="contact"
        >
          <div className="flex flex-col max-w-[350px] xl:max-w-[800px]">
            <TextRandomizerEffect
              className="text-2xl md:text-3xl lg:text-5xl font-semibold text-header"
              words={"Hello World!"}
              placeholder
            />

            <p className="text-sm md:text-md lg:text-lg mb-5 md:mb-8 text-cfgray mt-3 md:mt-5 text-justify">
              I&apos;m Nandagopal, a{" "}
              <strong>Python Full Stack Developer</strong> focused on building
              practical web applications using{" "}
              <strong>
                Python, Django, React, and modern web technologies
              </strong>
              . I enjoy turning ideas into working products, solving problems,
              and exploring different ways to build better software.
            </p>

            <p className="text-sm md:text-md lg:text-lg mb-5 md:mb-8 text-cfgray text-justify">
              I believe in learning by building. From{" "}
              <strong>backend APIs and database design</strong> to{" "}
              <strong>interactive frontend experiences</strong>, I enjoy
              working across the full stack and continuously improving my
              skills.
            </p>

            <CustomButton onClick={() => setOpenMessagePage(true)}>
              <div className="flex items-center justify-center gap-2">
                <IoSend className="text-xl" />
                <div>Send me a message</div>
              </div>
            </CustomButton>
          </div>

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="mb-10"
          >
            <Image
              src="/nandagopalpn.jpeg"
              alt="Nandagopal pn"
              draggable={false}
              width={
                breakpoint === "xs" || breakpoint === "sm"
                  ? 300
                  : breakpoint === "md"
                    ? 350
                    : breakpoint === "lg"
                      ? 400
                      : 500
              }
              height={
                breakpoint === "xs" || breakpoint === "sm"
                  ? 388
                  : breakpoint === "md"
                    ? 453
                    : breakpoint === "lg"
                      ? 517
                      : 647
              }
              style={{ height: "auto" }}
            />
          </motion.div>
        </div>
      )}

      {/* only animate the footer when already scrolled to the very bottom */}
      <motion.footer
        className="fixed bottom-5 landscape:bottom-15 justify-center mt-10 text-cfgray text-sm"
        initial={{ opacity: 0, y: 50 }}
        animate={isAtBottom ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
      >
        &copy; 2026 Nandagopal PN. All rights reserved.
      </motion.footer>
    </div>
  );
};
