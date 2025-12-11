interface props {
  children: React.ReactNode;
  type: "primary" | "secondary";
}
const PrimaryButton = ({ children, type }: props) => {
  const classes =
    type === "primary"
      ? "hover:bg-secondary-500  text-primary bg-secondary-400 "
      : " ";
  return (
    <button
      className={`${classes} cursor-pointer rounded-md px-5 py-2 font-dmsans font-semibold transition duration-100 hover:-translate-y-0.5`}
    >
      {children}
    </button>
  );
};

export default PrimaryButton;
