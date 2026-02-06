import { Heart, Stars, Sparkles } from "lucide-react";
import catLoveGif from "@/assets/cat-love.gif";

interface FinalCelebrationProps {
  name: string;
}

const FinalCelebration = ({ name }: FinalCelebrationProps) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12 relative z-10">
      {/* Celebration sparkles */}
      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={i}
          className="absolute animate-sparkle"
          style={{
            top: `${10 + Math.random() * 75}%`,
            left: `${5 + Math.random() * 90}%`,
            animationDelay: `${i * 0.25}s`,
          }}
        >
          <Stars className="w-5 h-5 text-accent" />
        </div>
      ))}

      <div className="text-center space-y-6 max-w-sm">
        {/* Cat GIF */}
        <div className="flex justify-center">
          <img 
            src={catLoveGif} 
            alt="Cute cat with heart" 
            className="w-40 h-40 object-contain"
          />
        </div>

        {/* Big heart */}
        <div className="flex justify-center">
          <div className="relative animate-pulse-glow">
            <Heart className="w-24 h-24 text-primary fill-primary" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-3xl">🎉</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h1 className="font-romantic text-5xl sm:text-6xl text-gradient-heart">
            Thank You! 💕
          </h1>
          <p className="text-2xl text-foreground font-medium">
            You made my heart so happy!
          </p>
          <p className="text-muted-foreground text-lg leading-relaxed">
            <span className="text-primary font-semibold">{name}</span>, 
            I can't wait to make more beautiful memories with you. 
            You're my everything! 💝
          </p>
        </div>

        <div className="pt-6 space-y-4">
          <p className="font-romantic text-4xl text-gradient-heart">
            I Love You Forever! ❤️
          </p>
          <div className="flex justify-center gap-3">
            {["💕", "💖", "💗", "💓", "💞", "💝", "❤️"].map((emoji, i) => (
              <span
                key={i}
                className="text-2xl animate-bounce"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {emoji}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-8">
          <p className="text-muted-foreground/70 text-sm italic">
            Made with all my love, just for you ✨
          </p>
        </div>
      </div>
    </div>
  );
};

export default FinalCelebration;
