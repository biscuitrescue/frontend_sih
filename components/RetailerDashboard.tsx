import React, { useState } from 'react';
import { Package, TrendingUp, DollarSign, ShoppingBag, BarChart3, Users } from 'lucide-react';

interface RetailerDashboardProps {
  lang?: string;
}

const RetailerDashboard: React.FC<RetailerDashboardProps> = ({ lang = 'en' }) => {
  const t = (en: string, or: string) => lang === 'en' ? en : or;

  // Simple stats
  const stats = {
    totalProducts: 12,
    monthlySales: 485000,
    activeCustomers: 156,
    profitMargin: 18.5
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">{t('Retailer Dashboard', 'ଖୁଚୁରା ବିକ୍ରେତା ଡ୍ୟାସବୋର୍ଡ୍')}</h1>
          <p className="text-gray-600 mt-1">{t('Simple and efficient retail management', 'ସରଳ ଏବଂ କାର୍ଯ୍ୟକ୍ଷମ ଖୁଚୁରା ପରିଚାଳନା')}</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Package className="text-blue-600" size={24} />
              </div>
            </div>
            <div className="text-sm text-gray-600 mb-1">{t('Total Products', 'ମୋଟ ଉତ୍ପାଦ')}</div>
            <div className="text-3xl font-bold text-gray-900">{stats.totalProducts}</div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <DollarSign className="text-green-600" size={24} />
              </div>
            </div>
            <div className="text-sm text-gray-600 mb-1">{t('Monthly Sales', 'ମାସିକ ବିକ୍ରୟ')}</div>
            <div className="text-3xl font-bold text-gray-900">₹{(stats.monthlySales / 1000).toFixed(0)}K</div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-100 rounded-lg">
                <Users className="text-purple-600" size={24} />
              </div>
            </div>
            <div className="text-sm text-gray-600 mb-1">{t('Active Customers', 'ସକ୍ରିୟ ଗ୍ରାହକ')}</div>
            <div className="text-3xl font-bold text-gray-900">{stats.activeCustomers}</div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-orange-100 rounded-lg">
                <TrendingUp className="text-orange-600" size={24} />
              </div>
            </div>
            <div className="text-sm text-gray-600 mb-1">{t('Profit Margin', 'ଲାଭ ମାର୍ଜିନ୍')}</div>
            <div className="text-3xl font-bold text-gray-900">{stats.profitMargin}%</div>
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm">
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="text-green-600" size={48} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('Retail Management System', 'ଖୁଚୁରା ପରିଚାଳନା ପ୍ରଣାଳୀ')}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto mb-8">
              {t(
                'Manage your retail operations, track sales, inventory, and customer relationships. Connect with processors and farmers for quality oilseed products.',
                'ଆପଣଙ୍କର ଖୁଚୁରା କାର୍ଯ୍ୟ, ବିକ୍ରୟ, ଇନଭେଣ୍ଟରି, ଏବଂ ଗ୍ରାହକ ସମ୍ପର୍କ ଟ୍ରାକ୍ କରନ୍ତୁ | ଗୁଣବତ୍ତା ତେଲବିହନ ଉତ୍ପାଦ ପାଇଁ ପ୍ରକ୍ରିୟାକରଣ ଏବଂ କୃଷକମାନଙ୍କ ସହିତ ସଂଯୋଗ କରନ୍ତୁ |'
              )}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="p-6 bg-gray-50 rounded-lg border border-gray-200">
                <BarChart3 className="text-blue-600 mx-auto mb-3" size={32} />
                <h3 className="font-bold text-gray-900 mb-2">{t('Sales Analytics', 'ବିକ୍ରୟ ବିଶ୍ଳେଷଣ')}</h3>
                <p className="text-sm text-gray-600">
                  {t('Track sales performance and trends', 'ବିକ୍ରୟ ପ୍ରଦର୍ଶନ ଏବଂ ପ୍ରବଣତା ଟ୍ରାକ୍ କରନ୍ତୁ')}
                </p>
              </div>
              <div className="p-6 bg-gray-50 rounded-lg border border-gray-200">
                <Package className="text-green-600 mx-auto mb-3" size={32} />
                <h3 className="font-bold text-gray-900 mb-2">{t('Inventory Management', 'ଇନଭେଣ୍ଟରି ପରିଚାଳନା')}</h3>
                <p className="text-sm text-gray-600">
                  {t('Manage stock levels and products', 'ଷ୍ଟକ୍ ସ୍ତର ଏବଂ ଉତ୍ପାଦ ପରିଚାଳନା କରନ୍ତୁ')}
                </p>
              </div>
              <div className="p-6 bg-gray-50 rounded-lg border border-gray-200">
                <Users className="text-purple-600 mx-auto mb-3" size={32} />
                <h3 className="font-bold text-gray-900 mb-2">{t('Customer Relations', 'ଗ୍ରାହକ ସମ୍ପର୍କ')}</h3>
                <p className="text-sm text-gray-600">
                  {t('Build and maintain customer relationships', 'ଗ୍ରାହକ ସମ୍ପର୍କ ଗଠନ ଏବଂ ରକ୍ଷଣାବେକ୍ଷଣ କରନ୍ତୁ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RetailerDashboard;

