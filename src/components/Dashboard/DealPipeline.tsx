import type { Deal } from '../../types';

interface DealPipelineProps {
    deals: Deal[];
}

export const DealPipeline: React.FC<DealPipelineProps> = ({ deals }) => {
    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Deal Pipeline</h2>
            <div className="space-y-4">
                {deals.slice(0, 5).map((deal) => (
                    <div key={deal.id} className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-900">{deal.title}</p>
                            <p className="text-sm text-gray-500">${deal.value} • {deal.probability}%</p>
                        </div>
                        <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
              {deal.stage.name}
            </span>
                    </div>
                ))}
            </div>
        </div>
    );
};