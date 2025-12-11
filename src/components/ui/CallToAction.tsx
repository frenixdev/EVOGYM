import PrimaryButton from "@/components/common/CTAbutton";
interface Props{
  className : string;
}
const CallToAction = ({className }: Props) => {
  return (
    <div className={`${className} `}>
      <PrimaryButton type="secondary"> Sign In</PrimaryButton>
      <PrimaryButton type="primary">Become a Member</PrimaryButton>
    </div>
  );
};

export default CallToAction;
