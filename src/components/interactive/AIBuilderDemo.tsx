import React, { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { 
  MousePointer2, 
  Wand2, 
  Eye, 
  Smartphone, 
  Tablet, 
  Monitor,
  Palette,
  Type,
  Image,
  Layout,
  Sparkles,
  Play
} from 'lucide-react';

interface DraggableElement {
  id: string;
  type: 'text' | 'image' | 'button';
  content: string;
  position: { x: number; y: number };
  size: { width: number; height: number };
}

const AIBuilderDemo: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [selectedDevice, setSelectedDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [isDemoActive, setIsDemoActive] = useState(false);
  const [elements, setElements] = useState<DraggableElement[]>([
    {
      id: '1',
      type: 'text',
      content: 'Welcome to My Gallery',
      position: { x: 50, y: 30 },
      size: { width: 300, height: 60 }
    },
    {
      id: '2',
      type: 'image',
      content: 'Gallery Image',
      position: { x: 50, y: 120 },
      size: { width: 250, height: 180 }
    },
    {
      id: '3',
      type: 'button',
      content: 'View Collection',
      position: { x: 50, y: 320 },
      size: { width: 150, height: 45 }
    }
  ]);

  const devices = [
    { id: 'desktop', icon: Monitor, label: 'Desktop', width: 'w-full', height: 'h-96' },
    { id: 'tablet', icon: Tablet, label: 'Tablet', width: 'w-80', height: 'h-96' },
    { id: 'mobile', icon: Smartphone, label: 'Mobile', width: 'w-64', height: 'h-96' }
  ];

  const aiSuggestions = [
    "Optimize image placement for better visual hierarchy",
    "Adjust color contrast for accessibility",
    "Recommend grid layout for gallery view",
    "Suggest call-to-action improvements"
  ];

  const tools = [
    { icon: Type, label: 'Text', type: 'text' },
    { icon: Image, label: 'Image', type: 'image' },
    { icon: Layout, label: 'Layout', type: 'layout' },
    { icon: Palette, label: 'Colors', type: 'colors' }
  ];

  const startDemo = () => {
    setIsDemoActive(true);
    // Simulate AI suggestions appearing
    setTimeout(() => {
      // Add some animation or state changes
    }, 1000);
  };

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
            Interactive{' '}
            <span className="gradient-text">AI Builder Demo</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Experience the power of our drag-and-drop AI builder with real-time suggestions
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Tools Panel */}
          <motion.div
            className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100 h-fit"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
              <Wand2 className="h-5 w-5 text-violet-600 mr-2" />
              Design Tools
            </h3>

            <div className="space-y-4">
              {tools.map((tool, index) => (
                <motion.button
                  key={tool.type}
                  className="w-full p-4 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-100 hover:shadow-md transition-all duration-300 flex items-center space-x-3"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.4 + index * 0.1, duration: 0.6 }}
                  whileHover={{ scale: 1.02, x: 5 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="w-10 h-10 bg-violet-100 rounded-lg flex items-center justify-center">
                    <tool.icon className="h-5 w-5 text-violet-600" />
                  </div>
                  <span className="font-medium text-gray-800">{tool.label}</span>
                </motion.button>
              ))}
            </div>

            {/* AI Suggestions */}
            <AnimatePresence>
              {isDemoActive && (
                <motion.div
                  className="mt-8 p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl border border-emerald-200"
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.9 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="flex items-center mb-3">
                    <Sparkles className="h-4 w-4 text-emerald-600 mr-2" />
                    <span className="text-sm font-medium text-emerald-800">AI Suggestions</span>
                  </div>
                  <div className="space-y-2">
                    {aiSuggestions.slice(0, 2).map((suggestion, index) => (
                      <motion.div
                        key={index}
                        className="text-xs text-emerald-700 p-2 bg-white/50 rounded-lg"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + index * 0.2, duration: 0.4 }}
                      >
                        {suggestion}
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Canvas Area */}
          <div className="lg:col-span-2">
            <motion.div
              className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              {/* Device Selector */}
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-gray-900 flex items-center">
                    <Eye className="h-5 w-5 text-violet-600 mr-2" />
                    Live Preview
                  </h3>
                  
                  <div className="flex space-x-2">
                    {devices.map((device) => (
                      <motion.button
                        key={device.id}
                        onClick={() => setSelectedDevice(device.id as any)}
                        className={`p-2 rounded-lg transition-all duration-300 ${
                          selectedDevice === device.id
                            ? 'bg-violet-600 text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-violet-100'
                        }`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <device.icon className="h-4 w-4" />
                      </motion.button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Canvas */}
              <div className="p-6 flex justify-center">
                <motion.div
                  className={`bg-gray-50 rounded-xl relative overflow-hidden border-2 border-gray-200 ${
                    devices.find(d => d.id === selectedDevice)?.width
                  } ${devices.find(d => d.id === selectedDevice)?.height}`}
                  animate={{ 
                    scale: selectedDevice === 'desktop' ? 1 : selectedDevice === 'tablet' ? 0.9 : 0.8 
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  {/* Draggable Elements */}
                  <AnimatePresence>
                    {elements.map((element) => (
                      <motion.div
                        key={element.id}
                        className={`absolute cursor-move ${
                          element.type === 'text' 
                            ? 'bg-gradient-to-r from-violet-100 to-purple-100 border-violet-200' 
                            : element.type === 'image'
                            ? 'bg-gradient-to-r from-emerald-100 to-teal-100 border-emerald-200'
                            : 'bg-gradient-to-r from-amber-100 to-orange-100 border-amber-200'
                        } border-2 rounded-lg p-3 flex items-center justify-center text-sm font-medium shadow-sm`}
                        style={{
                          left: element.position.x,
                          top: element.position.y,
                          width: element.size.width,
                          height: element.size.height
                        }}
                        drag
                        dragConstraints={{ left: 0, right: 300, top: 0, bottom: 300 }}
                        whileDrag={{ 
                          scale: 1.1, 
                          zIndex: 10,
                          boxShadow: "0 10px 30px rgba(0, 0, 0, 0.2)"
                        }}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.6, duration: 0.4 }}
                      >
                        {element.content}
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {/* Demo Start Overlay */}
                  {!isDemoActive && (
                    <motion.div
                      className="absolute inset-0 bg-violet-900/10 backdrop-blur-sm flex items-center justify-center"
                      initial={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <motion.button
                        onClick={startDemo}
                        className="px-8 py-4 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-xl font-semibold flex items-center group shadow-lg"
                        whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(76, 29, 149, 0.3)" }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                        Start Interactive Demo
                      </motion.button>
                    </motion.div>
                  )}
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Properties Panel */}
          <motion.div
            className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100 h-fit"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
              <MousePointer2 className="h-5 w-5 text-violet-600 mr-2" />
              Properties
            </h3>

            <div className="space-y-6">
              {/* Device Info */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Current Device
                </label>
                <div className="p-3 bg-gradient-to-r from-violet-50 to-purple-50 rounded-lg border border-violet-100">
                  <div className="flex items-center space-x-2">
                    {React.createElement(devices.find(d => d.id === selectedDevice)?.icon || Monitor, { 
                      className: "h-4 w-4 text-violet-600" 
                    })}
                    <span className="text-sm font-medium text-violet-800 capitalize">
                      {selectedDevice}
                    </span>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Quick Actions
                </label>
                <div className="space-y-2">
                  {[
                    "Auto-align elements",
                    "Optimize for mobile",
                    "Apply brand colors",
                    "Generate content"
                  ].map((action, index) => (
                    <motion.button
                      key={action}
                      className="w-full p-3 text-left text-sm bg-gradient-to-r from-gray-50 to-white rounded-lg border border-gray-100 hover:shadow-sm transition-all duration-300 hover:bg-violet-50"
                      initial={{ opacity: 0, x: 20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.8 + index * 0.1, duration: 0.4 }}
                      whileHover={{ x: 5 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {action}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Performance Metrics */}
              <AnimatePresence>
                {isDemoActive && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ delay: 1, duration: 0.5 }}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Live Metrics
                    </label>
                    <div className="space-y-3">
                      {[
                        { label: "Page Speed", value: "98/100", color: "emerald" },
                        { label: "Accessibility", value: "95/100", color: "violet" },
                        { label: "Mobile Ready", value: "100%", color: "amber" }
                      ].map((metric, index) => (
                        <motion.div
                          key={metric.label}
                          className="flex items-center justify-between p-2 bg-gray-50 rounded-lg"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 1.2 + index * 0.1, duration: 0.4 }}
                        >
                          <span className="text-xs text-gray-600">{metric.label}</span>
                          <span className={`text-xs font-medium text-${metric.color}-600`}>
                            {metric.value}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AIBuilderDemo;