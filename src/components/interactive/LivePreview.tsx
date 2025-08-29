import React, { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { 
  Monitor, 
  Tablet, 
  Smartphone, 
  Eye,
  Code,
  Palette,
  Type,
  Image,
  Layout,
  Settings,
  Play,
  Pause,
  RotateCcw
} from 'lucide-react';

interface PreviewDevice {
  id: 'desktop' | 'tablet' | 'mobile';
  name: string;
  icon: React.ComponentType<any>;
  width: string;
  height: string;
  scale: number;
}

interface EditableElement {
  id: string;
  type: 'text' | 'image' | 'button' | 'section';
  content: string;
  styles: {
    backgroundColor?: string;
    color?: string;
    fontSize?: string;
    fontWeight?: string;
    padding?: string;
    borderRadius?: string;
  };
  position: { x: number; y: number };
}

const LivePreview: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [activeDevice, setActiveDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [isLiveMode, setIsLiveMode] = useState(true);
  const [selectedElement, setSelectedElement] = useState<string | null>(null);
  const [elements, setElements] = useState<EditableElement[]>([
    {
      id: '1',
      type: 'text',
      content: 'Welcome to My Art Gallery',
      styles: {
        fontSize: '2rem',
        fontWeight: 'bold',
        color: '#1F2937'
      },
      position: { x: 50, y: 40 }
    },
    {
      id: '2',
      type: 'text',
      content: 'Discover contemporary artworks and exhibitions',
      styles: {
        fontSize: '1.125rem',
        color: '#6B7280'
      },
      position: { x: 50, y: 120 }
    },
    {
      id: '3',
      type: 'button',
      content: 'Explore Collection',
      styles: {
        backgroundColor: '#7C3AED',
        color: '#FFFFFF',
        padding: '12px 24px',
        borderRadius: '12px',
        fontWeight: '600'
      },
      position: { x: 50, y: 180 }
    }
  ]);

  const devices: PreviewDevice[] = [
    { 
      id: 'desktop', 
      name: 'Desktop', 
      icon: Monitor, 
      width: 'w-full', 
      height: 'h-96', 
      scale: 1 
    },
    { 
      id: 'tablet', 
      name: 'Tablet', 
      icon: Tablet, 
      width: 'w-80', 
      height: 'h-96', 
      scale: 0.85 
    },
    { 
      id: 'mobile', 
      name: 'Mobile', 
      icon: Smartphone, 
      width: 'w-64', 
      height: 'h-96', 
      scale: 0.7 
    }
  ];

  const colorPresets = [
    { name: 'Purple', value: '#7C3AED' },
    { name: 'Emerald', value: '#10B981' },
    { name: 'Blue', value: '#3B82F6' },
    { name: 'Red', value: '#EF4444' },
    { name: 'Gray', value: '#6B7280' }
  ];

  const updateElementStyle = (elementId: string, styleKey: string, value: string) => {
    setElements(prev => prev.map(element => 
      element.id === elementId 
        ? { 
            ...element, 
            styles: { 
              ...element.styles, 
              [styleKey]: value 
            } 
          }
        : element
    ));
  };

  const updateElementContent = (elementId: string, content: string) => {
    setElements(prev => prev.map(element => 
      element.id === elementId 
        ? { ...element, content }
        : element
    ));
  };

  const selectedElementData = elements.find(el => el.id === selectedElement);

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
            <span className="gradient-text">Live Preview</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            See your changes instantly across all devices with our advanced live preview system
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Design Tools Panel */}
          <motion.div
            className="lg:col-span-3 bg-white rounded-3xl p-6 shadow-lg border border-gray-100 h-fit"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-gray-900 flex items-center">
                <Settings className="h-5 w-5 text-violet-600 mr-2" />
                Design Tools
              </h3>
              
              <motion.button
                onClick={() => setIsLiveMode(!isLiveMode)}
                className={`p-2 rounded-lg transition-colors ${
                  isLiveMode 
                    ? 'bg-emerald-100 text-emerald-600' 
                    : 'bg-gray-100 text-gray-600'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {isLiveMode ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              </motion.button>
            </div>

            {/* Element Editor */}
            <AnimatePresence>
              {selectedElement && selectedElementData && (
                <motion.div
                  className="mb-8 p-4 bg-gradient-to-r from-violet-50 to-emerald-50 rounded-2xl border border-violet-200"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
                    <Code className="h-4 w-4 text-violet-600 mr-2" />
                    Editing: {selectedElementData.type}
                  </h4>

                  {/* Content Editor */}
                  {selectedElementData.type === 'text' && (
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Text Content
                      </label>
                      <motion.textarea
                        value={selectedElementData.content}
                        onChange={(e) => updateElementContent(selectedElement, e.target.value)}
                        className="w-full p-3 border border-gray-200 rounded-lg resize-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
                        rows={3}
                        whileFocus={{ scale: 1.02 }}
                      />
                    </div>
                  )}

                  {/* Style Controls */}
                  <div className="space-y-4">
                    {/* Color Picker */}
                    {selectedElementData.type === 'text' && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Text Color
                        </label>
                        <div className="flex space-x-2">
                          {colorPresets.map((color, index) => (
                            <motion.button
                              key={color.name}
                              onClick={() => updateElementStyle(selectedElement, 'color', color.value)}
                              className="w-8 h-8 rounded-lg border-2 border-white shadow-sm"
                              style={{ backgroundColor: color.value }}
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              initial={{ opacity: 0, scale: 0 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: index * 0.05, duration: 0.2 }}
                            />
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Background Color for Buttons */}
                    {selectedElementData.type === 'button' && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Background Color
                        </label>
                        <div className="flex space-x-2">
                          {colorPresets.map((color, index) => (
                            <motion.button
                              key={color.name}
                              onClick={() => updateElementStyle(selectedElement, 'backgroundColor', color.value)}
                              className="w-8 h-8 rounded-lg border-2 border-white shadow-sm"
                              style={{ backgroundColor: color.value }}
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              initial={{ opacity: 0, scale: 0 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: index * 0.05, duration: 0.2 }}
                            />
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Font Size */}
                    {selectedElementData.type === 'text' && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Font Size
                        </label>
                        <input
                          type="range"
                          min="14"
                          max="48"
                          value={parseInt(selectedElementData.styles.fontSize || '16')}
                          onChange={(e) => updateElementStyle(selectedElement, 'fontSize', `${e.target.value}px`)}
                          className="w-full"
                        />
                      </div>
                    )}
                  </div>

                  <motion.button
                    onClick={() => setSelectedElement(null)}
                    className="w-full mt-4 px-4 py-2 bg-gray-100 text-gray-600 rounded-lg font-medium hover:bg-gray-200 transition-colors"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Done Editing
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Quick Actions */}
            <div className="space-y-3">
              <h4 className="font-semibold text-gray-900 mb-3">Quick Actions</h4>
              {[
                { icon: Type, label: 'Add Text', action: 'text' },
                { icon: Image, label: 'Add Image', action: 'image' },
                { icon: Layout, label: 'Change Layout', action: 'layout' },
                { icon: Palette, label: 'Color Scheme', action: 'colors' }
              ].map((tool, index) => (
                <motion.button
                  key={tool.action}
                  className="w-full p-3 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-100 hover:shadow-md transition-all duration-300 flex items-center space-x-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + index * 0.1, duration: 0.6 }}
                  whileHover={{ scale: 1.02, x: 5 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="w-8 h-8 bg-violet-100 rounded-lg flex items-center justify-center">
                    <tool.icon className="h-4 w-4 text-violet-600" />
                  </div>
                  <span className="font-medium text-gray-700">{tool.label}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Preview Area */}
          <div className="lg:col-span-6">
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
                    {isLiveMode && (
                      <motion.div
                        className="ml-3 w-2 h-2 bg-emerald-400 rounded-full"
                        animate={{ scale: [1, 1.5, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    )}
                  </h3>
                  
                  <div className="flex space-x-2">
                    {devices.map((device) => (
                      <motion.button
                        key={device.id}
                        onClick={() => setActiveDevice(device.id)}
                        className={`p-3 rounded-xl transition-all duration-300 flex flex-col items-center space-y-1 ${
                          activeDevice === device.id
                            ? 'bg-violet-600 text-white shadow-lg'
                            : 'bg-gray-100 text-gray-600 hover:bg-violet-100'
                        }`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <device.icon className="h-5 w-5" />
                        <span className="text-xs font-medium">{device.name}</span>
                      </motion.button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Device Frame */}
              <div className="p-6 flex justify-center">
                <motion.div
                  className={`bg-gray-50 rounded-2xl relative overflow-hidden border-4 ${
                    activeDevice === 'desktop' ? 'border-gray-800' :
                    activeDevice === 'tablet' ? 'border-gray-700' : 'border-gray-600'
                  } ${devices.find(d => d.id === activeDevice)?.width} ${
                    devices.find(d => d.id === activeDevice)?.height
                  }`}
                  animate={{ 
                    scale: devices.find(d => d.id === activeDevice)?.scale || 1
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  {/* Browser/App Bar */}
                  <div className="bg-gray-200 h-8 flex items-center px-4 space-x-2">
                    <div className="flex space-x-1">
                      <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    </div>
                    {activeDevice === 'desktop' && (
                      <div className="flex-1 bg-white rounded px-3 py-1 text-xs text-gray-600">
                        myartgallery.com
                      </div>
                    )}
                  </div>

                  {/* Content Area */}
                  <div className="h-full bg-white relative p-6">
                    <AnimatePresence>
                      {elements.map((element) => (
                        <motion.div
                          key={element.id}
                          className="absolute cursor-pointer group"
                          style={{
                            left: `${element.position.x}px`,
                            top: `${element.position.y}px`,
                            ...element.styles
                          }}
                          onClick={() => setSelectedElement(element.id)}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          layout={isLiveMode}
                        >
                          {element.content}
                          
                          {/* Selection Indicator */}
                          {selectedElement === element.id && (
                            <motion.div
                              className="absolute inset-0 border-2 border-violet-500 rounded-lg pointer-events-none"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              layoutId="selection"
                            />
                          )}
                          
                          {/* Hover Indicator */}
                          <motion.div
                            className="absolute inset-0 border-2 border-emerald-400 rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity"
                            initial={{ scale: 0.95 }}
                            whileHover={{ scale: 1 }}
                          />
                        </motion.div>
                      ))}
                    </AnimatePresence>

                    {/* Live Update Indicator */}
                    {isLiveMode && (
                      <motion.div
                        className="absolute top-4 right-4 bg-emerald-500 text-white px-3 py-1 rounded-full text-xs font-medium"
                        animate={{ opacity: [1, 0.5, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        Live Updates
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Properties Panel */}
          <motion.div
            className="lg:col-span-3 bg-white rounded-3xl p-6 shadow-lg border border-gray-100 h-fit"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
              <Monitor className="h-5 w-5 text-violet-600 mr-2" />
              Preview Info
            </h3>

            {/* Current Device Info */}
            <div className="mb-6 p-4 bg-gradient-to-r from-violet-50 to-purple-50 rounded-xl border border-violet-100">
              <div className="flex items-center space-x-3">
                {React.createElement(devices.find(d => d.id === activeDevice)?.icon || Monitor, { 
                  className: "h-6 w-6 text-violet-600" 
                })}
                <div>
                  <div className="font-semibold text-violet-900 capitalize">
                    {activeDevice} Preview
                  </div>
                  <div className="text-sm text-violet-700">
                    Responsive design active
                  </div>
                </div>
              </div>
            </div>

            {/* Performance Metrics */}
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-900">Performance</h4>
              
              {[
                { label: 'Load Speed', value: '1.2s', color: 'emerald' },
                { label: 'Accessibility', value: '98%', color: 'violet' },
                { label: 'Mobile Ready', value: '100%', color: 'amber' }
              ].map((metric, index) => (
                <motion.div
                  key={metric.label}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.8 + index * 0.1, duration: 0.6 }}
                >
                  <span className="text-sm text-gray-600">{metric.label}</span>
                  <span className={`text-sm font-semibold text-${metric.color}-600`}>
                    {metric.value}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Export Options */}
            <div className="mt-8 space-y-3">
              <h4 className="font-semibold text-gray-900">Export</h4>
              
              <motion.button
                className="w-full p-3 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-xl font-medium hover:shadow-lg transition-all duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Publish Changes
              </motion.button>
              
              <motion.button
                className="w-full p-3 border-2 border-gray-200 text-gray-600 rounded-xl font-medium hover:border-violet-300 hover:text-violet-600 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Save Draft
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LivePreview;