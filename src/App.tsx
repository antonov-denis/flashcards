import { Outlet } from "react-router";
import { Toaster } from "sonner";

function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans antialiased flex flex-col items-center justify-center">
      <main className="mx-auto max-w-6xl px-6 py-8">
        <Outlet />
      </main>
      <Toaster richColors position="top-center" theme="dark" />
    </div>
  );
}

export default App;
