"use client";
import { motion } from "motion/react";
import { BookOpen, Code, RotateCcw } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useNavigate } from "react-router";
// If Next.js, replace with `import Link from "next/link"`

export default function Home() {
  const navigate = useNavigate(); // Remove if using Next.js + <Link>

  const cards = [
    {
      id: "manage",
      title: "Manage Flashcards",
      description: "Import and manage your flashcards.",
      icon: <Code size={36} className="text-blue-400" />,
      path: "/manage",
    },
    {
      id: "study",
      title: "Study Mode",
      description: "Go through flashcards one by one and learn effectively.",
      icon: <BookOpen size={36} className="text-indigo-400" />,
      path: "/study",
    },
    {
      id: "review",
      title: "Review All Cards",
      description: "View all the questions by category.",
      icon: <RotateCcw size={36} className="text-green-400" />,
      path: "/review",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-zinc-950 text-zinc-100 p-6">
      <motion.h1
        className="text-4xl font-bold mb-10 text-center text-indigo-400"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        🎓 Welcome to Denis' Flashcards
      </motion.h1>

      <motion.p
        className="text-zinc-400 mb-12 text-center max-w-lg leading-relaxed"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        Train your mind with interactive flashcards, track your progress, and
        revisit your passed questions anytime.
      </motion.p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 w-full max-w-7xl">
        {cards.map((card) => (
          <motion.div
            key={card.id}
            whileHover={{ scale: 1.05, rotateY: 2 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            onClick={() => navigate(card.path, { replace: false })}
            className="cursor-pointer"
          >
            <Card className="h-82 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 shadow-xl rounded-2xl transition-all duration-300 flex flex-col items-center justify-center text-center p-8">
              <CardContent className="flex flex-col items-center space-y-4">
                <div className="p-4 bg-zinc-800 rounded-full">{card.icon}</div>
                <h2 className="text-2xl font-semibold text-zinc-100">
                  {card.title}
                </h2>
                <p className="text-sm text-zinc-400 max-w-xs">
                  {card.description}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <footer className="mt-16 text-xs text-zinc-600">
        Built with ❤️ by Denis
      </footer>
    </div>
  );
}
