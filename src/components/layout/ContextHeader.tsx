interface ContextHeaderProps {
  headline: string;
  subtext: string;
}

const ContextHeader = ({ headline, subtext }: ContextHeaderProps) => {
  return (
    <div className="border-b border-border px-3 py-5">
      <h1 className="mb-1">{headline}</h1>
      <p className="max-w-prose text-base text-muted-foreground">{subtext}</p>
    </div>
  );
};

export default ContextHeader;
