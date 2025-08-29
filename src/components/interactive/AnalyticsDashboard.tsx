import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Eye, 
  DollarSign,
  Calendar,
  Filter,
  Download,
  RefreshCw,
  Zap
} from 'lucide-react';

interface ChartData {
  label: string;
  value: number;
  change: number;
}

interface MetricCard {
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  icon: React.ComponentType<any>;
}

const AnalyticsDashboard: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [activeTimeframe, setActiveTimeframe] = useState<'24h' | '7d' | '30d' | '90d'>('30d');
  const [isLive, setIsLive] = useState(false);
  const [chartData, setChartData] = useState<ChartData[]>([
    { label: 'Jan', value: 45, change: 12 },
    { label: 'Feb', value: 67, change: 8 },
    { label: 'Mar', value: 52, change: -5 },
    { label: 'Apr', value: 84, change: 15 },
    { label: 'May', value: 71, change: 3 },
    { label: 'Jun', value: 93, change: 22 },
    { label: 'Jul', value: 78, change: -2 }
  ]);

  const metrics: MetricCard[] = [
    {
      title: 'Total Views',
      value: '24.5K',
      change: '+12.3%',
      trend: 'up',
      icon: Eye
    },
    {
      title: 'Unique Visitors',
      value: '18.2K',
      change: '+8.7%',
      trend: 'up',
      icon: Users
    },
    {
      title: 'Conversion Rate',
      value: '3.2%',
      change: '+0.8%',
      trend: 'up',
      icon: TrendingUp
    },
    {
      title: 'Revenue',
      value: '$12.4K',
      change: '+15.2%',
      trend: 'up',
      icon: DollarSign
    }
  ];

  const topArtworks = [
    { title: 'Abstract Series #1', views: 1243, sales: 8, revenue: '$2,400' },
    { title: 'Portrait Collection', views: 1067, sales: 5, revenue: '$1,800' },
    { title: 'Landscape Dreams', views: 894, sales: 3, revenue: '$1,200' },
    { title: 'Modern Sculptures', views: 756, sales: 2, revenue: '$800' }
  ];

  // Simulate real-time updates
  useEffect(() => {
    if (isLive) {
      const interval = setInterval(() => {
        setChartData(prev => prev.map(item => ({
          ...item,
          value: Math.max(10, item.value + (Math.random() - 0.5) * 10)
        })));
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [isLive]);

  const timeframes = [
    { id: '24h', label: '24 Hours' },
    { id: '7d', label: '7 Days' },
    { id: '30d', label: '30 Days' },
    { id: '90d', label: '90 Days' }
  ];

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-gray-50 to-violet-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Real-Time{' '}
            <span className="gradient-text">Analytics Dashboard</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Monitor your art market performance with intelligent insights and predictive analytics
          </p>
        </motion.div>

        {/* Dashboard Controls */}
        <motion.div
          className="flex flex-col md:flex-row justify-between items-center mb-8 p-4 bg-white rounded-2xl shadow-lg border border-gray-100"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          {/* Timeframe Selector */}
          <div className="flex space-x-2 mb-4 md:mb-0">
            {timeframes.map((timeframe) => (
              <motion.button
                key={timeframe.id}
                onClick={() => setActiveTimeframe(timeframe.id as any)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                  activeTimeframe === timeframe.id
                    ? 'bg-violet-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-600 hover:bg-violet-100'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {timeframe.label}
              </motion.button>
            ))}
          </div>

          {/* Controls */}
          <div className="flex items-center space-x-3">
            <motion.button
              onClick={() => setIsLive(!isLive)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                isLive 
                  ? 'bg-emerald-500 text-white' 
                  : 'bg-gray-100 text-gray-600 hover:bg-emerald-100'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className={`w-2 h-2 rounded-full ${isLive ? 'bg-white animate-pulse' : 'bg-emerald-500'}`} />
              <span>{isLive ? 'Live' : 'Enable Live'}</span>
            </motion.button>

            <motion.button
              className="p-2 bg-gray-100 rounded-lg hover:bg-violet-100 transition-colors"
              whileHover={{ scale: 1.05, rotate: 180 }}
              whileTap={{ scale: 0.95 }}
            >
              <RefreshCw className="h-4 w-4 text-gray-600" />
            </motion.button>

            <motion.button
              className="p-2 bg-gray-100 rounded-lg hover:bg-violet-100 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Download className="h-4 w-4 text-gray-600" />
            </motion.button>
          </div>
        </motion.div>

        {/* Metrics Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.title}
              className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-500"
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: 0.4 + index * 0.1, duration: 0.8 }}
              whileHover={{ y: -5 }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-violet-100 rounded-xl flex items-center justify-center">
                  <metric.icon className="h-6 w-6 text-violet-600" />
                </div>
                <div className={`flex items-center space-x-1 text-sm font-medium ${
                  metric.trend === 'up' ? 'text-emerald-600' : 'text-red-600'
                }`}>
                  <TrendingUp className={`h-4 w-4 ${metric.trend === 'down' ? 'rotate-180' : ''}`} />
                  <span>{metric.change}</span>
                </div>
              </div>
              
              <div className="text-2xl font-bold text-gray-900 mb-1">
                {metric.value}
              </div>
              <div className="text-sm text-gray-600">
                {metric.title}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Chart */}
          <motion.div
            className="lg:col-span-2 bg-white rounded-3xl p-8 shadow-lg border border-gray-100"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">Market Trends</h3>
                <p className="text-gray-600 text-sm">Art sales and engagement over time</p>
              </div>
              <div className="flex items-center space-x-2 text-emerald-500">
                <TrendingUp className="h-5 w-5" />
                <span className="font-semibold">+15.2%</span>
              </div>
            </div>

            {/* Chart */}
            <div className="flex items-end justify-between h-64 mb-6">
              {chartData.map((item, index) => (
                <motion.div
                  key={item.label}
                  className="flex-1 mx-1"
                  initial={{ height: 0 }}
                  animate={isInView ? { height: `${(item.value / 100) * 100}%` } : {}}
                  transition={{ delay: 0.8 + index * 0.1, duration: 0.8, ease: "easeOut" }}
                >
                  <motion.div
                    className="bg-gradient-to-t from-violet-500 to-violet-600 rounded-t-lg relative group cursor-pointer"
                    style={{ height: `${(item.value / 100) * 100}%` }}
                    whileHover={{ scale: 1.05, backgroundColor: "#8B5CF6" }}
                    animate={isLive ? { 
                      height: `${(item.value / 100) * 100}%`,
                      transition: { duration: 0.5 }
                    } : {}}
                  >
                    {/* Tooltip */}
                    <AnimatePresence>
                      <motion.div
                        className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-3 py-1 rounded-lg text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileHover={{ opacity: 1, scale: 1 }}
                      >
                        {item.value} views
                        <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-2 border-r-2 border-t-4 border-transparent border-t-gray-900"></div>
                      </motion.div>
                    </AnimatePresence>
                  </motion.div>
                </motion.div>
              ))}
            </div>

            {/* Chart Labels */}
            <div className="flex justify-between text-sm text-gray-500">
              {chartData.map((item) => (
                <div key={item.label} className="flex-1 text-center">
                  {item.label}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Side Panel */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            {/* Top Performing Artworks */}
            <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
              <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
                <Zap className="h-5 w-5 text-amber-500 mr-2" />
                Top Performing Art
              </h3>
              
              <div className="space-y-4">
                {topArtworks.map((artwork, index) => (
                  <motion.div
                    key={artwork.title}
                    className="flex items-center justify-between p-3 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-100 hover:shadow-sm transition-all duration-300"
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 1 + index * 0.1, duration: 0.6 }}
                    whileHover={{ x: 5, scale: 1.02 }}
                  >
                    <div className="flex-1">
                      <div className="font-medium text-gray-900 text-sm mb-1">
                        {artwork.title}
                      </div>
                      <div className="text-xs text-gray-600 space-x-4">
                        <span>{artwork.views} views</span>
                        <span>{artwork.sales} sales</span>
                      </div>
                    </div>
                    <div className="text-sm font-bold text-emerald-600">
                      {artwork.revenue}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* AI Insights */}
            <div className="bg-gradient-to-br from-violet-50 to-emerald-50 rounded-3xl p-6 border border-violet-200">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                <BarChart3 className="h-5 w-5 text-violet-600 mr-2" />
                AI Insights
              </h3>
              
              <div className="space-y-3">
                {[
                  "Peak engagement time: 2-4 PM",
                  "Contemporary art gaining 25% more views",
                  "Mobile traffic increased by 18%",
                  "Recommend posting new pieces on Tuesday"
                ].map((insight, index) => (
                  <motion.div
                    key={index}
                    className="flex items-start space-x-3 p-3 bg-white/70 rounded-lg border border-white/50"
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 1.2 + index * 0.1, duration: 0.6 }}
                  >
                    <div className="w-2 h-2 bg-violet-500 rounded-full mt-2 flex-shrink-0" />
                    <span className="text-sm text-gray-700">{insight}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AnalyticsDashboard;