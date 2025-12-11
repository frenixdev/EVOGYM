import { motion } from "motion/react";
import type { IconType } from "react-icons";
import {
  FiHome,
  FiCheckCircle,
  FiBookOpen,
  FiMessageCircle,
} from "react-icons/fi";

interface Link {
  name: string;
  url: string;
  icon: IconType;
}
const links: Link[] = [
  { name: "Home", url: "#", icon: FiHome},
  { name: "Benefits", url: "#", icon: FiCheckCircle },
  { name: "Our Classes", url: "#", icon: FiBookOpen},
  { name: "Contact Us", url: "#", icon: FiMessageCircle},
];


const item = {
  hidden: { opacity: 0, x: 100, transition: { duration: 0.15 } },
  visible: { opacity: 1, x: 0 },
};

const ListItems = () => {
  return (
    <>
      {links.map((link) => {
        return(<motion.a href={link.url} variants={item} className="flex items-center justify-start gap-4">
          <link.icon className="inline-block"/>
          {link.name}
        </motion.a>);
      })}
    </>
  );
};

export default ListItems;
