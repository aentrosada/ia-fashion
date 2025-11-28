import React from 'react';
import { ClothingItem } from '../types';

interface ClothingCardProps {
    item: ClothingItem;
    category: string;
}

const ClothingCard: React.FC<ClothingCardProps> = ({ item, category }) => {
    return (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
            <div className="flex flex-col md:flex-row">
                {/* Imagem da Peça */}
                <div className="md:w-1/3 bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center p-6">
                    <div className="text-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 mx-auto text-indigo-600 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                        </svg>
                        <p className="text-xs text-indigo-600 font-semibold uppercase">{category}</p>
                    </div>
                </div>

                {/* Detalhes da Peça */}
                <div className="md:w-2/3 p-6">
                    <div className="flex justify-between items-start mb-3">
                        <div className="flex-grow">
                            <h3 className="text-2xl font-bold text-gray-900 mb-1">{item.name}</h3>
                            <p className="text-sm text-gray-600 italic">"{item.search_query}"</p>
                        </div>

                        {item.justification && (
                            <div className="relative group ml-3">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400 cursor-help hover:text-indigo-600 transition" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <div className="absolute bottom-full right-0 mb-2 w-72 bg-gray-900 text-white text-sm rounded-lg p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10 shadow-xl">
                                    <p className="font-bold mb-2 text-indigo-300">💡 Por que esta peça?</p>
                                    <p className="text-gray-200">{item.justification}</p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Loja Sugerida */}
                    <div className="mb-4">
                        <span className="inline-block bg-indigo-100 text-indigo-800 text-xs font-semibold px-3 py-1 rounded-full">
                            🏪 Sugestão: {item.store}
                        </span>
                    </div>

                    {/* Preço Sugerido - DESTAQUE */}
                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-lg p-4 mb-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600 mb-1">💰 Preço Sugerido</p>
                                <p className="text-3xl font-bold text-green-700">
                                    {item.suggestedPrice || 'R$ 89,90'}
                                </p>
                                <p className="text-xs text-gray-500 mt-1">*Valor estimado para referência</p>
                            </div>
                            <div className="text-right">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    {/* Botão de Ação */}
                    <button
                        onClick={() => {
                            const checkbox = document.getElementById(`item-${item.name}`) as HTMLInputElement;
                            if (checkbox) checkbox.checked = !checkbox.checked;
                        }}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
                    >
                        <input
                            type="checkbox"
                            id={`item-${item.name}`}
                            className="w-5 h-5 rounded border-white"
                            onClick={(e) => e.stopPropagation()}
                        />
                        <span>Adicionar à Lista de Compras</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ClothingCard;
