import { useState, useEffect, useRef } from "react";
import { Volume2, VolumeX } from "lucide-react";
import FloatingHearts from "@/components/FloatingHearts";
import IntroPage from "@/components/IntroPage";
import ValentinePage from "@/components/ValentinePage";
import RomanticQuestions from "@/components/RomanticQuestions";
import FinalCelebration from "@/components/FinalCelebration";

type Stage = "intro" | "valentine" | "questions" | "celebration";

const Index = () => {
  const [stage, setStage] = useState<Stage>("intro");
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const name = "Fernalyn";

  const musicUrl = "/music.mp3";

  // Autoplay music on page load
  useEffect(() => {
    audioRef.current = new Audio(musicUrl);
    audioRef.current.loop = true;
    audioRef.current.volume = 0.3;

    // Try to autoplay immediately
    audioRef.current.play().then(() => {
      setIsMuted(false);
    }).catch(() => {
      // Autoplay blocked, wait for user interaction
      setIsMuted(true);
    });

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isMuted) {
        audioRef.current.play().catch(console.error);
      } else {
        audioRef.current.pause();
      }
      setIsMuted(!isMuted);
    }
  };

  const handleStart = () => {
    setStage("valentine");
    // Ensure music plays on user interaction if autoplay was blocked
    if (audioRef.current && isMuted) {
      audioRef.current.play().then(() => {
        setIsMuted(false);
      }).catch(console.error);
    }
  };

  const handleYes = () => {
    setStage("questions");
  };

  const handleQuestionsComplete = () => {
    setStage("celebration");
  };

  return (
    <div className="min-h-screen bg-romantic overflow-hidden relative">
      {/* Music toggle button */}
      <button
        onClick={toggleMusic}
        className="fixed top-4 right-4 z-50 p-3 bg-card/80 backdrop-blur-sm rounded-full shadow-romantic border border-primary/20 hover:scale-110 transition-transform"
        aria-label={isMuted ? "Play music" : "Mute music"}
      >
        {isMuted ? (
          <VolumeX className="w-5 h-5 text-primary" />
        ) : (
          <Volume2 className="w-5 h-5 text-primary" />
        )}
      </button>

      {/* Ambient glow effect */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
      </div>

      {/* Floating hearts background */}
      <FloatingHearts />

      {/* Main content */}
      {stage === "intro" && <IntroPage onStart={handleStart} />}
      {stage === "valentine" && (
        <ValentinePage name={name} onYes={handleYes} />
      )}
      {stage === "questions" && (
        <RomanticQuestions name={name} onComplete={handleQuestionsComplete} />
      )}
      {stage === "celebration" && <FinalCelebration name={name} />}
    </div>
  );
};

export default Index;
