
export interface NutritionData {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber?: number;
  sugar?: number;
  sodium?: number;
}

export interface VitaminScore {
  name: string;
  score: number | null;
}

export interface HealthScoreResult {
  overallScore: number;
  satietyScore: number;
  proteinScore: number;
  micronutrientScore: number;
  fiberScore: number;
  category?: string;
  vitamins: VitaminScore[];
  summary: string;
  scientificBacking: string;
  pros: string[];
  cons: string[];
  foodName?: string;
  macros?: NutritionData;
  citations: string[];
}

export interface AppState {
  image: string | null;
  manualData: NutritionData;
  searchQuery: string;
  isAnalyzing: boolean;
  result: HealthScoreResult | null;
  error: string | null;
}
