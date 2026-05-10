"use client";

import { motion } from "framer-motion";

import { RiskBadge } from "@/components/RiskBadge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { PredictionResponse } from "@/lib/types";

type ResultCardProps = {
  result: PredictionResponse | null;
};

export function ResultCard({ result }: ResultCardProps) {
  if (!result) {
    return null;
  }

  const confidencePercent = Math.round(result.confidence * 100);
  const label = result.predicted_label === "stress" ? "Stress" : "No stress";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.38, ease: "easeOut" }}
    >
      <Card className="border-white/70 bg-white/[0.86] backdrop-blur">
        <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0">
          <div>
            <CardDescription>Prediction</CardDescription>
            <CardTitle className="mt-1 text-3xl">{label}</CardTitle>
          </div>
          <RiskBadge level={result.risk_level} />
        </CardHeader>
        <CardContent className="space-y-5">
          <div>
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="font-medium text-slate-700">Confidence</span>
              <span className="font-semibold text-slate-950">
                {confidencePercent}%
              </span>
            </div>
            <Progress value={confidencePercent} />
          </div>
          <div className="grid gap-3 rounded-md bg-slate-50/80 p-4 text-sm text-slate-600 sm:grid-cols-2">
            <div>
              <span className="block text-slate-500">Risk level</span>
              <span className="font-medium capitalize text-slate-900">
                {result.risk_level}
              </span>
            </div>
            <div>
              <span className="block text-slate-500">Threshold used</span>
              <span className="font-medium text-slate-900">
                {result.threshold_used.toFixed(2)}
              </span>
            </div>
          </div>
          <p className="text-xs leading-6 text-slate-500">
            This tool is not a medical diagnosis. It can support screening or
            reflection, but clinical decisions should involve a qualified
            professional.
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
