
import React, { useState, useRef } from 'react';
import { OutfitResponse, Outfit } from '../types';
import ClothingCard from './ClothingCard';
import Spinner from './Spinner';

interface ResultsDisplayProps {
    isLoading: boolean;
    response: OutfitResponse | null;
}

type Tab = 'suggested_outfit' | 'budget_variation' | 'premium_variation';

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ isLoading, response }) => {
    const [activeTab, setActiveTab] = useState<Tab>('suggested_outfit');
    const resultsRef = useRef<HTMLDivElement>(null);

    const exportToPDF = async () => {
        const { jsPDF } = (window as any).jspdf;
        const html2canvas = (window as any).html2canvas;

        if (resultsRef.current && jsPDF && html2canvas) {
            const canvas = await html2canvas(resultsRef.current, { 
                useCORS: true, 
                backgroundColor: '#1f2937' // bg-gray-800
            });
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'px',
                format: [canvas.width, canvas.height]
            });
            pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
            pdf.save('ai-fashion-stylist-look.pdf');
        }
    };
    
    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center h-full min-h-[60vh] bg-gray-800/80 rounded-xl p-6 border-2 border-dashed border-gray-600">
                <Spinner />
                <p className="text-xl text-gray-300 mt-4 animate-pulse">Analisando seu estilo...</p>
            </div>
        );
    }

    if (!response) {
        return (
            <div className="flex flex-col items-center justify-center h-full min-h-[60vh] bg-gray-800/80 rounded-xl p-6 border-2 border-dashed border-gray-600">
                <p className="text-xl text-center text-gray-400">Seu look personalizado aparecerá aqui</p>
            </div>
        );
    }

    const tabs: { key: Tab; label: string }[] = [
        { key: 'suggested_outfit', label: 'Look Sugerido' },
        { key: 'budget_variation', label: 'Econômica' },
        { key: 'premium_variation', label: 'Premium' },
    ];
    
    const activeOutfit = response[activeTab];

    return (
        <div ref={resultsRef} className="bg-gray-800 p-6 rounded-xl shadow-2xl">
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-gray-100">Análise de Estilo</h2>
                    <p className="text-gray-400 mt-2">{response.style_analysis}</p>
                </div>
                 <button onClick={exportToPDF} className="bg-gray-700 hover:bg-gray-600 text-sm font-medium py-2 px-4 rounded-lg flex items-center gap-2 transition">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                    PDF
                </button>
            </div>

            <div className="border-b border-gray-700 mb-6">
                <nav className="-mb-px flex space-x-6" aria-label="Tabs">
                    {tabs.map(tab => (
                        <button
                            key={tab.key}
                            onClick={() => setActiveTab(tab.key)}
                            className={`${
                                activeTab === tab.key
                                    ? 'border-indigo-500 text-indigo-400'
                                    : 'border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-500'
                            } whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm transition-colors`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </nav>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {Object.entries(activeOutfit).map(([category, item]) => 
                    item && <ClothingCard key={`${activeTab}-${item.name}`} item={item} category={category} />
                )}
            </div>
        </div>
    );
};

export default ResultsDisplay;
