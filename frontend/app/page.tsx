"use client";

import { useState } from "react";

import { Hero } from "@/components/Hero";
import { InputCard } from "@/components/InputCard";
import { ResultCard } from "@/components/ResultCard";
import { predictStress } from "@/lib/api";
import type { PredictionResponse } from "@/lib/types";

export default function Home() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<PredictionResponse | null>(null);
  const [error, setError] = useState<string>();
  const [isLoading, setIsLoading] = useState(false);

  async function handleAnalyze() {
    const trimmed = text.trim();
    if (!trimmed) {
      return;
    }

    setIsLoading(true);
    setError(undefined);

    try {
      const prediction = await predictStress(trimmed);
      setResult(prediction);
    } catch {
      setError("Unable to reach the prediction service. Please try again.");
      setResult(null);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="min-h-screen px-5 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-5xl flex-col justify-center gap-9">
        <Hero />
        <section className="mx-auto flex w-full max-w-2xl flex-col items-center gap-6">
          <div className="w-full">
            <InputCard
              text={text}
              error={error}
              isLoading={isLoading}
              onTextChange={setText}
              onSubmit={handleAnalyze}
            />
          </div>
          <div className="w-full">
            <ResultCard result={result} />
          </div>
        </section>
      </div>
    </main>
  );
}
