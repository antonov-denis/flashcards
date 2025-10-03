import { useMemo } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeaderId } from "../types";

/**
 * Header config shape.
 */
type HeaderConfig = {
  title: string;
  showBack: boolean;
  /** Path or history delta. Defaults to -1 (history back) */
  backTo?: string | number;
};

/**
 * Hard-coded header configs for the four pages.
 */
const HEADER_CONFIG: Record<HeaderId, HeaderConfig> = {
  [HeaderId.Manage]: {
    title: "Manage Flashcards",
    showBack: true,
    backTo: -1,
  },
  [HeaderId.Study]: {
    title: "Study",
    showBack: true,
    backTo: -1,
  },
  [HeaderId.Review]: {
    title: "Review Topics",
    showBack: true,
    backTo: -1,
  },
  [HeaderId.ReviewTopic]: {
    // You can override this title from the page when you know the topic name
    title: "Topic",
    showBack: true,
    backTo: "/review",
  },
};

type HeaderProps = {
  /** Pick which config to use */
  id: HeaderId;
  /** Optional overrides */
  title?: string;
  backTo?: string | number;
  showBack?: boolean;
};

/**
 * Minimal, shared header with a Back button and Title.
 * Uses Tailwind (dark theme) and shadcn Button.
 */
export function Header({ id, title, backTo, showBack }: HeaderProps) {
  const navigate = useNavigate();

  const cfg = useMemo(() => {
    const base = HEADER_CONFIG[id];
    return {
      title: title ?? base.title,
      showBack: showBack ?? base.showBack,
      backTo: backTo ?? base.backTo ?? -1,
    };
  }, [id, title, backTo, showBack]);

  const handleBack = () => {
    if (typeof cfg.backTo === "string") navigate(cfg.backTo);
    else navigate(cfg.backTo);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-zinc-950/80 backdrop-blur">
      <div className="mx-auto max-w-6xl py-4 flex items-center gap-4">
        {cfg.showBack && (
          <Button
            variant="outline"
            onClick={handleBack}
            className="h-9 px-3 border-none hover:bg-zinc-800 bg-zinc-800 rounded-full"
          >
            <ArrowLeft color="#ececec" size={16} />
          </Button>
        )}
        <h1 className="text-xl sm:text-2xl font-semibold text-zinc-100 leading-tight">
          {cfg.title}
        </h1>
      </div>
    </header>
  );
}

export default Header;
