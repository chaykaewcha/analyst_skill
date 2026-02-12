
import React from 'react';
import { Student, AnalysisResult, UploadData } from '../types';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';

interface ResultsDashboardProps {
  student: Student;
  testInfo: UploadData;
  result: AnalysisResult;
  onReset: () => void;
}

const ResultsDashboard: React.FC<ResultsDashboardProps> = ({ student, testInfo, result, onReset }) => {
  const radarData = [
    { subject: 'ท่าทาง', value: result.scores.posture },
    { subject: 'เทคนิค', value: result.scores.technique },
    { subject: 'คล่องแคล่ว', value: result.scores.agility },
    { subject: 'สม่ำเสมอ', value: result.scores.consistency },
    { subject: 'ประสิทธิภาพ', value: result.scores.efficiency },
  ];

  const getScoreColor = (score: number) => {
    if (score >= 8) return 'text-green-600 bg-green-50';
    if (score >= 6) return 'text-blue-600 bg-blue-50';
    if (score >= 4) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const getScoreBorder = (score: number) => {
    if (score >= 8) return 'border-green-500';
    if (score >= 6) return 'border-blue-500';
    if (score >= 4) return 'border-yellow-500';
    return 'border-red-500';
  };

  return (
    <div className="animate-fade-in space-y-6 pb-12">
      {/* Top Profile Card */}
      <div className="bg-white rounded-2xl shadow-lg p-6 border-b-4 border-blue-600 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className="bg-blue-100 p-3 rounded-xl">
            <i className="fas fa-medal text-blue-600 text-2xl"></i>
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-800">{student.fullName}</h2>
            <p className="text-sm text-gray-500">{student.classNo} • {testInfo.testType}</p>
          </div>
        </div>
        <div className="flex space-x-2">
          <button 
            onClick={() => window.print()}
            className="flex-1 md:flex-none flex items-center justify-center space-x-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-gray-200 transition-colors"
          >
            <i className="fas fa-print"></i>
            <span>พิมพ์ผล</span>
          </button>
          <button 
            onClick={onReset}
            className="flex-1 md:flex-none flex items-center justify-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors"
          >
            <i className="fas fa-redo"></i>
            <span>เริ่มทดสอบใหม่</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Score Card */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
            <div className="p-8">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-lg font-bold text-gray-800">คะแนนการประเมิน</h3>
                <span className="text-xs text-gray-400 font-medium">เกณฑ์ระดับมัธยมศึกษา</span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {radarData.map((item, idx) => (
                  <div key={idx} className={`p-4 rounded-2xl border-2 text-center ${getScoreBorder(item.value)} ${getScoreColor(item.value)}`}>
                    <p className="text-[10px] font-bold uppercase mb-1 opacity-70">{item.subject}</p>
                    <p className="text-2xl font-black">{item.value}</p>
                    <p className="text-[10px] mt-1">/ 10</p>
                  </div>
                ))}
              </div>

              <div className="mt-10 flex flex-col md:flex-row items-center gap-8 border-t border-gray-100 pt-8">
                <div className="text-center md:text-left">
                  <p className="text-sm text-gray-400 font-semibold mb-1">คะแนนรวมทั้งหมด</p>
                  <p className="text-6xl font-black text-gray-800">{result.totalScore}<span className="text-xl text-gray-300 ml-1">/ 50</span></p>
                </div>
                <div className="flex-1 grid grid-cols-1 gap-4 w-full">
                   <div>
                     <div className="flex justify-between items-center mb-1">
                       <span className="text-xs font-bold text-gray-500 uppercase">ค่าเฉลี่ยสมรรถนะ</span>
                       <span className="text-xs font-black text-blue-600">{result.averageScore * 10}%</span>
                     </div>
                     <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                       <div 
                         className="h-full bg-blue-600 rounded-full transition-all duration-1000"
                         style={{ width: `${result.averageScore * 10}%` }}
                       ></div>
                     </div>
                   </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-green-50 rounded-2xl p-6 border border-green-100">
              <div className="flex items-center space-x-2 text-green-700 mb-4">
                <i className="fas fa-check-circle"></i>
                <h4 className="font-bold">จุดเด่นที่พบ</h4>
              </div>
              <p className="text-gray-700 text-sm leading-relaxed">{result.strengths}</p>
            </div>
            <div className="bg-orange-50 rounded-2xl p-6 border border-orange-100">
              <div className="flex items-center space-x-2 text-orange-700 mb-4">
                <i className="fas fa-arrow-up"></i>
                <h4 className="font-bold">สิ่งที่ควรพัฒนา</h4>
              </div>
              <p className="text-gray-700 text-sm leading-relaxed">{result.improvements}</p>
            </div>
          </div>

          <div className="bg-indigo-600 text-white rounded-2xl p-8 shadow-lg shadow-indigo-100">
            <div className="flex items-center space-x-3 mb-4">
              <i className="fas fa-lightbulb text-yellow-300"></i>
              <h4 className="font-bold text-lg">คำแนะนำสำหรับผู้ฝึกสอน</h4>
            </div>
            <p className="text-indigo-50 text-sm leading-loose italic">
              "{result.comments}"
            </p>
          </div>
        </div>

        {/* Sidebar Viz */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl shadow-xl p-6 h-fit">
            <h3 className="text-center font-bold text-gray-800 mb-6">กราฟวิเคราะห์ทักษะ</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                  <PolarGrid strokeDasharray="3 3" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10 }} />
                  <Radar
                    name="Skills"
                    dataKey="value"
                    stroke="#2563eb"
                    fill="#2563eb"
                    fillOpacity={0.5}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-6 space-y-2">
              <div className="flex justify-between text-xs border-b border-gray-50 pb-2">
                <span className="text-gray-500">วันที่ทดสอบ</span>
                <span className="font-bold text-gray-800">{new Date().toLocaleDateString('th-TH')}</span>
              </div>
              <div className="flex justify-between text-xs border-b border-gray-50 pb-2">
                <span className="text-gray-500">รหัสการทดสอบ</span>
                <span className="font-bold text-gray-800">TX-{Math.floor(Math.random() * 90000) + 10000}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-6">
            <h4 className="font-bold text-gray-800 mb-4">สถานะการบันทึกข้อมูล</h4>
            <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-start space-x-3">
              <div className="bg-green-500 text-white rounded-full p-1 text-[8px]">
                <i className="fas fa-check"></i>
              </div>
              <div>
                <p className="text-xs font-bold text-green-800">บันทึกเรียบร้อย</p>
                <p className="text-[10px] text-green-600 mt-0.5">ข้อมูลถูกจัดเก็บลงใน Google Sheets สำเร็จ</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsDashboard;
