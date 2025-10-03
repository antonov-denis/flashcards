"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useFlashcardsStore } from "@/store/flashcardsStore";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle, Database, RefreshCcw } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import Header from "./Header";
import { HeaderId } from "@/types";

interface Flashcard {
  flashcardId: string;
  front: string;
  back: string;
  topicName?: string;
  topicId?: string;
}

export default function FlashcardTrainer() {
  const { topics } = useFlashcardsStore();
  const [allFlashcards, setAllFlashcards] = useState<Flashcard[]>([]);
  const [remaining, setRemaining] = useState<Flashcard[]>([]);
  const [current, setCurrent] = useState<Flashcard | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [passed, setPassed] = useState<Flashcard[]>([]);

  useEffect(() => {
    if (!topics || topics.length === 0) return;
    const merged = topics.flatMap((topic) =>
      topic.flashcards.map((fc) => ({
        ...fc,
        topicName: topic.topicName,
        topicId: topic.topicId,
      }))
    );
    setAllFlashcards(merged);
    setRemaining(merged);
  }, [topics]);

  const drawRandomCard = useCallback(() => {
    if (remaining.length === 0) {
      setCompleted(true);
      setCurrent(null);
      return;
    }
    const idx = Math.floor(Math.random() * remaining.length);
    const chosen = remaining[idx];
    setCurrent(chosen);
    setRemaining((prev) => prev.filter((_, i) => i !== idx));
    setShowAnswer(false);
  }, [remaining]);

  useEffect(() => {
    if (allFlashcards.length > 0 && !current) drawRandomCard();
  }, [allFlashcards, current, drawRandomCard]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Enter") setShowAnswer((p) => !p);
      else if (e.key.toLowerCase() === "n") handleNext();
      else if (e.key.toLowerCase() === "r") handleReset();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [showAnswer, current, remaining]);

  const handleFlip = () => setShowAnswer((p) => !p);
  const handleNext = () => {
    if (current) setPassed((prev) => [...prev, current]);
    drawRandomCard();
  };
  const handleReset = () => {
    setRemaining(allFlashcards);
    setPassed([]);
    setCurrent(null);
    setShowAnswer(false);
    setCompleted(false);
    toast.message("Session reset", {
      description: "All flashcards are reshuffled.",
    });
  };

  if (topics.length === 0)
    return (
      <div className="flex flex-col items-center justify-center py-24 text-zinc-400">
        <Header id={HeaderId.Study} />
        <Database size={36} className="mb-4 text-indigo-400" />
        <h2 className="text-xl font-semibold text-zinc-200 mb-2">
          No Flashcards Found
        </h2>
        <p className="text-zinc-500 text-sm mb-6 text-center max-w-sm">
          Go to <span className="text-indigo-400 font-medium">/manage</span> to
          import your dataset.
        </p>
        <Button
          asChild
          className="bg-indigo-600 hover:bg-indigo-500 text-white"
        >
          <a href="/manage">Go to Manage</a>
        </Button>
      </div>
    );

  return (
    <div className="flex items-start gap-8">
      {/* Study area */}
      <div className="flex-1 flex flex-col items-center">
        <Header id={HeaderId.Study} />
        {completed ? (
          <div className="text-center space-y-6 py-12">
            <h2 className="text-2xl text-green-400 font-semibold">
              ✅ You reviewed all flashcards!
            </h2>
            <Button
              variant="outline"
              onClick={handleReset}
              className="flex items-center gap-2 border-indigo-500 text-indigo-400 hover:bg-indigo-500 hover:text-white transition"
            >
              <RefreshCcw size={18} />
              Reset Session
            </Button>
          </div>
        ) : current ? (
          <div className="flex flex-col items-center space-y-6 w-full">
            <div className="text-lg text-indigo-300 font-medium">
              {current.topicName}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.flashcardId + String(showAnswer)}
                initial={{ opacity: 0, rotateY: 90 }}
                animate={{ opacity: 1, rotateY: 0 }}
                exit={{ opacity: 0, rotateY: -90 }}
                transition={{ duration: 0.25 }}
              >
                <Card
                  onClick={handleFlip}
                  className="w-full max-w-[520px] min-h-[260px] bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 rounded-2xl cursor-pointer shadow-2xl transition-all duration-300 flex items-center justify-center"
                >
                  <CardContent className="text-center text-lg font-medium p-6">
                    <p className="text-xl text-zinc-100">
                      {showAnswer ? current.back : current.front}
                    </p>
                    <p className="mt-3 text-xs text-zinc-500">
                      {showAnswer
                        ? "Click or press N to go next"
                        : "Click or press Enter to flip"}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-center items-center gap-3">
              <Button
                onClick={handleNext}
                className="cursor-pointer flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl px-6 py-2 shadow-lg transition"
              >
                <ArrowRight size={18} />
                Next
              </Button>
              <Button
                variant="outline"
                onClick={handleReset}
                className="cursor-pointer flex items-center gap-2 border-zinc-600 text-white bg-zinc-800 hover:bg-zinc-900 hover:text-white transition"
              >
                <RefreshCcw size={16} />
                Reset
              </Button>
            </div>
          </div>
        ) : (
          <p className="text-zinc-500 animate-pulse py-12">
            Loading flashcards...
          </p>
        )}

        <footer className="mt-10 text-xs text-zinc-600 text-center">
          Press <kbd className="px-1 bg-zinc-800 rounded">Enter</kbd> to flip,
          <kbd className="px-1 bg-zinc-800 rounded ml-1">N</kbd> for next,
          <kbd className="px-1 bg-zinc-800 rounded ml-1">R</kbd> to reset
        </footer>
      </div>

      {/* Passed List */}
      {passed.length > 0 && (
        <div className="w-[340px]">
          <h3 className="text-sm font-semibold mb-3 text-zinc-400 flex items-center gap-2">
            <CheckCircle size={16} className="text-green-400" />
            Passed ({passed.length})
          </h3>
          <ul className="space-y-2 max-h-[60vh] overflow-y-auto pr-2">
            {passed.map((p) => (
              <li
                key={p.flashcardId}
                className="bg-zinc-900 border border-zinc-800 rounded-xl p-3 flex justify-between gap-3"
              >
                <span className="text-sm text-zinc-200">{p.front}</span>
                <span className="text-xs text-zinc-500 shrink-0">
                  {p.topicName}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
