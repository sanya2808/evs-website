import { useState, ReactNode } from "react";
import { Card } from "./ui/card";
import { ChevronDown } from "lucide-react";

interface ExpandableCardProps {
  icon: ReactNode;
  title: string;
  preview?: string;
  content: string;
  className?: string;
}

const ExpandableCard = ({
  icon,
  title,
  preview,
  content,
  className = "",
}: ExpandableCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <Card
      className={`p-5 shadow-card hover:shadow-hover transition-all duration-300 cursor-pointer 
        ${isExpanded ? "ring-2 ring-primary" : ""} ${className}`}
      onClick={() => setIsExpanded(!isExpanded)}
    >
      <div className="flex items-start gap-4">
        <div className="text-primary flex-shrink-0 mt-1">{icon}</div>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-foreground">{title}</h3>
            <ChevronDown
              className={`w-5 h-5 text-primary transition-transform duration-300 
                ${isExpanded ? "rotate-180" : ""}`}
            />
          </div>
          {preview && !isExpanded && (
            <p className="text-sm text-muted-foreground mt-2">{preview}</p>
          )}
          {isExpanded && (
            <p className="text-sm text-foreground mt-3 leading-relaxed animate-in fade-in-50 duration-300">
              {content}
            </p>
          )}
        </div>
      </div>
    </Card>
  );
};

export default ExpandableCard;
