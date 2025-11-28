import { GoogleGenAI } from '@google/genai';
import fs from 'fs';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
    console.error('❌ GEMINI_API_KEY não encontrada');
    process.exit(1);
}

const ai = new GoogleGenAI({ apiKey });

async function testGeminiVision() {
    console.log('🧪 Testando Gemini Vision com screenshot da Brunx...\n');

    const screenshotPath = './data/screenshots/Brunx_Ind_Camisetas.png';

    if (!fs.existsSync(screenshotPath)) {
        console.error(`❌ Screenshot não encontrado: ${screenshotPath}`);
        process.exit(1);
    }

    const imageData = fs.readFileSync(screenshotPath);
    const base64Image = imageData.toString('base64');

    const prompt = `
Analise esta imagem de uma loja online de roupas.

Liste TODOS os produtos de roupa que você consegue ver na imagem.

Para cada produto, extraia:
- Nome do produto
- Preço (se visível)

Retorne APENAS um array JSON válido, exemplo:
[
  {"name": "Camiseta X", "price": "R$ 99,90"},
  {"name": "Regata Y", "price": "R$ 79,90"}
]

Se não ver nenhum produto, retorne: []
`;

    try {
        console.log('📤 Enviando para Gemini...\n');

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: {
                parts: [
                    { text: prompt },
                    {
                        inlineData: {
                            data: base64Image,
                            mimeType: 'image/png'
                        }
                    }
                ]
            },
        });

        const text = response.text.trim();

        console.log('📥 Resposta completa do Gemini:');
        console.log('─'.repeat(60));
        console.log(text);
        console.log('─'.repeat(60));
        console.log('\n');

        // Tentar parsear JSON
        console.log('🔍 Tentando extrair JSON...\n');

        let jsonText = text;
        if (text.includes('```json')) {
            jsonText = text.split('```json')[1].split('```')[0].trim();
            console.log('✓ Extraído de bloco ```json```');
        } else if (text.includes('```')) {
            jsonText = text.split('```')[1].split('```')[0].trim();
            console.log('✓ Extraído de bloco ```');
        } else if (text.startsWith('[')) {
            console.log('✓ Resposta já é JSON puro');
        } else {
            console.log('⚠️  Resposta não está em formato JSON reconhecido');
        }

        try {
            const products = JSON.parse(jsonText);
            console.log('\n✅ JSON parseado com sucesso!');
            console.log(`📦 Produtos encontrados: ${products.length}\n`);

            if (products.length > 0) {
                console.log('Amostraprodutos:');
                products.slice(0, 5).forEach((p, i) => {
                    console.log(`  ${i + 1}. ${p.name} - ${p.price || 'Sem preço'}`);
                });
            }
        } catch (parseError) {
            console.log('\n❌ Erro ao fazer parse do JSON:');
            console.log(parseError.message);
            console.log('\nTexto que tentamos parsear:');
            console.log(jsonText);
        }

    } catch (error) {
        console.error('❌ Erro ao chamar Gemini:', error.message);
    }
}

testGeminiVision();
