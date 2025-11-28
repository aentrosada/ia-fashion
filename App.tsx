
import React, { useState, useCallback } from 'react';
import { OutfitResponse } from './types';
import { generateStyleSuggestion } from './services/geminiService';
import ImageUploader from './components/ImageUploader';
import WardrobeDisplay from './components/WardrobeDisplay';
import Spinner from './components/Spinner';

const App: React.FC = () => {
    const [inspirationImages, setInspirationImages] = useState<string[]>([]);
    const [storeLinks, setStoreLinks] = useState<string>('');
    const [measurements, setMeasurements] = useState({ top: '', bottom: '', shoe: '' });
    const [outfitResponse, setOutfitResponse] = useState<OutfitResponse | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleMeasurementsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setMeasurements(prev => ({ ...prev, [name]: value }));
    };

    const handleGenerateClick = useCallback(async () => {
        if (inspirationImages.length === 0) {
            setError('Por favor, envie pelo menos uma imagem de inspiração.');
            return;
        }
        if (inspirationImages.length > 5) {
            setError('Por favor, envie no máximo 5 imagens.');
            return;
        }

        setError(null);
        setIsLoading(true);
        setOutfitResponse(null);

        try {
            const response = await generateStyleSuggestion(inspirationImages, storeLinks, measurements);
            setOutfitResponse(response);
        } catch (err) {
            console.error(err);
            setError('Ocorreu um erro ao gerar a sugestão. Por favor, tente novamente.');
        } finally {
            setIsLoading(false);
        }
    }, [inspirationImages, storeLinks, measurements]);

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
            {/* Background Pattern */}
            <div className="fixed inset-0 opacity-20">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500 rounded-full blur-3xl"></div>
                <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-indigo-500 rounded-full blur-3xl"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto p-4 sm:p-8">
                {/* Header Moderno */}
                <header className="text-center mb-12">
                    <h1 className="text-5xl md:text-6xl font-black mb-3">
                        <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent drop-shadow-2xl">
                            AI Fashion Stylist
                        </span>
                    </h1>
                    <p className="text-gray-300 text-lg font-medium">
                        ✨ Seu consultor de moda pessoal com Inteligência Artificial
                    </p>
                </header>

                {/* 2 Cards Lado a Lado */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                    {/* Card 1: Upload */}
                    <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-white/20">
                        <h2 className="text-xl font-black text-white mb-4 flex items-center gap-2">
                            <span className="text-2xl">📸</span>
                            Upload de Inspirações
                        </h2>
                        <ImageUploader
                            images={inspirationImages}
                            onImagesChange={setInspirationImages}
                        />
                    </div>

                    {/* Card 2: Tamanhos */}
                    <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-white/20">
                        <h2 className="text-xl font-black text-white mb-4 flex items-center gap-2">
                            <span className="text-2xl">📏</span>
                            Seus Tamanhos
                        </h2>
                        <div className="grid grid-cols-3 gap-3">
                            <div>
                                <label className="block text-xs font-bold text-purple-200 mb-1">Parte de Cima</label>
                                <input
                                    type="text"
                                    name="top"
                                    value={measurements.top}
                                    onChange={handleMeasurementsChange}
                                    placeholder="P, M, G..."
                                    className="w-full px-3 py-2 bg-white/90 backdrop-blur-sm rounded-xl border-2 border-purple-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all text-gray-900 text-sm font-medium shadow-md"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-purple-200 mb-1">Parte de Baixo</label>
                                <input
                                    type="text"
                                    name="bottom"
                                    value={measurements.bottom}
                                    onChange={handleMeasurementsChange}
                                    placeholder="38, 40..."
                                    className="w-full px-3 py-2 bg-white/90 backdrop-blur-sm rounded-xl border-2 border-purple-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all text-gray-900 text-sm font-medium shadow-md"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-purple-200 mb-1">Calçado</label>
                                <input
                                    type="text"
                                    name="shoe"
                                    value={measurements.shoe}
                                    onChange={handleMeasurementsChange}
                                    placeholder="37, 38..."
                                    className="w-full px-3 py-2 bg-white/90 backdrop-blur-sm rounded-xl border-2 border-purple-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all text-gray-900 text-sm font-medium shadow-md"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Erro */}
                {error && (
                    <div className="bg-red-500/20 backdrop-blur-xl border-2 border-red-500 text-red-200 p-4 rounded-3xl text-center font-bold shadow-2xl mb-8">
                        ⚠️ {error}
                    </div>
                )}

                {/* Botão Grande Centralizado */}
                <div className="flex justify-center mb-12">
                    <button
                        id="generate-button"
                        onClick={handleGenerateClick}
                        disabled={isLoading}
                        className="text-xl font-black py-6 px-12 rounded-3xl bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 hover:from-pink-600 hover:via-purple-600 hover:to-indigo-600 disabled:from-gray-600 disabled:to-gray-700 text-white disabled:cursor-not-allowed flex items-center justify-center gap-4 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl shadow-xl disabled:scale-100"
                    >
                        {isLoading && <Spinner />}
                        <span>{isLoading ? '✨ Gerando seu guarda-roupa personalizado...' : '🚀 Gerar Meu Guarda-Roupa'}</span>
                    </button>
                </div>

                {/* Resultados - Largura Total */}
                <div id="results-column" className="w-full">
                    {isLoading && (
                        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-12 text-center border border-white/20 shadow-2xl">
                            <Spinner />
                            <p className="text-white font-bold mt-4 text-lg">Analisando seu estilo...</p>
                        </div>
                    )}
                    {!isLoading && outfitResponse && <WardrobeDisplay wardrobe={outfitResponse} />}
                    {!isLoading && !outfitResponse && (
                        <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-16 text-center border border-white/10 shadow-2xl">
                            <span className="text-8xl mb-6 block">👗</span>
                            <p className="text-gray-300 text-xl font-medium leading-relaxed">
                                Faça upload de suas imagens de inspiração e descubra seu guarda-roupa personalizado!
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default App;

