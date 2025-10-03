import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Flashcard {
  flashcardId: string;
  front: string;
  back: string;
  topicName?: string;
  topicId?: string;
}

export interface Topic {
  topicId: string;
  topicName: string;
  flashcards: Flashcard[];
}

export type FlashcardsData = Topic[];

interface FlashcardsState {
  topics: Topic[];
  importData: (data: FlashcardsData) => void;
  resetStore: () => void;
  getTopicById: (id: string) => Topic | undefined;
  getFlashcardById: (flashcardId: string) => Flashcard | undefined;
}

export const useFlashcardsStore = create<FlashcardsState>()(
  persist(
    (set, get) => ({
      topics: [],

      importData: (data) => {
        set({ topics: data });
      },

      resetStore: () => {
        set({ topics: [] });
      },

      getTopicById: (id) => {
        const { topics } = get();
        return topics.find((t) => t.topicId === id);
      },

      getFlashcardById: (flashcardId) => {
        const { topics } = get();
        for (const topic of topics) {
          const found = topic.flashcards.find(
            (f) => f.flashcardId === flashcardId
          );
          if (found) return found;
        }
        return undefined;
      },
    }),
    {
      name: "flashcards-store",
    }
  )
);
