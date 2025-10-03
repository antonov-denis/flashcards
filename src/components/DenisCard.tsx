import { type LucideProps } from "lucide-react";
import { Card, CardContent } from "./ui/card";

const DenisCard = ({
  title,
  lede,
  Icon,
  onClick,
}: {
  title: string;
  lede?: string;
  Icon?: React.ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>
  >;
  onClick?: () => void;
}) => {
  return (
    <Card
      onClick={onClick}
      className="w-[260px] h-[180px] bg-zinc-900 border border-zinc-800 rounded-xl transition-all duration-200 hover:border-indigo-500 hover:scale-[1.02] cursor-pointer"
    >
      <CardContent className="h-full flex flex-col justify-center p-5">
        <div>
          <h2 className="text-xl font-medium text-zinc-100 mb-1 leading-snug">
            {title}
          </h2>
          {lede && <p className="text-lg text-zinc-500">{lede}</p>}
        </div>
        {Icon && (
          <div className="flex justify-end">
            <Icon size={16} className="text-zinc-500 transition" />
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default DenisCard;
