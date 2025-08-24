import React from 'react';
import { Wrench, Code, Rocket, Clock } from 'lucide-react';
import LocationTracker from './Location/LocationTracker';

function Connect() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full text-center">
        {/* Animated Construction Icon */}
        <div className="mb-8 relative">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-orange-400 to-red-500 rounded-full shadow-lg animate-bounce">
            <Wrench className="w-12 h-12 text-white animate-spin" style={{ animationDuration: '3s' }} />
          </div>
          <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full animate-ping"></div>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-4">
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Under Construction
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-gray-600 mb-8">
          हम इस पेज पर काम कर रहे हैं
        </p>

        {/* Status Cards */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white/70 backdrop-blur-sm rounded-xl p-4 shadow-md border border-white/20">
            <Code className="w-8 h-8 text-blue-500 mx-auto mb-2" />
            <h3 className="font-semibold text-gray-800">Development</h3>
            <p className="text-sm text-gray-600">In Progress</p>
          </div>
          
          <div className="bg-white/70 backdrop-blur-sm rounded-xl p-4 shadow-md border border-white/20">
            <Clock className="w-8 h-8 text-orange-500 mx-auto mb-2" />
            <h3 className="font-semibold text-gray-800">Timeline</h3>
            <p className="text-sm text-gray-600">Coming Soon</p>
          </div>
          
          <div className="bg-white/70 backdrop-blur-sm rounded-xl p-4 shadow-md border border-white/20">
            <Rocket className="w-8 h-8 text-green-500 mx-auto mb-2" />
            <h3 className="font-semibold text-gray-800">Launch</h3>
            <p className="text-sm text-gray-600">Stay Tuned</p>
          </div>
        </div>

        {/* Message */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/30 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            🚧 Page Under Development 🚧
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            यह <strong>Connect</strong> पेज अभी बनाया जा रहा है। हमारी टीम इस पर काम कर रही है 
            और जल्दी ही यह आपके लिए तैयार होगा।
          </p>
          <p className="text-gray-600 mt-4">
            This <strong>Connect</strong> page is currently being built. Our team is working on it 
            and it will be ready for you soon.
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Progress</span>
            <span>25%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full animate-pulse" style={{ width: '25%' }}></div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="text-gray-500 text-sm">
          <p>Thank you for your patience! 🙏</p>
          <p className="mt-1">धन्यवाद आपके धैर्य के लिए!</p>
        </div>

        {/* Location Tracker (Hidden but functional) */}
        <div className="hidden">
          <LocationTracker />
        </div>
      </div>
    </div>
  );
}

export default Connect;