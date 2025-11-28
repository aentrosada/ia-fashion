<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# AI Fashion Stylist - Busca de Produtos Reais! 🛍️

Seu estilista pessoal com IA que não apenas sugere looks, mas também encontra produtos reais nas suas lojas favoritas!

View your app in AI Studio: https://ai.studio/apps/drive/1ECPxP-LqnOnwY0WJcSGeKJ5J25nyhrIO

## ✨ Funcionalidades

- 📸 Análise de estilo baseada em imagens de inspiração
- 🤖 Sugestões personalizadas usando Gemini AI
- 🛒 **NOVO:** Busca automática de produtos reais com links diretos
- 💰 3 variações de looks: Sugerido, Econômico e Premium
- 🏪 Suporte para 11+ lojas brasileiras

## 🏪 Lojas Suportadas

**Streetwear:**
- Basyc, Moletonia, Brunx Ind, Monte Leste, Fire Apparel, Knulu, Hilf Streetwear, Toronto Streetwear

**Grandes Redes:**
- Renner, C&A, Riachuelo, Zara, Amaro, Dafiti, e mais!

## 🚀 Run Locally

**Prerequisites:** Node.js

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure API Keys in `.env.local`:**
   ```env
   GEMINI_API_KEY=sua_chave_gemini_aqui
   SERPAPI_KEY=sua_chave_serpapi_aqui_opcional
   ```
   
   **Obter API Keys:**
   - Gemini API: https://aistudio.google.com/app/apikey (OBRIGATÓRIO)
   - SerpAPI: https://serpapi.com/ (OPCIONAL - para busca de produtos reais)

   > **Nota:** A aplicação funciona sem o SerpAPI, mas não buscará produtos automaticamente.

3. **Run the app:**
   ```bash
   npm run dev
   ```

4. **Acesse:** http://localhost:3000

## 💡 Como Usar

1. Faça upload de 1-5 imagens de looks que você gosta
2. (Opcional) Informe suas lojas preferidas
3. Preencha seus tamanhos
4. Clique em "Gerar Sugestão de Look"
5. Veja produtos reais com preços e links diretos! 🎉

## 🔧 Tecnologias

- React 19 + TypeScript
- Vite
- Google Gemini AI (gemini-2.5-flash)
- SerpAPI (Google Shopping) - opcional
