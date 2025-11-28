import { GoogleGenAI, Type, Schema } from '@google/genai';
import { OutfitResponse } from '../types';


if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const clothingItemSchema = {
    type: Type.OBJECT,
    properties: {
        name: { type: Type.STRING, description: "Nome específico da peça (ex: 'Camiseta Básica Branca')" },
        category: { type: Type.STRING, description: "Categoria (ex: 'Camiseta', 'Calça', 'Jaqueta')" },
        description: { type: Type.STRING, description: "Descrição detalhada da peça e como usá-la" },
        suggestedPrice: { type: Type.STRING, description: "Preço estimado em reais (R$ XX,XX)" },
        store: { type: Type.STRING, description: "Loja sugerida para compra" },
        versatility: { type: Type.STRING, description: "'alta', 'média' ou 'baixa'" },
        combinations: { type: Type.ARRAY, items: { type: Type.STRING }, description: "2-3 sugestões de como combinar esta peça" },
    },
    required: ["name", "category", "description", "suggestedPrice", "store", "versatility", "combinations"],
};

const wardrobeAnalysisSchema = {
    type: Type.OBJECT,
    properties: {
        detected_style: { type: Type.STRING, description: "Estilo predominante detectado (ex: 'Minimalista Urbano', 'Streetwear Moderno')" },
        color_palette: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Cores predominantes identificadas" },
        key_elements: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Elementos-chave do estilo (ex: 'oversized', 'monocromático')" },
    },
    required: ["detected_style", "color_palette", "key_elements"],
};

const wardrobeLevelSchema = {
    type: Type.OBJECT,
    properties: {
        level_name: { type: Type.STRING, description: "'Básico', 'Médio' ou 'Premium'" },
        total_pieces: { type: Type.NUMBER, description: "Total de peças neste nível" },
        estimated_budget: { type: Type.STRING, description: "Orçamento total estimado (R$ XXXX,XX)" },
        items: {
            type: Type.ARRAY,
            items: clothingItemSchema,
            description: "Array com TODAS as peças deste nível, incluindo camisetas, calças, jaquetas, calçados, etc."
        },
    },
    required: ["level_name", "total_pieces", "estimated_budget", "items"],
};

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        wardrobe_analysis: { ...wardrobeAnalysisSchema, description: "Análise do estilo detectado nas imagens" },
        basico: { ...wardrobeLevelSchema, description: "Guarda-roupa Básico (25-35 peças)" },
        medio: { ...wardrobeLevelSchema, description: "Guarda-roupa Médio (45-60 peças)" },
        premium: { ...wardrobeLevelSchema, description: "Guarda-roupa Premium (70-100+ peças)" },
    },
    required: ["wardrobe_analysis", "basico", "medio", "premium"],
};


const fileToGenerativePart = (base64: string, mimeType: string) => {
    return {
        inlineData: {
            data: base64,
            mimeType
        },
    };
};

export const generateStyleSuggestion = async (
    images: string[],
    stores: string,
    measurements: { top: string, bottom: string, shoe: string }
): Promise<OutfitResponse> => {

    const imageParts = images.map(imgData => {
        const [header, data] = imgData.split(',');
        const mimeType = header.match(/:(.*?);/)?.[1] ?? 'image/jpeg';
        return fileToGenerativePart(data, mimeType);
    });

    const prompt = `
        **MISSÃO: PERSONAL STYLIST E CONSULTORIA DE GUARDA-ROUPA**

        **OBJETIVO:** Analisar as imagens de inspiração para identificar o estilo predominante do usuário e criar uma lista completa de compras personalizada de guarda-roupa em 3 níveis: Básico, Médio e Premium.

        **ANÁLISE DE ESTILO:**
        Examine as imagens enviadas e identifique:
        1. **Estilo predominante** (ex: Minimalista, Streetwear, Clássico, Romântico, etc.)
        2. **Paleta de cores** principais
        3. **Elementos-chave** do estilo (oversized, monocromático, etc.)

        **INPUT DO USUÁRIO:**
        - **Imagens:** Looks de inspiração que refletem o estilo desejado
        - **Lojas preferidas:** ${stores || "Use lojas brasileiras populares como Renner, C&A, Riachuelo, Zara, Amaro"}
        - **Tamanhos:** Parte de Cima: ${measurements.top || "N/A"}, Baixo: ${measurements.bottom || "N/A"}, Calçado: ${measurements.shoe || "N/A"}

        **ESTRUTURA DO GUARDA-ROUPA POR NÍVEL:**

        ### BÁSICO (25-35 peças total):
        - 5-7 camisetas/blusas básicas
        - 2-3 camisas/blusas arrumadas
        - 2 tricôs/sobreposições
        - 2 calças jeans
        - 2 calças de tecido
        - 1 saia (opcional)
        - 1 vestido versátil
        - 1 jaqueta leve
        - 1 blazer neutro
        - 1 tênis versátil
        - 1 sapato elegante
        - 1 bota/complementar
        - 1 bolsa neutra
        - 1 bolsa complementar
        - 2-3 acessórios essenciais

        ### MÉDIO (45-60 peças total):
        - 8-12 camisetas/blusas
        - 4 camisas/arrumadas
        - 3-4 tricôs/sobreposições
        - 3 jeans
        - 3 calças tecido
        - 2 saias
        - 2 vestidos
        - 2 jaquetas
        - 2 blazers
        - 3 calçados versáteis
        - 2 calçados elegantes
        - 2 bolsas
        - 2 bolsas complementares
        - 5-8 acessórios

        ### PREMIUM (70-100+ peças): 
        - 12+ camisetas/blusas
        - 6+ camisas/arrumadas
        - 6-8 tricôs/sobreposições
        - 4 jeans
        - 4 calças tecido
        - 3 saias
        - 3-4 vestidos
        - 3 jaquetas
        - 3 blazers
        - 6-10 calçados
        - 4 bolsas
        - 10+ acessórios

        **PARA CADA PEÇA, FORNEÇA:**
        1. **name:** Nome específico e descritivo (ex: "Camiseta Básica Branca de Algodão")
        2. **category:** Categoria da peça
        3. **description:** Descrição detalhada de COMO e QUANDO usar esta peça
        4. **suggestedPrice:** Preço estimado realista em R$
        5. **store:** Loja brasileira onde encontrar
        6. **versatility:** "alta", "média" ou "baixa"
        7. **combinations:** Array com 2-3 sugestões práticas de combinação

        **REGRAS IMPORTANTES:**
        - Mantenha o estilo **coerente** com as imagens analisadas
        - Use a **paleta de cores** identificada
        - Seja **realista** com preços brasileiros
        - Para Básico: peças acessíveis e versáteis (R$ 39-89)
        - Para Médio: qualidade intermediária (R$ 79-149)
        - Para Premium: maior qualidade (R$ 129-249)
        - **PRIORIDADE MÁXIMA:** Garanta que CADA peça tenha **2-3 combinações PRÁTICAS e ESPECÍFICAS**
        - As combinações devem mencionar outras peças do mesmo nível quando possível
        - Seja criativo e útil nas sugestões de combinação

        **FORMATO:** Retorne JSON seguindo exatamente o schema fornecido.
    `;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: { parts: [...imageParts, { text: prompt }] },
        config: {
            responseMimeType: "application/json",
            responseSchema: responseSchema,
        },
    });

    const jsonText = response.text.trim();
    const wardrobeResponse = JSON.parse(jsonText) as OutfitResponse;

    return wardrobeResponse;
};