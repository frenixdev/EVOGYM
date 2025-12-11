import logo from "@/assets/Logo.png";
import MobileNav from "@/components/layout/mobile_nav/MobileNav";

const Header = () => {
  return (
    <header className="sticky top-0 flex w-full justify-between bg-section p-5 shadow">
      <img src={logo} alt="logo" className="h-5 " />
      {/* <DesktopNav/> */}
      <MobileNav className="md:hidden " />
    </header>
  );
};

export default Header;
