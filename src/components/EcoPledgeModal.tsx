import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Sparkles } from "lucide-react";
import { toast } from "sonner";

interface EcoPledgeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const pledges = [
  "I will turn off lights when leaving a room",
  "I will carry a reusable bag for shopping",
  "I will use public transport when possible",
  "I will plant at least one tree this year",
  "I will reduce single-use plastics",
  "I will recycle and compost properly",
];

const EcoPledgeModal = ({ isOpen, onClose }: EcoPledgeModalProps) => {
  const [name, setName] = useState("");
  const [selectedPledges, setSelectedPledges] = useState<string[]>([]);

  const handlePledgeToggle = (pledge: string) => {
    setSelectedPledges((prev) =>
      prev.includes(pledge)
        ? prev.filter((p) => p !== pledge)
        : [...prev, pledge]
    );
  };

  const handleSubmit = () => {
    if (!name.trim()) {
      toast.error("Please enter your name");
      return;
    }
    if (selectedPledges.length === 0) {
      toast.error("Please select at least one pledge");
      return;
    }

    toast.success(`Thank you, ${name}! Your pledge has been recorded. Together we make a difference! 🌱`);
    setName("");
    setSelectedPledges([]);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl">
            <Sparkles className="w-6 h-6 text-primary" />
            Take the Eco Pledge
          </DialogTitle>
          <DialogDescription>
            Commit to actions that will help protect our planet. Every promise counts!
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Your Name</label>
            <Input
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border-primary/30 focus:border-primary"
            />
          </div>

          <div>
            <label className="text-sm font-medium mb-3 block">
              Select your pledges (choose as many as you like)
            </label>
            <div className="space-y-3">
              {pledges.map((pledge) => (
                <div key={pledge} className="flex items-center space-x-3">
                  <Checkbox
                    id={pledge}
                    checked={selectedPledges.includes(pledge)}
                    onCheckedChange={() => handlePledgeToggle(pledge)}
                    className="border-primary data-[state=checked]:bg-primary"
                  />
                  <label
                    htmlFor={pledge}
                    className="text-sm cursor-pointer hover:text-primary transition-colors"
                  >
                    {pledge}
                  </label>
                </div>
              ))}
            </div>
          </div>

          <Button
            onClick={handleSubmit}
            className="w-full bg-gradient-eco hover:opacity-90 transition-opacity"
          >
            Submit My Pledge 🌍
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EcoPledgeModal;
