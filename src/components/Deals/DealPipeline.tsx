import React from 'react';
import type { Deal } from '../../types';
import { mockStages } from '../../utils/mockData';

interface DealPipelineProps {
    deals: Deal[];
    onDealUpdate: (dealId: string, newStage: any) => void;
    onEdit: (deal: Deal) => void;
    onDelete: (dealId: string) => void;
}

export const DealPipeline: React.FC<DealPipelineProps> = ({
                                                              deals,
                                                              onDealUpdate,
                                                              onEdit,
                                                              onDelete
                                                          }) => {
    const getDealsByStage = (stageId: string) => {
        return deals.filter(deal => deal.stage.id === stageId);
    };

    const calculateStageValue = (stageDeals: Deal[]) => {
        return stageDeals.reduce((sum, deal) => sum + deal.value, 0);
    };

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                {mockStages.map((stage) => {
                    const stageDeals = getDealsByStage(stage.id);
                    const stageValue = calculateStageValue(stageDeals);

                    return (
                        <div key={stage.id} className="bg-gray-50 rounded-lg p-4">
                            <div className="flex justify-between items-center mb-3">
                                <h3 className="font-medium text-gray-900">{stage.name}</h3>
                                <span className="text-sm text-gray-500">{stageDeals.length} deals</span>
                            </div>

                            <div className="mb-3">
                                <p className="text-lg font-semibold">${stageValue.toLocaleString()}</p>
                                <p className="text-sm text-gray-500">{stage.probability}% win probability</p>
                            </div>

                            <div className="space-y-2">
                                {stageDeals.map((deal) => (
                                    <div
                                        key={deal.id}
                                        className="bg-white p-3 rounded shadow-sm border border-gray-200"
                                    >
                                        <div className="flex justify-between items-start mb-2">
                                            <h4 className="font-medium text-sm text-gray-900">{deal.title}</h4>
                                            <span className="text-xs font-medium bg-blue-100 text-blue-800 px-2 py-1 rounded">
                        ${deal.value.toLocaleString()}
                      </span>
                                        </div>

                                        <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-500">
                        {deal.probability}%
                      </span>
                                            <div className="flex space-x-1">
                                                <button
                                                    onClick={() => onEdit(deal)}
                                                    className="text-xs text-primary-600 hover:text-primary-800"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => onDelete(deal.id)}
                                                    className="text-xs text-red-600 hover:text-red-800"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </div>

                                        {/* Додамо можливість зміни стадії */}
                                        <select
                                            value={deal.stage.id}
                                            onChange={(e) => {
                                                const newStage = mockStages.find(s => s.id === e.target.value);
                                                if (newStage) {
                                                    onDealUpdate(deal.id, newStage);
                                                }
                                            }}
                                            className="mt-2 w-full text-xs border border-gray-300 rounded px-2 py-1"
                                        >
                                            {mockStages.map(s => (
                                                <option key={s.id} value={s.id}>
                                                    Move to {s.name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                ))}
                            </div>

                            {stageDeals.length === 0 && (
                                <div className="text-center py-4 text-gray-400 text-sm">
                                    No deals in this stage
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Загальна статистика */}
            <div className="bg-white p-4 rounded-lg shadow">
                <h3 className="font-medium text-gray-900 mb-3">Pipeline Summary</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                        <p className="text-sm text-gray-500">Total Deals</p>
                        <p className="text-lg font-semibold">{deals.length}</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Total Value</p>
                        <p className="text-lg font-semibold">
                            ${deals.reduce((sum, deal) => sum + deal.value, 0).toLocaleString()}
                        </p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Weighted Value</p>
                        <p className="text-lg font-semibold">
                            ${deals.reduce((sum, deal) => sum + (deal.value * deal.probability / 100), 0).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                        </p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Avg. Probability</p>
                        <p className="text-lg font-semibold">
                            {deals.length > 0 ? Math.round(deals.reduce((sum, deal) => sum + deal.probability, 0) / deals.length) : 0}%
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};