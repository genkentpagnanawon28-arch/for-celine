import { useState } from "react";
import { Heart, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface NameInputPageProps {
  onSubmit: (name: string) => void;
}

const NameInputPage = ({ onSubmit }: NameInputPageProps) => {
  const [name, setName] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onSubmit(name.trim());
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12 relative z-10">
      {/* Decorative sparkles */}
      <div className="absolute top-20 left-10 animate-sparkle" style={{ animationDelay: "0s" }}>
        <Sparkles className="w-6 h-6 text-accent" />
      </div>
      <div className="absolute top-32 right-12 animate-sparkle" style={{ animationDelay: "0.5s" }}>
        <Sparkles className="w-4 h-4 text-primary" />
      </div>
      <div className="absolute bottom-40 left-16 animate-sparkle" style={{ animationDelay: "1s" }}>
        <Sparkles className="w-5 h-5 text-accent" />
      </div>
      <div className="absolute bottom-32 right-10 animate-sparkle" style={{ animationDelay: "1.5s" }}>
        <Sparkles className="w-6 h-6 text-primary" />
      </div>

      {/* Main content */}
      <div className="text-center space-y-8 max-w-sm w-full">
        {/* Animated heart */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <Heart 
              className="w-20 h-20 text-primary fill-primary animate-pulse-glow" 
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <Heart 
                className="w-12 h-12 text-primary-foreground fill-primary-foreground opacity-30" 
              />
            </div>
          </div>
        </div>

        {/* Title */}
        <div className="space-y-3">
          <h1 className="font-romantic text-5xl sm:text-6xl text-gradient-heart">
            Hello Beautiful
          </h1>
          <p className="text-muted-foreground text-lg">
            Someone special made this for you ✨
          </p>
        </div>

        {/* Name input form */}
        <form onSubmit={handleSubmit} className="space-y-6 mt-10">
          <div className="space-y-3">
            <label className="font-romantic text-2xl text-foreground block">
              What's your name?
            </label>
            <div className={`relative transition-all duration-300 ${isFocused ? 'scale-105' : ''}`}>
              <Input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder="Enter your name..."
                className="text-center text-lg py-6 bg-card/80 backdrop-blur-sm border-2 border-primary/30 focus:border-primary shadow-romantic rounded-2xl placeholder:text-muted-foreground/60"
                maxLength={50}
              />
              {isFocused && (
                <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 rounded-2xl -z-10 blur-sm" />
              )}
            </div>
          </div>

          <Button
            type="submit"
            disabled={!name.trim()}
            className="w-full py-6 text-lg font-medium bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-all duration-300 shadow-romantic rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            <span>Continue</span>
            <Heart className="w-5 h-5 ml-2 fill-current group-hover:scale-110 transition-transform" />
          </Button>
        </form>

        {/* Footer message */}
        <p className="text-muted-foreground/70 text-sm mt-8 font-light">
          Made with love 💕
        </p>
      </div>
    </div>
  );
};

export default NameInputPage;
