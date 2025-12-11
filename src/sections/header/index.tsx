import {motion} from "motion/react"
import logo from "@/assets/Logo.png";
import MobileNav from "@/components/layout/mobile_nav/MobileNav";
import DesktopNav from "@/components/layout/deskto_nav/DesktopNav";

const Header = () => {
  return (
    <header className="sticky top-0 flex w-full items-center justify-between bg-section px-10 shadow">
      <motion.img
      initial={{x: -100, opacity: 0}}
      animate={{x: 0, opacity: 1}}
      transition={{duration: .2}}
       src={logo} alt="logo"
       className="h-5"
       />
      <DesktopNav className="hidden md:flex" />
      <MobileNav className="md:hidden" />
    </header>
  );
};

export default Header;
