import { Button } from "@/components/ui/button";
import { useFlashcardsStore } from "@/store/flashcardsStore";
import { ArrowRight, Database } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router";
import DenisCard from "./DenisCard";
import Header from "./Header";
import { HeaderId } from "../types";

export default function ReviewPage() {
  const { topics } = useFlashcardsStore();

  if (topics.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-zinc-100">
        <Header id={HeaderId.Review} />
        <Database size={32} className="text-zinc-600 mb-4" />
        <h1 className="text-xl font-medium mb-2">No Topics Found</h1>
        <p className="text-sm text-zinc-500 mb-6 text-center max-w-sm">
          You haven’t imported any flashcards yet. Go to <code>/manage</code> to
          import your dataset.
        </p>
        <Button
          asChild
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm"
        >
          <Link to="/manage">Go to Manage</Link>
        </Button>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center justify-center"
    >
      <Header id={HeaderId.Review} backTo={"/"} />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4">
        {topics.map((topic) => (
          <Link key={topic.topicId} to={`${topic.topicId}`}>
            <DenisCard
              title={topic.topicName}
              lede={`${topic.flashcards.length} flashcards`}
              Icon={ArrowRight}
            />
          </Link>
        ))}
      </div>
    </motion.div>
  );
}
