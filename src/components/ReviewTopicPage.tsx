"use client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useFlashcardsStore } from "@/store/flashcardsStore";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import DenisCard from "./DenisCard";
import { HeaderId } from "../types";
import Header from "./Header";

export default function TopicReview() {
  const { topicId } = useParams();
  const navigate = useNavigate();
  const { getTopicById } = useFlashcardsStore();
  const topic = getTopicById(topicId as string);

  const [selectedCard, setSelectedCard] = useState<{
    front: string;
    back: string;
  } | null>(null);

  if (!topic) {
    return (
      <div className="flex flex-col items-center justify-center py-24">
        <p className="text-zinc-400 mb-6 text-lg">Topic not found.</p>
        <Button
          variant="outline"
          onClick={() => navigate("/review")}
          className="flex items-center gap-2 border-zinc-700 text-zinc-300 hover:bg-zinc-800 text-sm"
        >
          <ArrowLeft size={16} />
          Back to Review
        </Button>
      </div>
    );
  }

  return (
    <>
      {/* Grid */}
      <Header id={HeaderId.ReviewTopic} />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 place-items-center p-4">
        {topic.flashcards.map((fc) => (
          <DenisCard
            key={fc.flashcardId}
            onClick={() => setSelectedCard(fc)}
            title={fc.front}
          />
        ))}
      </div>

      {/* Modal */}
      <Dialog open={!!selectedCard} onOpenChange={() => setSelectedCard(null)}>
        <DialogContent className="bg-zinc-900 border border-zinc-800 text-zinc-100 h-96 max-w-4xl rounded-xl flex flex-col justify-center items-center">
          <DialogHeader>
            <DialogTitle className="text-lg font-semibold text-zinc-100 leading-snug">
              {selectedCard?.front}
            </DialogTitle>
          </DialogHeader>
          <div className="mt-6 text-xl text-zinc-300 leading-relaxed whitespace-pre-line">
            {selectedCard?.back}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
