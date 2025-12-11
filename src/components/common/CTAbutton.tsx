interface props {
  children: React.ReactNode;
  type: "primary" | "secondary";
  className?: string;
}
const PrimaryButton = ({ children, type, className }: props) => {
  const classes =
    type === "primary"
      ? "hover:bg-secondary-500  text-primary bg-secondary-400 "
      : " border border-secondary-400 hover:border-secondary-500";
  return (
    <button
      className={`${classes} ${className} cursor-pointer rounded-md px-5 py-2 font-dmsans font-semibold shadow-sm transition duration-100 hover:-translate-y-0.5 hover:shadow-md`}
    >
      {children}
    </button>
  );
};

export default PrimaryButton;
