type SehatDostHeadingProps = {
  className?: string;
};

export default function SehatDostHeading({ className = '' }: SehatDostHeadingProps) {
  return (
    <span className={className}>
      Sehat Dos<span className="text-emergency">t</span>
    </span>
  );
}
