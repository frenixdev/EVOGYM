import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { RxCross1, RxHamburgerMenu } from "react-icons/rx";
import ListItems from "./ListItems";
import type { Variants } from "motion/react";
import ThemeMode from "./ThemeMode";
import CallToAction from "../../ui/CallToAction";

const container: Variants = {
  hidden: {
    x: "100%",
  },

  visible: {
    x: "0%",
    transition: {
      type: "tween",
      ease: "easeOut",
      staggerChildren: 0.1,
    },
  },

  exit: {
    x: "100%",
    transition: {
      staggerChildren: 0.1,
      staggerDirection: -1,
    },
  },
};
type props= {
  className: string;
}
const MobileNav = ({className}: props) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <motion.div initial={false} transition={{ duration: 0.25 }} className={className}>
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="relative z-30 cursor-pointer text-2xl"
      >
        {isOpen ? <RxCross1 /> : <RxHamburgerMenu />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={container}
            className="fixed top-0 right-0 pt-20 bottom-0 flex w-1/2 flex-col gap-5 bg-section py-10 px-5 shadow sm:w-1/3"
          >
            <ThemeMode/>
            <CallToAction className="w-full grid  gap-3"/>
            <ListItems />
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default MobileNav;
