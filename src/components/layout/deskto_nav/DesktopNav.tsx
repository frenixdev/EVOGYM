import { motion } from "motion/react";
import type { Variants } from "motion/react";
import CallToAction from "../../ui/CallToAction";
interface Props {
  className: string;
}
interface Link {
  name: string;
  url: string;
}
const links: Link[] = [
  { name: "Home", url: "#" },
  { name: "Benefits", url: "#" },
  { name: "Our Classes", url: "#" },
  { name: "Contact Us", url: "#" },
];

const container: Variants = {
  open: {
    transition: {
      staggerChildren: 0.07,
    },
  },
  close: {},
};
const childrenVariants = {
  open: {
    y: "0%",
    opacity: 1,
    transition: { duration: 0.1 }, // ⭐ important
  },
  close: {
    y: "-200%",
    opacity: 0,
    transition: { duration: 0.1 },
  },
};

const DesktopNav = ({ className }: Props) => {
  return (
    <nav className={`${className} h-15 w-5/6 items-center justify-between`}>
      <motion.div
        initial="close"
        animate="open"
        variants={container}
        className="flex h-full items-center gap-5 font-semibold lg:gap-10"
      >
        {links.map((item: Link) => (
          <motion.a
            key={item.name}
            href={item.url}
            variants={childrenVariants}
            className="transition duration-200 hover:text-primary"
          >
            {item.name}
          </motion.a>
        ))}
      </motion.div>
      <motion.div
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.2 }}
      >
        <CallToAction className="flex gap-5" />
      </motion.div>
    </nav>
  );
};

export default DesktopNav;
