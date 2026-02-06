import { Heart } from "lucide-react";

interface IntroPageProps {
  onStart: () => void;
}

const IntroPage = ({ onStart }: IntroPageProps) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 relative z-10">
      <div className="text-center space-y-8 max-w-sm animate-fade-in">
        {/* Main text */}
        <div className="space-y-2">
          <h1 className="font-romantic text-4xl sm:text-5xl text-gradient-heart leading-tight">
            Fernalyn
          </h1>
          <p className="text-2xl sm:text-3xl text-foreground font-romantic">
            are you ready?
          </p>
          <p className="text-xl text-muted-foreground">
            to be my...
          </p>
        </div>

        {/* Running bear with heart */}
        <button
          onClick={onStart}
          className="group relative mx-auto block animate-bounce-slow"
          aria-label="Press to continue"
        >
          {/* Bear container */}
          <div className="relative flex flex-col items-center">
            {/* Bear emoji running */}
            <div className="text-7xl animate-wiggle">
              🐻
            </div>
            
            {/* Heart the bear is carrying */}
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 animate-pulse-glow">
              <div className="relative">
                <Heart className="w-12 h-12 text-primary fill-primary" />
                <span className="absolute inset-0 flex items-center justify-center text-[8px] font-bold text-primary-foreground">
                  PRESS
                </span>
              </div>
            </div>
            
            {/* Press here text */}
            <p className="mt-4 text-sm text-primary font-medium animate-pulse">
              ✨ Press here ✨
            </p>
          </div>
        </button>

        {/* Decorative hearts */}
        <div className="flex justify-center gap-3">
          <Heart className="w-4 h-4 text-primary/40 fill-primary/40 animate-pulse" />
          <Heart className="w-5 h-5 text-primary/60 fill-primary/60 animate-pulse" style={{ animationDelay: "0.2s" }} />
          <Heart className="w-4 h-4 text-primary/40 fill-primary/40 animate-pulse" style={{ animationDelay: "0.4s" }} />
        </div>
      </div>
    </div>
  );
};

export default IntroPage;
