import { createBrowserRouter } from "react-router";
import App from "./App";
import FlashcardTrainer from "./components/FlashcardTrainer";
import Home from "./components/Home";
import ManagePage from "./components/ManagePage";
import ReviewPage from "./components/ReviewPage";
import ReviewTopicPage from "./components/ReviewTopicPage";

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <App />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "/study",
          element: <FlashcardTrainer />,
        },
        {
          path: "/review",
          element: <ReviewPage />,
        },
        {
          path: "/review/:topicId",
          element: <ReviewTopicPage />,
        },
        {
          path: "/manage",
          element: <ManagePage />,
        },
      ],
    },
  ],
  {
    basename: "/flashcards", // 👈 your GitHub repo name here
  }
);

export default router;
