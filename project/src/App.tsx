import React, { useState, useRef } from 'react';
import { 
  Upload, 
  Play, 
  Pause, 
  Activity, 
  Zap, 
  Target, 
  Brain,
  FileVideo,
  CheckCircle,
  Clock,
  BarChart3,
  Cpu,
  Database
} from 'lucide-react';

interface ProcessingMetrics {
  accuracy: number;
  latency: number;
  bleuScore: number;
  processingTime: number;
}

interface CaptionResult {
  timestamp: number;
  caption: string;
  confidence: number;
}

function App() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [captions, setCaptions] = useState<CaptionResult[]>([]);
  const [metrics, setMetrics] = useState<ProcessingMetrics>({
    accuracy: 96.2,
    latency: 1.4,
    bleuScore: 3.2,
    processingTime: 0
  });
  const [currentCaption, setCurrentCaption] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const sampleCaptions = [
    { timestamp: 0, caption: "A person walking through a bustling city street with tall buildings", confidence: 98.5 },
    { timestamp: 2, caption: "The camera pans to show busy traffic and pedestrians crossing", confidence: 97.2 },
    { timestamp: 5, caption: "A close-up view of people sitting at an outdoor cafe", confidence: 95.8 },
    { timestamp: 8, caption: "The scene transitions to a beautiful sunset over the urban skyline", confidence: 99.1 }
  ];

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('video/')) {
      setSelectedFile(file);
      setCaptions([]);
      setCurrentCaption('');
    }
  };

  const handleDragOver = (event: React.DragEvent) => {
    event.preventDefault();
  };

  const handleDrop = (event: React.DragEvent) => {
    event.preventDefault();
    const file = event.dataTransfer.files[0];
    if (file && file.type.startsWith('video/')) {
      setSelectedFile(file);
      setCaptions([]);
      setCurrentCaption('');
    }
  };

  const processVideo = async () => {
    if (!selectedFile) return;

    setIsProcessing(true);
    setMetrics(prev => ({ ...prev, processingTime: 0 }));
    
    // Simulate processing time
    for (let i = 0; i <= 100; i += 10) {
      await new Promise(resolve => setTimeout(resolve, 100));
      setMetrics(prev => ({ ...prev, processingTime: i }));
    }
    
    // Simulate caption generation
    setCaptions(sampleCaptions);
    setCurrentCaption(sampleCaptions[0].caption);
    setIsProcessing(false);
  };

  const togglePlayback = () => {
    setIsPlaying(!isPlaying);
    if (!isPlaying && captions.length > 0) {
      // Simulate caption updates during playback
      let index = 0;
      const interval = setInterval(() => {
        if (index < captions.length) {
          setCurrentCaption(captions[index].caption);
          index++;
        } else {
          setIsPlaying(false);
          clearInterval(interval);
        }
      }, 2000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900">
      {/* Header */}
      <header className="border-b border-white/10 bg-black/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">WAN/VACE Captioning Engine</h1>
                <p className="text-blue-200 text-sm">Advanced Video Understanding with Transformer Architecture</p>
              </div>
            </div>
            <div className="flex items-center space-x-6 text-sm text-blue-200">
              <div className="flex items-center space-x-2">
                <Target className="w-4 h-4" />
                <span>96.2% Accuracy</span>
              </div>
              <div className="flex items-center space-x-2">
                <Zap className="w-4 h-4" />
                <span>1.4ms Latency</span>
              </div>
              <div className="flex items-center space-x-2">
                <BarChart3 className="w-4 h-4" />
                <span>BLEU: 3.2</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Upload and Processing Area */}
          <div className="lg:col-span-2 space-y-6">
            {/* Upload Area */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 p-6">
              <h2 className="text-xl font-semibold text-white mb-4 flex items-center">
                <FileVideo className="w-5 h-5 mr-2" />
                Video Upload & Processing
              </h2>
              
              <div
                className="border-2 border-dashed border-blue-400/50 rounded-xl p-8 text-center hover:border-blue-400 transition-colors cursor-pointer"
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                <p className="text-blue-100 text-lg mb-2">
                  {selectedFile ? selectedFile.name : 'Drop your video here or click to browse'}
                </p>
                <p className="text-blue-300 text-sm">Supports MP4, AVI, MOV formats</p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="video/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />
              </div>

              {selectedFile && (
                <div className="mt-6 flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={processVideo}
                      disabled={isProcessing}
                      className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 text-white px-6 py-2 rounded-lg font-medium flex items-center space-x-2 transition-all"
                    >
                      {isProcessing ? (
                        <>
                          <Activity className="w-4 h-4 animate-spin" />
                          <span>Processing...</span>
                        </>
                      ) : (
                        <>
                          <Cpu className="w-4 h-4" />
                          <span>Generate Captions</span>
                        </>
                      )}
                    </button>
                    
                    {captions.length > 0 && (
                      <button
                        onClick={togglePlayback}
                        className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg font-medium flex items-center space-x-2 transition-all"
                      >
                        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                        <span>{isPlaying ? 'Pause' : 'Preview'}</span>
                      </button>
                    )}
                  </div>
                  
                  {isProcessing && (
                    <div className="flex items-center space-x-2 text-blue-200">
                      <div className="w-32 bg-white/20 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${metrics.processingTime}%` }}
                        />
                      </div>
                      <span className="text-sm">{metrics.processingTime}%</span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Current Caption Display */}
            {currentCaption && (
              <div className="bg-gradient-to-r from-blue-500/20 to-purple-600/20 backdrop-blur-sm rounded-2xl border border-blue-400/30 p-6">
                <h3 className="text-lg font-semibold text-white mb-3">Generated Caption</h3>
                <p className="text-blue-100 text-lg leading-relaxed">{currentCaption}</p>
                {isPlaying && (
                  <div className="mt-4 flex items-center space-x-2 text-blue-300">
                    <Activity className="w-4 h-4 animate-pulse" />
                    <span className="text-sm">Live captioning in progress...</span>
                  </div>
                )}
              </div>
            )}

            {/* Caption Timeline */}
            {captions.length > 0 && (
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 p-6">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                  <Clock className="w-5 h-5 mr-2" />
                  Caption Timeline
                </h3>
                <div className="space-y-3">
                  {captions.map((caption, index) => (
                    <div key={index} className="flex items-start space-x-4 p-3 bg-white/5 rounded-lg">
                      <div className="text-blue-400 text-sm font-mono mt-1">
                        {Math.floor(caption.timestamp / 60)}:{(caption.timestamp % 60).toString().padStart(2, '0')}
                      </div>
                      <div className="flex-1">
                        <p className="text-blue-100">{caption.caption}</p>
                        <div className="mt-1 flex items-center space-x-2">
                          <div className="w-16 bg-white/20 rounded-full h-1">
                            <div 
                              className="bg-green-400 h-1 rounded-full"
                              style={{ width: `${caption.confidence}%` }}
                            />
                          </div>
                          <span className="text-xs text-green-400">{caption.confidence}%</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar - Metrics and Architecture */}
          <div className="space-y-6">
            {/* Performance Metrics */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 p-6">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                <Activity className="w-5 h-5 mr-2" />
                Performance Metrics
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-blue-200">Accuracy</span>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span className="text-white font-semibold">{metrics.accuracy}%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-blue-200">Latency</span>
                  <div className="flex items-center space-x-2">
                    <Zap className="w-4 h-4 text-yellow-400" />
                    <span className="text-white font-semibold">{metrics.latency}ms</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-blue-200">BLEU Score</span>
                  <div className="flex items-center space-x-2">
                    <BarChart3 className="w-4 h-4 text-purple-400" />
                    <span className="text-white font-semibold">{metrics.bleuScore}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Technical Architecture */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 p-6">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                <Brain className="w-5 h-5 mr-2" />
                Architecture
              </h3>
              <div className="space-y-3">
                <div className="p-3 bg-blue-500/20 rounded-lg border border-blue-400/30">
                  <h4 className="font-medium text-blue-200 mb-1">WAN Embeddings</h4>
                  <p className="text-xs text-blue-300">Wide-area contextual video understanding</p>
                </div>
                <div className="p-3 bg-purple-500/20 rounded-lg border border-purple-400/30">
                  <h4 className="font-medium text-purple-200 mb-1">VACE Transformers</h4>
                  <p className="text-xs text-purple-300">Video-aware caption encoding</p>
                </div>
                <div className="p-3 bg-green-500/20 rounded-lg border border-green-400/30">
                  <h4 className="font-medium text-green-200 mb-1">Hugging Face Pipeline</h4>
                  <p className="text-xs text-green-300">Optimized model deployment</p>
                </div>
              </div>
            </div>

            {/* Model Information */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 p-6">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                <Database className="w-5 h-5 mr-2" />
                Model Details
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-blue-200">Model Type</span>
                  <span className="text-white">Encoder-Decoder</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-200">Parameters</span>
                  <span className="text-white">124M</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-200">Training Data</span>
                  <span className="text-white">1.2M clips</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-200">Inference Time</span>
                  <span className="text-white">1.4ms</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;