import React, { useState } from 'react';
import { WardrobeResponse, WardrobeLevel, ClothingItem } from '../types';

interface WardrobeDisplayProps {
    wardrobe: WardrobeResponse;
}

const WardrobeDisplay: React.FC<WardrobeDisplayProps> = ({ wardrobe }) => {
    // Ordem: Básico, Médio, Premium
    const levels: ('basico' | 'medio' | 'premium')[] = ['basico', 'medio', 'premium'];

    // Estado para controlar categorias abertas/fechadas
    const [openCategories, setOpenCategories] = useState<Record<string, boolean>>({});

    const toggleCategory = (key: string) => {
        setOpenCategories(prev => ({
            ...prev,
            [key]: !prev[key]
        }));
    };

    const renderClothingItem = (item: ClothingItem, index: number) => (
        <div key={index} className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 border-transparent hover:border-indigo-200">
            {/* Header Gradiente com Nome e Preço */}
            <div className="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-5">
                <div className="flex items-start justify-between mb-2">
                    <h4 className="font-black text-white text-xl flex-grow pr-3 drop-shadow-lg">{item.name}</h4>
                    <div className="bg-white/90 backdrop-blur-sm rounded-xl px-4 py-2 flex-shrink-0 shadow-lg">
                        <span className="text-2xl font-black bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                            {item.suggestedPrice}
                        </span>
                    </div>
                </div>
                <p className="text-xs text-white/90 uppercase tracking-wider font-semibold">{item.category}</p>
            </div>

            {/* Conteúdo Principal */}
            <div className="p-6 space-y-4">
                {/* Descrição */}
                <p className="text-sm text-gray-700 leading-relaxed">{item.description}</p>

                {/* Badges */}
                <div className="flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 bg-gradient-to-r from-indigo-50 to-purple-50 text-indigo-700 text-xs font-bold px-3 py-1.5 rounded-full border border-indigo-200">
                        🏪 {item.store}
                    </span>
                    <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full ${item.versatility === 'alta' ? 'bg-gradient-to-r from-green-50 to-emerald-50 text-green-700 border border-green-200' :
                            item.versatility === 'média' ? 'bg-gradient-to-r from-yellow-50 to-orange-50 text-yellow-700 border border-yellow-200' :
                                'bg-gradient-to-r from-gray-50 to-slate-50 text-gray-700 border border-gray-200'
                        }`}>
                        ✨ {item.versatility}
                    </span>
                </div>

                {/* COMBINAÇÕES - DESTAQUE MÁXIMO */}
                {item.combinations && item.combinations.length > 0 && (
                    <div className="relative bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 rounded-2xl p-5 border-2 border-blue-200 shadow-inner">
                        {/* Ícone decorativo */}
                        <div className="absolute -top-4 left-4 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full p-3 shadow-lg">
                            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                        </div>

                        <div className="mt-2">
                            <p className="font-black text-blue-900 text-base mb-4 flex items-center gap-2">
                                <span className="text-2xl">💡</span>
                                Como Combinar Esta Peça
                            </p>
                            <ul className="space-y-3">
                                {item.combinations.map((combo, i) => (
                                    <li key={i} className="flex items-start gap-3 bg-white/60 backdrop-blur-sm rounded-xl p-3 border border-blue-100 hover:border-blue-300 transition-colors">
                                        <span className="flex-shrink-0 w-6 h-6 bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-full flex items-center justify-center text-xs font-bold shadow-md">
                                            {i + 1}
                                        </span>
                                        <span className="text-sm text-blue-900 font-medium leading-relaxed flex-grow">
                                            {combo}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );

    return (
        <div className="space-y-10">
            {/* Níveis de Guarda-Roupa */}
            {levels.map((levelKey) => {
                const level = wardrobe[levelKey];
                const levelConfig = {
                    basico: {
                        gradient: 'from-green-500 via-emerald-500 to-teal-600',
                        icon: '🌟',
                        bgColor: 'bg-white/5'
                    },
                    medio: {
                        gradient: 'from-blue-500 via-cyan-500 to-sky-600',
                        icon: '✨',
                        bgColor: 'bg-white/5'
                    },
                    premium: {
                        gradient: 'from-purple-500 via-pink-500 to-rose-600',
                        icon: '💎',
                        bgColor: 'bg-white/5'
                    }
                };

                const config = levelConfig[levelKey];

                return (
                    <div key={levelKey} className={`${config.bgColor} backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/10`}>
                        <div className={`bg-gradient-to-r ${config.gradient} text-white rounded-2xl p-6 mb-8 shadow-2xl relative overflow-hidden`}>
                            {/* Padrão decorativo */}
                            <div className="absolute inset-0 opacity-20">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full blur-2xl"></div>
                            </div>

                            <div className="relative z-10">
                                <h3 className="text-3xl font-black mb-3 flex items-center gap-3">
                                    <span className="text-4xl">{config.icon}</span>
                                    Guarda-Roupa {level.level_name}
                                </h3>
                                <div className="flex flex-wrap gap-4 text-sm font-semibold">
                                    <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                                        📦 {level.total_pieces} peças
                                    </span>
                                    <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                                        💰 {level.estimated_budget}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Peças organizadas por categoria - RETRÁTIL */}
                        <div className="space-y-4">
                            {(() => {
                                const byCategory: Record<string, ClothingItem[]> = {};
                                (level.items || []).forEach(item => {
                                    if (!byCategory[item.category]) byCategory[item.category] = [];
                                    byCategory[item.category].push(item);
                                });

                                return Object.entries(byCategory).map(([categoryName, items]) => {
                                    const categoryKey = `${levelKey}-${categoryName}`;
                                    const isOpen = openCategories[categoryKey] ?? false; // FECHADO por padrão

                                    return (
                                        <div key={categoryName} className="bg-white/5 rounded-2xl overflow-hidden border border-white/10">
                                            {/* Header Clicável */}
                                            <button
                                                onClick={() => toggleCategory(categoryKey)}
                                                className="w-full px-6 py-4 flex items-center justify-between hover:bg-white/10 transition-colors"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <span className="w-3 h-3 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full shadow-lg"></span>
                                                    <h4 className="text-xl font-black text-white">
                                                        {categoryName}
                                                        <span className="text-base font-normal text-gray-400 ml-2">({items.length})</span>
                                                    </h4>
                                                </div>
                                                <svg
                                                    className={`w-6 h-6 text-white transition-transform ${isOpen ? 'rotate-180' : ''}`}
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                                </svg>
                                            </button>

                                            { /* Conteúdo Retrátil */}
                                            {isOpen && (
                                                <div className="px-6 pb-6">
                                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                                        {items.map(renderClothingItem)}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    );
                                });
                            })()}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default WardrobeDisplay;
