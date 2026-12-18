export type DifficultyLevel = "Easy" | "Medium" | "Challenging";

export type ProjectCategory =
  | "Plastic Reuse"
  | "Paper Crafts"
  | "Old Clothes"
  | "Glass Transformation"
  | "Home Decor"
  | "DIY Furniture";

export interface DiyStep {
  title: string;
  detail: string;
}

export interface TransformationIdea {
  id: string;
  title: string;
  tagline: string;
  difficulty: DifficultyLevel;
  estimatedTime: string;
  requiredMaterials: string[];
  steps: DiyStep[];
  safetyPrecautions: string[];
  environmentalBenefit: string;
  estimatedWasteSavedKg: number;
}

export interface AnalysisResult {
  objectName: string;
  material: string;
  conditionSummary: string;
  estimatedWeightKg: number;
  ideas: TransformationIdea[];
}

export interface DiscoveryProject {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  difficulty: DifficultyLevel;
  estimatedTime: string;
  sourceItem: string;
  image?: string;
  illustrationKey?: "paper" | "furniture" | "decor" | "plastic";
  requiredMaterials: string[];
  steps: DiyStep[];
  safetyPrecautions: string[];
  environmentalBenefit: string;
  estimatedWasteSavedKg: number;
}

export interface BeforeAfterExample {
  id: string;
  beforeLabel: string;
  afterLabel: string;
  beforeMaterial: string;
  beforeWeight: string;
  afterUsage: string;
  afterImage: string;
  beforeKey: "bottle" | "jeans" | "jar" | "cardboard";
  linkedProjectId: string;
}

export interface EcoStats {
  itemsReused: number;
  projectsCompleted: number;
  estimatedWasteAvoidedKg: number;
  completedProjectIds: string[];
  categoryCounts: Record<string, number>;
}
