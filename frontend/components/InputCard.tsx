"use client";

import { Activity, LoaderCircle } from "lucide-react";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

type InputCardProps = {
  text: string;
  error?: string;
  isLoading: boolean;
  onTextChange: (value: string) => void;
  onSubmit: () => void;
};

export function InputCard({
  text,
  error,
  isLoading,
  onTextChange,
  onSubmit
}: InputCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
    >
      <Card className="border-white/70 bg-white/[0.78] backdrop-blur">
        <CardHeader>
          <CardTitle>Text sample</CardTitle>
          <CardDescription>
            Share what the person wrote, in one paragraph or more.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <Textarea
            value={text}
            onChange={(event) => onTextChange(event.target.value)}
            placeholder="I feel overwhelmed and tired lately..."
            disabled={isLoading}
          />
          {error ? <p className="text-sm text-rose-600">{error}</p> : null}
          <Button
            className="w-full shadow-lg shadow-teal-900/10 sm:w-auto"
            disabled={isLoading || text.trim().length === 0}
            onClick={onSubmit}
          >
            {isLoading ? (
              <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Activity className="h-4 w-4" aria-hidden="true" />
            )}
            {isLoading ? "Analyzing" : "Analyze text"}
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
