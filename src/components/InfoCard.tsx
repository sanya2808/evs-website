import { ReactNode } from "react";
import { Card } from "./ui/card";

interface InfoCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  variant?: "default" | "hover-glow" | "gradient";
  onClick?: () => void;
}

const InfoCard = ({
  icon,
  title,
  description,
  variant = "default",
  onClick,
}: InfoCardProps) => {
  const baseClasses = "p-6 transition-all duration-300 cursor-pointer h-full";
  
  const variantClasses = {
    default: "hover:shadow-hover hover:scale-105 shadow-card",
    "hover-glow": "hover:shadow-glow hover:scale-105 shadow-card animate-glow",
    gradient: "bg-gradient-card hover:shadow-hover hover:scale-105",
  };

  return (
    <Card
      className={`${baseClasses} ${variantClasses[variant]}`}
      onClick={onClick}
    >
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="text-primary">{icon}</div>
        <h3 className="text-xl font-semibold text-foreground">{title}</h3>
        <p className="text-muted-foreground text-sm leading-relaxed">
          {description}
        </p>
      </div>
    </Card>
  );
};

export default InfoCard;
