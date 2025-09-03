import React, { useState } from 'react';
import { GetServerSideProps } from 'next';
import Head from 'next/head';
import Layout from '@/components/layout/Layout';
import { useAuth } from '@/hooks/useAuth';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { subscriptionApi } from '@/lib/api';
import toast from 'react-hot-toast';
import { FiCheck, FiCreditCard, FiArrowRight } from 'react-icons/fi';

interface Plan {
  id: string;
  name: string;
  price: number;
  currency: string;
  interval: 'month' | 'year';
  storage: number;
  features: string[];
  mostPopular?: boolean;
}

const SubscriptionPage: React.FC = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [selectedPlan, setSelectedPlan] = useState<string>('');
  
  const { data: plans, isLoading } = useQuery('plans', subscriptionApi.getPlans);
  
  const subscribeMutation = useMutation(
    (planId: string) => subscriptionApi.subscribe(planId),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('user');
        toast.success('Subscription updated successfully');
      },
      onError: () => {
        toast.error('Failed to update subscription');
      },
    }
  );

  const cancelMutation = useMutation(
    () => subscriptionApi.cancel(),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('user');
        toast.success('Subscription cancelled successfully');
      },
      onError: () => {
        toast.error('Failed to cancel subscription');
      },
    }
  );

  const handleSubscribe = (planId: string) => {
    if (confirm('Are you sure you want to subscribe to this plan?')) {
      subscribeMutation.mutate(planId);
    }
  };

  const handleCancel = () => {
    if (confirm('Are you sure you want to cancel your subscription?')) {
      cancelMutation.mutate();
    }
  };

  const formatStorage = (bytes: number) => {
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    if (bytes === 0) return '0 Bytes';
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i)) + ' ' + sizes[i];
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="flex justify-center items-center min-h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
        </div>
      </Layout>
    );
  }

  return (
    <>
      <Head>
        <title>Subscription - Terabox Storage</title>
      </Head>
      <Layout>
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900">Subscription Plans</h1>
            <p className="text-gray-600">Choose the plan that's right for you</p>
          </div>

          {/* Current Plan Info */}
          {user?.tier && user.tier !== 'free' && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-medium text-blue-900">Current Plan</h3>
                  <p className="text-blue-700">
                    {user.tier.charAt(0).toUpperCase() + user.tier.slice(1)} Plan
                  </p>
                </div>
                <button
                  onClick={handleCancel}
                  className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
                >
                  Cancel Subscription
                </button>
              </div>
            </div>
          )}

          {/* Plans Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans?.map((plan: Plan) => (
              <div
                key={plan.id}
                className={`relative rounded-lg border-2 p-6 ${
                  plan.mostPopular
                    ? 'border-blue-500 bg-white shadow-xl'
                    : 'border-gray-200 bg-white'
                }`}
              >
                {plan.mostPopular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-blue-500 text-white px-3 py-1 text-sm font-medium rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center">
                  <h3 className="text-lg font-medium text-gray-900">{plan.name}</h3>
                  <div className="mt-4 flex items-center justify-center">
                    <span className="text-4xl font-bold text-gray-900">${plan.price}</span>
                    <span className="text-sm text-gray-500 ml-1">
                      /{plan.interval}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-gray-500">
                    {formatStorage(plan.storage)} storage
                  </p>
                </div>

                <ul className="mt-6 space-y-4">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center">
                      <FiCheck className="h-5 w-5 text-green-500 mr-2" />
                      <span className="text-sm text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => handleSubscribe(plan.id)}
                  disabled={user?.tier === plan.id.toLowerCase()}
                  className={`mt-8 w-full flex items-center justify-center px-4 py-2 rounded-md ${
                    user?.tier === plan.id.toLowerCase()
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : plan.mostPopular
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-gray-600 text-white hover:bg-gray-700'
                  }`}
                >
                  {user?.tier === plan.id.toLowerCase() ? (
                    'Current Plan'
                  ) : (
                    <>
                      Subscribe Now
                      <FiArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>

          {/* Payment Methods */}
          <div className="mt-12 bg-white shadow rounded-lg p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-6">Payment Methods</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-2">Add Payment Method</h3>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <FiCreditCard className="mx-auto h-8 w-8 text-gray-400" />
                  <p className="mt-2 text-sm text-gray-600">Add a credit card</p>
                  <button className="mt-2 text-sm text-blue-600 hover:text-blue-500">
                    Add Card
                  </button>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-2">Billing History</h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600">No billing history yet</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  // Add any server-side data fetching if needed
  return {
    props: {},
  };
};

export default SubscriptionPage;