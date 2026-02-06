import { useState } from "react";
import { Heart, Sparkles, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import catLoveGif from "@/assets/cat-love.gif";

interface RomanticQuestionsProps {
  name: string;
  onComplete: () => void;
}

const questions = [
  {
    question: "What's your favorite thing about us?",
    emoji: "💕",
  },
  {
    question: "What's your favorite memory we share?",
    emoji: "✨",
  },
  {
    question: "What makes you smile when you think of me?",
    emoji: "😊",
  },
  {
    question: "Where would you like us to go together?",
    emoji: "🌹",
  },
  {
    question: "What song reminds you of us?",
    emoji: "🎵",
  },
];

const RomanticQuestions = ({ name, onComplete }: RomanticQuestionsProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [currentAnswer, setCurrentAnswer] = useState("");

  const handleNext = () => {
    if (currentAnswer.trim()) {
      setAnswers([...answers, currentAnswer]);
      setCurrentAnswer("");
      
      if (currentIndex < questions.length - 1) {
        setCurrentIndex(currentIndex + 1);
      } else {
        onComplete();
      }
    }
  };

  const progress = ((currentIndex + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12 relative z-10">
      {/* Decorative sparkles */}
      <div className="absolute top-16 left-8 animate-sparkle">
        <Sparkles className="w-5 h-5 text-accent" />
      </div>
      <div className="absolute top-28 right-12 animate-sparkle" style={{ animationDelay: "0.5s" }}>
        <Sparkles className="w-4 h-4 text-primary" />
      </div>

      <div className="text-center space-y-6 max-w-sm w-full">
        {/* Cat GIF */}
        <div className="flex justify-center mb-4">
          <img 
            src={catLoveGif} 
            alt="Cute cat with heart" 
            className="w-32 h-32 object-contain"
          />
        </div>

        {/* Progress bar */}
        <div className="w-full bg-secondary rounded-full h-2 overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-muted-foreground text-sm">
          Question {currentIndex + 1} of {questions.length}
        </p>

        {/* Question */}
        <div className="space-y-2 py-4">
          <span className="text-4xl">{questions[currentIndex].emoji}</span>
          <h2 className="font-romantic text-3xl sm:text-4xl text-gradient-heart">
            {name},
          </h2>
          <p className="text-xl text-foreground leading-relaxed">
            {questions[currentIndex].question}
          </p>
        </div>

        {/* Answer input */}
        <div className="space-y-4">
          <textarea
            value={currentAnswer}
            onChange={(e) => setCurrentAnswer(e.target.value)}
            placeholder="Type your answer..."
            className="w-full min-h-[120px] p-4 text-lg bg-card/80 backdrop-blur-sm border-2 border-primary/30 focus:border-primary focus:outline-none shadow-romantic rounded-2xl placeholder:text-muted-foreground/60 resize-none"
            maxLength={500}
          />

          <Button
            onClick={handleNext}
            disabled={!currentAnswer.trim()}
            className="w-full py-6 text-lg font-medium bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-all duration-300 shadow-romantic rounded-2xl disabled:opacity-50 group"
          >
            <span>{currentIndex < questions.length - 1 ? "Next" : "Finish"}</span>
            <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        {/* Hearts decoration */}
        <div className="flex justify-center gap-2 pt-4">
          {Array.from({ length: questions.length }).map((_, i) => (
            <Heart
              key={i}
              className={`w-4 h-4 transition-all duration-300 ${
                i <= currentIndex 
                  ? "text-primary fill-primary scale-110" 
                  : "text-muted-foreground/30"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default RomanticQuestions;
