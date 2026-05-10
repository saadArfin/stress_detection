export type PredictionRequest = {
  text: string;
};

export type RiskLevel = "low" | "moderate" | "high";

export type PredictionResponse = {
  predicted_label: "stress" | "no_stress";
  confidence: number;
  risk_level: RiskLevel;
  threshold_used: number;
};
