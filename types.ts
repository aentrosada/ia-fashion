// Interfaces para item de roupa
export interface ClothingItem {
  name: string;
  category: string;
  description: string;
  suggestedPrice: string;
  store: string;
  versatility: 'alta' | 'média' | 'baixa';
  combinations: string[];
}

// Análise de guarda-roupa
export interface WardrobeAnalysis {
  detected_style: string;
  color_palette: string[];
  key_elements: string[];
}

// Nível de guarda-roupa (Básico, Médio, Premium)
export interface WardrobeLevel {
  level_name: 'Básico' | 'Médio' | 'Premium';
  total_pieces: number;
  estimated_budget: string;
  items: ClothingItem[];  // Todas as peças em um único array
}

// Resposta completa do guarda-roupa
export interface WardrobeResponse {
  wardrobe_analysis: WardrobeAnalysis;
  basico: WardrobeLevel;
  medio: WardrobeLevel;
  premium: WardrobeLevel;
}

// Mantendo para compatibilidade (não usado mais)
export interface Outfit {
  Top?: ClothingItem;
  Bottom?: ClothingItem;
  Shoes?: ClothingItem;
  Accessory?: ClothingItem;
}

export interface OutfitResponse extends WardrobeResponse { }
