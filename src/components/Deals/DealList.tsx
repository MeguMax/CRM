import React from 'react';
import type { Deal } from '../../types';

interface DealListProps {
    deals: Deal[];
    onEdit: (deal: Deal) => void;
    onDelete: (dealId: string) => void;
}

export const DealList: React.FC<DealListProps> = ({
                                                      deals,
                                                      onEdit,
                                                      onDelete
                                                  }) => {
    return (
        <div className="bg-white shadow overflow-hidden sm:rounded-md">
            <ul className="divide-y divide-gray-200">
                {deals.map((deal) => (
                    <li key={deal.id}>
                        <div className="px-4 py-4 flex items-center justify-between hover:bg-gray-50">
                            <div className="flex-1">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-gray-900">{deal.title}</p>
                                        <p className="text-sm text-gray-500">${deal.value.toLocaleString()}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm font-medium text-gray-900">{deal.probability}%</p>
                                        <p className="text-sm text-gray-500">{deal.stage.name}</p>
                                    </div>
                                </div>
                                <div className="mt-2 flex items-center justify-between">
                                    <p className="text-sm text-gray-500">
                                        Expected close: {deal.expectedClose.toLocaleDateString()}
                                    </p>
                                    <div className="flex space-x-2">
                                        <button
                                            onClick={() => onEdit(deal)}
                                            className="text-primary-600 hover:text-primary-900 px-3 py-1 border border-primary-600 rounded text-sm"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => onDelete(deal.id)}
                                            className="text-red-600 hover:text-red-900 px-3 py-1 border border-red-600 rounded text-sm"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </li>
                ))}
            </ul>

            {deals.length === 0 && (
                <div className="text-center py-8">
                    <p className="text-gray-500">No deals found</p>
                </div>
            )}
        </div>
    );
};