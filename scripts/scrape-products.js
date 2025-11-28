import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
    console.error('❌ GEMINI_API_KEY não configurada');
    process.exit(1);
}

const ai = new GoogleGenAI({ apiKey });

const STORES = [
    {
        name: 'Brunx Ind',
        categories: [
            { name: 'Camisetas', url: 'https://brunxind.com/colecao/camisetas' },
        ]
    },
];

async function analyzeScreenshotWithGemini(screenshotPath, storeName, categoryName) {
    console.log('    🤖 Analisando com Gemini Vision...');

    try {
        const imageData = fs.readFileSync(screenshotPath);
        const base64Image = imageData.toString('base64');

        // Prompt mais simples e direto
        const prompt = `Liste todos os produtos de roupa que você vê nesta imagem.
Para cada produto retorne JSON com: name e price.
Formato: [{"name":"...", "price":"R$ ..."}]
Se não ver produtos, retorne: []`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: {
                parts: [
                    { text: prompt },
                    { inlineData: { data: base64Image, mimeType: 'image/png' } }
                ]
            },
        });

        let text = response.text.trim();
        if (text.includes('```json')) {
            text = text.split('```json')[1].split('```')[0].trim();
        } else if (text.includes('```')) {
            text = text.split('```')[1].split('```')[0].trim();
        }

        const products = JSON.parse(text);
        return Array.isArray(products) ? products.map(p => ({
            ...p,
            store: storeName,
            category: categoryName
        })) : [];

    } catch (error) {
        console.error('    ⚠️ Erro:', error.message);
        return [];
    }
}

async function scrapeStoreViaScreenshot(browser, store) {
    console.log(`\n🔍 Scraping ${store.name}...`);
    const allProducts = [];

    for (const category of store.categories) {
        console.log(`  📂 ${category.name}`);

        try {
            const page = await browser.newPage();
            await page.setViewport({ width: 1920, height: 1080 });
            await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36');

            console.log(`    📍 Carregando...`);
            await page.goto(category.url, { waitUntil: 'networkidle2', timeout: 30000 });

            // DELAY MAIOR
            console.log(`    ⏳ Aguardando 10s...`);
            await new Promise(r => setTimeout(r, 10000));

            // Scroll múltiplo
            console.log(`    📜 Rolando...`);
            for (let i = 0; i < 3; i++) {
                await page.evaluate(s => window.scrollTo(0, (document.body.scrollHeight / 3) * s), i + 1);
                await new Promise(r => setTimeout(r, 2500));
            }

            await page.evaluate(() => window.scrollTo(0, 0));
            await new Promise(r => setTimeout(r, 2000));

            // Screenshot
            const screenshotDir = path.join(__dirname, '..', 'data', 'screenshots');
            if (!fs.existsSync(screenshotDir)) {
                fs.mkdirSync(screenshotDir, { recursive: true });
            }

            const screenshotPath = path.join(screenshotDir, `${store.name.replace(/\s/g, '_')}_${category.name}.png`);

            console.log(`    📸 Screenshot...`);
            await page.screenshot({ path: screenshotPath, fullPage: false }); // Apenas viewport

            const products = await analyzeScreenshotWithGemini(screenshotPath, store.name, category.name);

            console.log(`    ✓ ${products.length} produtos`);
            allProducts.push(...products);

            await page.close();
            await new Promise(r => setTimeout(r, 3000));

        } catch (error) {
            console.error(`    ❌ Erro:`, error.message);
        }
    }

    return allProducts;
}

async function main() {
    console.log('🚀 Scraping via Screenshots + Gemini Vision\n');

    const browser = await puppeteer.launch({
        headless: 'new',
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const allProducts = [];

    for (const store of STORES) {
        try {
            const products = await scrapeStoreViaScreenshot(browser, store);
            allProducts.push(...products);
        } catch (error) {
            console.error(`❌ ${store.name}:`, error.message);
        }
    }

    await browser.close();

    const dataDir = path.join(__dirname, '..', 'data');
    const outputPath = path.join(dataDir, 'products-catalog.json');
    fs.writeFileSync(outputPath, JSON.stringify({
        lastUpdated: new Date().toISOString(),
        totalProducts: allProducts.length,
        products: allProducts
    }, null, 2));

    console.log(`\n✅ Concluído!`);
    console.log(`📦 ${allProducts.length} produtos`);
    console.log(`💾 ${outputPath}\n`);

    if (allProducts.length > 0) {
        console.log('Amostra:');
        allProducts.slice(0, 3).forEach(p => console.log(`  - ${p.name} (${p.price})`));
    }
}

main().catch(console.error);
