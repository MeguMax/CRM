import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store';
import { addDeal, updateDeal, removeDeal } from '../store/slices/dealsSlice';
import { DealForm } from '../components/Deals/DealForm';
import { DealList } from '../components/Deals/DealList';
import { DealPipeline } from '../components/Deals/DealPipeline';
import type { Deal } from '../types';

export const Deals: React.FC = () => {
    const { items: deals } = useSelector((state: RootState) => state.deals);
    const { items: contacts } = useSelector((state: RootState) => state.contacts);
    const dispatch = useDispatch();
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingDeal, setEditingDeal] = useState<Deal | null>(null);
    const [view, setView] = useState<'list' | 'pipeline'>('pipeline');

    const handleSubmit = (data: any) => {
        const dealData: Deal = {
            ...data,
            id: editingDeal?.id || Date.now().toString(),
            createdAt: editingDeal?.createdAt || new Date(),
            updatedAt: new Date(),
        };

        if (editingDeal) {
            dispatch(updateDeal(dealData));
        } else {
            dispatch(addDeal(dealData));
        }

        setIsFormOpen(false);
        setEditingDeal(null);
    };

    const handleEdit = (deal: Deal) => {
        setEditingDeal(deal);
        setIsFormOpen(true);
    };

    const handleDelete = (dealId: string) => {
        if (confirm('Are you sure you want to delete this deal?')) {
            dispatch(removeDeal(dealId));
        }
    };

    const handleStageUpdate = (dealId: string, newStage: any) => {
        const deal = deals.find(d => d.id === dealId);
        if (deal) {
            dispatch(updateDeal({
                ...deal,
                stage: newStage,
                probability: newStage.probability,
                updatedAt: new Date(),
            }));
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Deals</h1>
                    <p className="text-gray-600">Manage your sales pipeline</p>
                </div>
                <div className="flex space-x-4">
                    <div className="flex bg-gray-100 rounded-lg p-1">
                        <button
                            onClick={() => setView('pipeline')}
                            className={`px-3 py-1 rounded-md text-sm font-medium ${
                                view === 'pipeline'
                                    ? 'bg-white text-gray-900 shadow'
                                    : 'text-gray-600 hover:text-gray-900'
                            }`}
                        >
                            Pipeline
                        </button>
                        <button
                            onClick={() => setView('list')}
                            className={`px-3 py-1 rounded-md text-sm font-medium ${
                                view === 'list'
                                    ? 'bg-white text-gray-900 shadow'
                                    : 'text-gray-600 hover:text-gray-900'
                            }`}
                        >
                            List
                        </button>
                    </div>
                    <button
                        onClick={() => setIsFormOpen(true)}
                        className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700"
                    >
                        Add Deal
                    </button>
                </div>
            </div>

            {isFormOpen && (
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-lg font-semibold mb-4">
                        {editingDeal ? 'Edit Deal' : 'Add New Deal'}
                    </h2>
                    <DealForm
                        deal={editingDeal || undefined}
                        contacts={contacts}
                        onSubmit={handleSubmit}
                        onCancel={() => {
                            setIsFormOpen(false);
                            setEditingDeal(null);
                        }}
                    />
                </div>
            )}

            {view === 'pipeline' ? (
                <DealPipeline
                    deals={deals}
                    onDealUpdate={handleStageUpdate}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />
            ) : (
                <DealList
                    deals={deals}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />
            )}
        </div>
    );
};