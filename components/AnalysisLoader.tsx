
import React, { useEffect, useState } from 'react';
import { UploadData, AnalysisResult } from '../types';
import { analyzeSportsVideo } from '../services/geminiService';

interface AnalysisLoaderProps {
  uploadData: UploadData;
  onComplete: (result: AnalysisResult) => void;
}

const AnalysisLoader: React.FC<AnalysisLoaderProps> = ({ uploadData, onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('กำลังเตรียมข้อมูลวิดีโอ...');

  useEffect(() => {
    const runAnalysis = async () => {
      try {
        // 1. Read file as Base64
        setStatusText('กำลังประมวลผลวิดีโอ...');
        const base64 = await fileToBase64(uploadData.file);
        setProgress(20);

        // 2. Call Gemini API
        setStatusText('AI กำลังวิเคราะห์ท่าทางและทักษะกีฬาของคุณ...');
        setProgress(40);
        
        const result = await analyzeSportsVideo(base64, uploadData.file.type);
        setProgress(85);
        
        setStatusText('จัดทำรายงานสรุปผลการทดสอบ...');
        setTimeout(() => {
          setProgress(100);
          onComplete(result);
        }, 1500);

      } catch (error) {
        console.error(error);
        alert('เกิดข้อผิดพลาดในการวิเคราะห์ โปรดลองใหม่อีกครั้ง');
      }
    };

    runAnalysis();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const result = reader.result as string;
        resolve(result.split(',')[1]);
      };
      reader.onerror = error => reject(error);
    });
  };

  return (
    <div className="max-w-xl mx-auto py-12">
      <div className="bg-white rounded-3xl shadow-2xl p-10 text-center relative overflow-hidden">
        {/* Animated background element */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gray-100">
          <div 
            className="h-full bg-blue-600 transition-all duration-500 ease-out" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        <div className="mb-8">
          <div className="relative inline-block">
            <div className="w-24 h-24 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <i className="fas fa-brain text-blue-600 text-3xl animate-pulse"></i>
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-bold text-gray-800 mb-2">กำลังประมวลผลด้วย AI</h3>
        <p className="text-gray-500 mb-8">{statusText}</p>

        <div className="space-y-3">
          <div className="flex justify-between text-xs font-semibold text-gray-400 uppercase tracking-wider">
            <span>Progress</span>
            <span>{progress}%</span>
          </div>
          <div className="h-4 bg-gray-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full transition-all duration-700 ease-in-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-3 gap-4">
          <div className="p-3 bg-blue-50 rounded-2xl">
            <i className="fas fa-video text-blue-400 mb-2"></i>
            <p className="text-[10px] font-bold text-blue-700 uppercase">Input</p>
          </div>
          <div className="p-3 bg-indigo-50 rounded-2xl">
            <i className="fas fa-microchip text-indigo-400 mb-2"></i>
            <p className="text-[10px] font-bold text-indigo-700 uppercase">Neural Net</p>
          </div>
          <div className="p-3 bg-purple-50 rounded-2xl">
            <i className="fas fa-file-invoice text-purple-400 mb-2"></i>
            <p className="text-[10px] font-bold text-purple-700 uppercase">Analysis</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisLoader;
