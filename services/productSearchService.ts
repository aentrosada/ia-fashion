import { getJson } from "serpapi";

export interface Product {
    name: string;
    price: string;
    link: string;
    image: string;
    store: string;
    position?: number;
}

interface SerpAPIResult {
    shopping_results?: Array<{
        position: number;
        title: string;
        link: string;
        product_link?: string;
        source: string;
        price: string;
        extracted_price?: number;
        thumbnail?: string;
        delivery?: string;
    }>;
}

// Cache simples em memória (1 hora)
const cache = new Map<string, { data: Product[]; timestamp: number }>();
const CACHE_DURATION = 60 * 60 * 1000; // 1 hora

/**
 * Busca produtos no Google Shopping usando SerpAPI
 * @param query Termo de busca (ex: "camiseta oversized branca")
 * @param options Opções de busca
 * @returns Array de produtos encontrados
 */
export const searchProducts = async (
    query: string,
    options: {
        maxResults?: number;
        location?: string;
    } = {}
): Promise<Product[]> => {
    const { maxResults = 5, location = "Brazil" } = options;

    // Verificar cache
    const cacheKey = `${query}-${location}`;
    const cached = cache.get(cacheKey);
    if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
        console.log(`[ProductSearch] Cache hit for: ${query}`);
        return cached.data.slice(0, maxResults);
    }

    // Verificar se API key está configurada
    const apiKey = process.env.SERPAPI_KEY;
    if (!apiKey) {
        console.warn('[ProductSearch] SERPAPI_KEY not configured, returning empty results');
        return [];
    }

    try {
        console.log(`[ProductSearch] Searching for: ${query}`);

        const params = {
            api_key: apiKey,
            engine: "google_shopping",
            q: query,
            location: location,
            gl: "br", // País: Brasil
            hl: "pt", // Idioma: Português
            google_domain: "google.com.br",
            num: maxResults.toString(),
        };

        const results = await getJson(params) as SerpAPIResult;

        if (!results.shopping_results || results.shopping_results.length === 0) {
            console.warn(`[ProductSearch] No results found for: ${query}`);
            return [];
        }

        const products: Product[] = results.shopping_results.map((item) => ({
            name: item.title,
            price: item.price,
            link: item.product_link || item.link,
            image: item.thumbnail || '',
            store: item.source,
            position: item.position,
        }));

        // Salvar no cache
        cache.set(cacheKey, { data: products, timestamp: Date.now() });

        console.log(`[ProductSearch] Found ${products.length} products for: ${query}`);
        return products.slice(0, maxResults);

    } catch (error) {
        console.error(`[ProductSearch] Error searching for "${query}":`, error);
        return [];
    }
};

/**
 * Busca produtos para todos os itens de um outfit
 * @param outfit Objeto com Top, Bottom, Shoes, Accessory
 * @returns Objeto com produtos encontrados para cada item
 */
export const searchOutfitProducts = async (outfit: {
    Top?: { search_query: string };
    Bottom?: { search_query: string };
    Shoes?: { search_query: string };
    Accessory?: { search_query: string };
}): Promise<{
    Top?: Product[];
    Bottom?: Product[];
    Shoes?: Product[];
    Accessory?: Product[];
}> => {
    console.log('[ProductSearch] Searching products for outfit...');

    const searches = [];

    if (outfit.Top?.search_query) {
        searches.push(
            searchProducts(outfit.Top.search_query).then((products) => ({
                key: 'Top' as const,
                products,
            }))
        );
    }

    if (outfit.Bottom?.search_query) {
        searches.push(
            searchProducts(outfit.Bottom.search_query).then((products) => ({
                key: 'Bottom' as const,
                products,
            }))
        );
    }

    if (outfit.Shoes?.search_query) {
        searches.push(
            searchProducts(outfit.Shoes.search_query).then((products) => ({
                key: 'Shoes' as const,
                products,
            }))
        );
    }

    if (outfit.Accessory?.search_query) {
        searches.push(
            searchProducts(outfit.Accessory.search_query).then((products) => ({
                key: 'Accessory' as const,
                products,
            }))
        );
    }

    // Buscar tudo em paralelo
    const results = await Promise.all(searches);

    // Montar objeto de retorno
    const outfitProducts: {
        Top?: Product[];
        Bottom?: Product[];
        Shoes?: Product[];
        Accessory?: Product[];
    } = {};

    results.forEach((result) => {
        outfitProducts[result.key] = result.products;
    });

    console.log('[ProductSearch] Outfit search complete');
    return outfitProducts;
};

/**
 * Limpa o cache de produtos
 */
export const clearCache = () => {
    cache.clear();
    console.log('[ProductSearch] Cache cleared');
};
