import React from "react";
import Navbar from "./components/Navbar.jsx";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-black flex flex-col">
      {/* top navbar */}
      <Navbar />

      {/* main content */}
      <main className="flex-1 mx-auto w-full max-w-5xl p-6">
        <h1 className="text-3xl font-bold">Weekly Planner</h1>
        <p className="mt-2 text-gray-600">
          Fresh Vite + Tailwind 4.1 setup. Let’s start building your planner 🚀
        </p>
      </main>
    </div>
  );
}
