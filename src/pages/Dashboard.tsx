import { useSelector } from 'react-redux';
import type { RootState } from '../store';
import { StatsGrid } from '../components/Dashboard/StatsGrid';
import { RecentActivity } from '../components/Dashboard/RecentActivity';
import { DealPipeline } from '../components/Dashboard/DealPipeline';

export const Dashboard: React.FC = () => {
    const { items: contacts } = useSelector((state: RootState) => state.contacts);
    const { items: deals } = useSelector((state: RootState) => state.deals);
    const { items: tasks } = useSelector((state: RootState) => state.tasks);

    const stats = {
        totalContacts: contacts.length,
        activeDeals: deals.filter(d => d.probability > 0 && d.probability < 100).length,
        pendingTasks: tasks.filter(t => t.status !== 'completed').length,
        totalValue: deals.reduce((sum, deal) => sum + deal.value, 0),
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-gray-600">Welcome to your CRM dashboard</p>
            </div>

            <StatsGrid stats={stats} />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <DealPipeline deals={deals} />
                <RecentActivity tasks={tasks} />
            </div>
        </div>
    );
};