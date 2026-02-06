import { useState } from "react";
import { Heart, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import catLoveGif from "@/assets/cat-love.gif";

interface ValentinePageProps {
  name: string;
  onYes: () => void;
}

const ValentinePage = ({ name, onYes }: ValentinePageProps) => {
  const [noCount, setNoCount] = useState(0);

  const noButtonSize = Math.max(1 - noCount * 0.15, 0.3);
  const yesButtonSize = 1 + noCount * 0.15;

  const noMessages = [
    "No 😢",
    "Are you sure?",
    "Really sure?",
    "Please? 🥺",
    "Pretty please?",
    "With sugar on top?",
    "Think again!",
    "Last chance!",
    "You're breaking my heart 💔",
    "I won't give up!",
  ];

  const handleNo = () => {
    setNoCount((prev) => Math.min(prev + 1, noMessages.length - 1));
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12 relative z-10">
      {/* Decorative elements */}
      <div className="absolute top-16 left-8 animate-sparkle">
        <Sparkles className="w-5 h-5 text-accent" />
      </div>
      <div className="absolute top-24 right-10 animate-sparkle" style={{ animationDelay: "0.7s" }}>
        <Sparkles className="w-4 h-4 text-primary" />
      </div>

      <div className="text-center space-y-6 max-w-sm">
        {/* Cat GIF */}
        <div className="flex justify-center">
          <img 
            src={catLoveGif} 
            alt="Cute cat with heart" 
            className="w-32 h-32 object-contain"
          />
        </div>

        {/* Heart animation */}
        <div className="flex justify-center">
          <Heart className="w-20 h-20 text-primary fill-primary animate-pulse-glow" />
        </div>

        {/* Greeting */}
        <div className="space-y-4">
          <h1 className="font-romantic text-4xl sm:text-5xl text-gradient-heart">
            Dear {name},
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Every moment with you feels like a beautiful dream. 
            You make my heart skip a beat every single day. ✨
          </p>
        </div>

        {/* The question */}
        <div className="py-6">
          <h2 className="font-romantic text-3xl sm:text-4xl text-foreground mb-8">
            Will you be my Valentine? 💝
          </h2>

          <div className="flex flex-col gap-4 items-center">
            <Button
              onClick={onYes}
              style={{ transform: `scale(${yesButtonSize})` }}
              className="px-10 py-6 text-xl font-medium bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-all duration-300 shadow-romantic rounded-2xl"
            >
              Yes! 💕
            </Button>

            <Button
              onClick={handleNo}
              variant="outline"
              style={{ transform: `scale(${noButtonSize})` }}
              className="px-8 py-4 text-lg border-2 border-muted-foreground/30 hover:border-primary/50 transition-all duration-300 rounded-xl"
            >
              {noMessages[noCount]}
            </Button>
          </div>
        </div>

        {noCount > 0 && (
          <p className="text-muted-foreground/70 text-sm animate-pulse">
            Come on, say yes! 🥺💖
          </p>
        )}
      </div>
    </div>
  );
};

export default ValentinePage;
