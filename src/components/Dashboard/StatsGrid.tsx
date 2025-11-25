import React from 'react';

interface StatsGridProps {
    stats: {
        totalContacts: number;
        activeDeals: number;
        pendingTasks: number;
        totalValue: number;
    };
}

export const StatsGrid: React.FC<StatsGridProps> = ({ stats }) => {
    const statCards = [
        { label: 'Total Contacts', value: stats.totalContacts },
        { label: 'Active Deals', value: stats.activeDeals },
        { label: 'Pending Tasks', value: stats.pendingTasks },
        { label: 'Total Value', value: `$${stats.totalValue.toLocaleString()}` },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {statCards.map((card, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-lg font-semibold text-gray-900">{card.value}</h3>
                    <p className="text-sm text-gray-600">{card.label}</p>
                </div>
            ))}
        </div>
    );
};