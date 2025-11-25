
import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import type { Deal, Contact, PipelineStage } from '../../types';
import { mockStages } from '../../utils/mockData';

const dealSchema = z.object({
    title: z.string().min(1, 'Title is required'),
    value: z.number().min(0, 'Value must be positive'),
    contactId: z.string().min(1, 'Contact is required'),
    stage: z.object({
        id: z.string(),
        name: z.string(),
        order: z.number(),
        probability: z.number(),
        color: z.string(),
    }),
    expectedClose: z.string().min(1, 'Expected close date is required'),
    probability: z.number().min(0).max(100),
    notes: z.string().optional(),
});

type DealFormData = z.infer<typeof dealSchema>;

interface DealFormProps {
    deal?: Deal;
    contacts: Contact[];
    onSubmit: (data: DealFormData) => void;
    onCancel: () => void;
}

export const DealForm: React.FC<DealFormProps> = ({
                                                      deal,
                                                      contacts,
                                                      onSubmit,
                                                      onCancel
                                                  }) => {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        setValue,
        watch,
    } = useForm<DealFormData>({
        resolver: zodResolver(dealSchema),
        defaultValues: deal ? {
            ...deal,
            expectedClose: deal.expectedClose.toISOString().split('T')[0],
        } : {
            stage: mockStages[0],
            probability: mockStages[0].probability,
            value: 0,
        },
    });

    const selectedStage = watch('stage');

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                    Deal Title
                </label>
                <input
                    id="title"
                    {...register('title')}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
                />
                {errors.title && (
                    <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
                )}
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label htmlFor="value" className="block text-sm font-medium text-gray-700">
                        Value ($)
                    </label>
                    <input
                        id="value"
                        type="number"
                        {...register('value', { valueAsNumber: true })}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
                    />
                    {errors.value && (
                        <p className="mt-1 text-sm text-red-600">{errors.value.message}</p>
                    )}
                </div>

                <div>
                    <label htmlFor="probability" className="block text-sm font-medium text-gray-700">
                        Probability (%)
                    </label>
                    <input
                        id="probability"
                        type="number"
                        {...register('probability', { valueAsNumber: true })}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
                    />
                    {errors.probability && (
                        <p className="mt-1 text-sm text-red-600">{errors.probability.message}</p>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label htmlFor="contactId" className="block text-sm font-medium text-gray-700">
                        Contact
                    </label>
                    <select
                        id="contactId"
                        {...register('contactId')}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
                    >
                        <option value="">Select a contact</option>
                        {contacts.map(contact => (
                            <option key={contact.id} value={contact.id}>
                                {contact.name} - {contact.company}
                            </option>
                        ))}
                    </select>
                    {errors.contactId && (
                        <p className="mt-1 text-sm text-red-600">{errors.contactId.message}</p>
                    )}
                </div>

                <div>
                    <label htmlFor="stage" className="block text-sm font-medium text-gray-700">
                        Stage
                    </label>
                    <select
                        id="stage"
                        {...register('stage.id')}
                        onChange={(e) => {
                            const stage = mockStages.find(s => s.id === e.target.value);
                            if (stage) {
                                setValue('stage', stage);
                                setValue('probability', stage.probability);
                            }
                        }}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
                    >
                        {mockStages.map(stage => (
                            <option key={stage.id} value={stage.id}>
                                {stage.name} ({stage.probability}%)
                            </option>
                        ))}
                    </select>
                    {errors.stage && (
                        <p className="mt-1 text-sm text-red-600">{errors.stage.message}</p>
                    )}
                </div>
            </div>

            <div>
                <label htmlFor="expectedClose" className="block text-sm font-medium text-gray-700">
                    Expected Close Date
                </label>
                <input
                    id="expectedClose"
                    type="date"
                    {...register('expectedClose')}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
                />
                {errors.expectedClose && (
                    <p className="mt-1 text-sm text-red-600">{errors.expectedClose.message}</p>
                )}
            </div>

            <div>
                <label htmlFor="notes" className="block text-sm font-medium text-gray-700">
                    Notes
                </label>
                <textarea
                    id="notes"
                    rows={3}
                    {...register('notes')}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
                />
            </div>

            <div className="flex justify-end space-x-3">
                <button
                    type="button"
                    onClick={onCancel}
                    className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 border border-gray-300 rounded-md"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-4 py-2 text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 rounded-md disabled:opacity-50"
                >
                    {deal ? 'Update' : 'Create'} Deal
                </button>
            </div>
        </form>
    );
};