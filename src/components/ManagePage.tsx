import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useFlashcardsStore } from "@/store/flashcardsStore";
import { Database, FileJson, RefreshCcw, Upload } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import Header from "./Header";
import { HeaderId } from "@/types";

export default function ManagePage() {
  const { topics, importData, resetStore } = useFlashcardsStore();
  const [jsonInput, setJsonInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const totalFlashcards = topics.reduce(
    (sum, t) => sum + t.flashcards.length,
    0
  );

  const handleImportText = () => {
    try {
      const parsed = JSON.parse(jsonInput);
      if (!Array.isArray(parsed)) throw new Error("Root must be an array.");
      importData(parsed);
      setJsonInput("");
      setError(null);
      toast.success("Import successful", {
        description: `Loaded ${parsed.length} topics.`,
      });
    } catch {
      setError("Invalid JSON format. Ensure it's an array of topics.");
      toast.error("Import failed", {
        description: "Your JSON could not be parsed.",
      });
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();

    const promise = new Promise<void>((resolve, reject) => {
      reader.onload = () => {
        try {
          const content = String(reader.result || "");
          const parsed = JSON.parse(content);
          if (!Array.isArray(parsed)) throw new Error("Root must be an array.");
          importData(parsed);
          resolve();
        } catch {
          reject(new Error("Invalid JSON file"));
        }
      };
      reader.onerror = () => reject(new Error("File read error"));
    });

    reader.readAsText(file);
    await toast.promise(promise, {
      loading: "Importing JSON…",
      success: "File imported successfully",
      error: "Import failed. Please check your JSON file.",
    });
  };

  return (
    <div className="flex flex-col items-center">
      {/* Import JSON */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.05 }}
        className="w-full max-w-3xl"
      >
        <Header id={HeaderId.Manage} />
        <Card className="bg-zinc-900 border-zinc-800 shadow-xl rounded-2xl">
          <CardContent className="p-6 space-y-4">
            <div className="flex items-center gap-2 mb-1">
              <FileJson className="text-indigo-400" size={20} />
              <h2 className="text-lg font-semibold text-zinc-200">
                Import Flashcards JSON
              </h2>
            </div>

            <p className="text-sm text-zinc-500">
              Paste your JSON below or upload a <code>.json</code> file.
            </p>

            <Textarea
              placeholder="Paste JSON here…"
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
              rows={10}
              className="font-mono text-sm text-white"
            />

            {error && (
              <p className="text-red-400 text-sm bg-red-950/40 px-3 py-2 rounded-lg border border-red-800">
                {error}
              </p>
            )}

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button
                onClick={handleImportText}
                disabled={!jsonInput.trim()}
                className="bg-indigo-600 hover:bg-indigo-500 text-white flex items-center gap-2 flex-1"
              >
                <Upload size={16} />
                Import from Text
              </Button>

              <label className="flex-1">
                <div className="w-full cursor-pointer rounded-lg border border-zinc-700 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 py-2 text-sm text-center transition">
                  Upload JSON File
                </div>
                <Input
                  type="file"
                  accept=".json,application/json"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Summary */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.1 }}
        className="w-full max-w-3xl mt-8"
      >
        <Card className="bg-zinc-900 border-zinc-800 rounded-2xl">
          <CardContent className="p-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Database size={24} className="text-green-400" />
              <div>
                <h3 className="text-lg font-semibold text-zinc-200">
                  Current Dataset
                </h3>
                <p className="text-sm text-zinc-500">
                  {topics.length === 0
                    ? "No data loaded yet."
                    : `Loaded ${topics.length} topics and ${totalFlashcards} flashcards.`}
                </p>
              </div>
            </div>

            {topics.length > 0 && (
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button
                    variant="outline"
                    className="border-red-500 text-red-400 hover:bg-red-500 hover:text-white transition"
                  >
                    <RefreshCcw size={16} className="mr-2" />
                    Reset Store
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent className="bg-zinc-900 border-zinc-800 text-zinc-100">
                  <AlertDialogHeader>
                    <AlertDialogTitle>Reset all data?</AlertDialogTitle>
                    <AlertDialogDescription className="text-zinc-400">
                      This will remove all topics and flashcards from local
                      storage. This action cannot be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel className="bg-zinc-800 text-zinc-200 border-zinc-700">
                      Cancel
                    </AlertDialogCancel>
                    <AlertDialogAction
                      className="bg-red-600 hover:bg-red-500 text-white"
                      onClick={() => {
                        resetStore();
                        toast.message("Store reset", {
                          description: "All flashcards have been removed.",
                        });
                      }}
                    >
                      Confirm Reset
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
