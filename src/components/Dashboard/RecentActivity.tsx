import type { Task } from '../../types';

interface RecentActivityProps {
    tasks: Task[];
}

export const RecentActivity: React.FC<RecentActivityProps> = ({ tasks }) => {
    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
            <div className="space-y-4">
                {tasks.slice(0, 5).map((task) => (
                    <div key={task.id} className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-900">{task.title}</p>
                            <p className="text-sm text-gray-500">{task.description}</p>
                        </div>
                        <span className={`px-2 py-1 text-xs rounded-full ${
                            task.status === 'completed' ? 'bg-green-100 text-green-800' :
                                task.status === 'in-progress' ? 'bg-yellow-100 text-yellow-800' :
                                    'bg-red-100 text-red-800'
                        }`}>
              {task.status}
            </span>
                    </div>
                ))}
            </div>
        </div>
    );
};