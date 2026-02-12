
import React, { useState } from 'react';
import { Student, UploadData } from '../types';

interface UploadPanelProps {
  student: Student;
  onBack: () => void;
  onAnalyze: (data: UploadData) => void;
}

const UploadPanel: React.FC<UploadPanelProps> = ({ student, onBack, onAnalyze }) => {
  const [subject, setSubject] = useState('พลศึกษา');
  const [testType, setTestType] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.size > 20 * 1024 * 1024) {
        alert("ขนาดไฟล์ต้องไม่เกิน 20MB");
        return;
      }
      setFile(selectedFile);
      const url = URL.createObjectURL(selectedFile);
      setPreviewUrl(url);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !testType) return;

    onAnalyze({
      studentId: student.studentId,
      fullName: student.fullName,
      classNo: student.classNo,
      subject,
      testType,
      file
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden animate-fade-in">
      <div className="bg-gray-50 border-b border-gray-100 p-6">
        <button onClick={onBack} className="text-gray-500 hover:text-blue-600 flex items-center text-sm mb-4 transition-colors">
          <i className="fas fa-arrow-left mr-2"></i> ย้อนกลับ
        </button>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="h-14 w-14 rounded-full bg-blue-600 flex items-center justify-center text-white text-xl font-bold">
              {student.fullName.charAt(0)}
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800">{student.fullName}</h2>
              <p className="text-sm text-gray-500">{student.classNo} • รหัส: {student.studentId}</p>
            </div>
          </div>
          <div className="bg-blue-50 text-blue-700 px-4 py-1 rounded-full text-xs font-semibold">
            สถานะ: พร้อมใช้งาน
          </div>
        </div>
      </div>

      <div className="p-8">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">วิชา</label>
              <select 
                value={subject} 
                onChange={(e) => setSubject(e.target.value)}
                className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option>พลศึกษา</option>
                <option>กีฬาเพื่อสุขภาพ</option>
                <option>ทักษะกีฬาพื้นฐาน</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">ประเภทการทดสอบ</label>
              <input 
                type="text" 
                placeholder="เช่น การเสิร์ฟวอลเลย์บอล, เดาะฟุตบอล" 
                value={testType}
                onChange={(e) => setTestType(e.target.value)}
                required
                className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div className="pt-4">
              <label className="block text-sm font-medium text-gray-700 mb-4">อัปโหลดวิดีโอ (MP4/MOV)</label>
              <div 
                className={`relative border-2 border-dashed rounded-2xl p-8 transition-all text-center cursor-pointer ${
                  file ? 'border-green-300 bg-green-50' : 'border-gray-300 hover:border-blue-400 hover:bg-blue-50'
                }`}
                onClick={() => document.getElementById('video-input')?.click()}
              >
                <input 
                  id="video-input"
                  type="file" 
                  accept="video/*" 
                  onChange={handleFileChange}
                  className="hidden"
                />
                <div className="space-y-3">
                  <i className={`fas ${file ? 'fa-check-circle text-green-500' : 'fa-cloud-upload-alt text-gray-400'} text-4xl`}></i>
                  <div>
                    <p className="text-sm font-medium text-gray-700">
                      {file ? file.name : 'คลิกเพื่อเลือกไฟล์วิดีโอ'}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">ขนาดสูงสุด 20MB (MP4, MOV)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-900 rounded-2xl flex items-center justify-center overflow-hidden min-h-[300px]">
            {previewUrl ? (
              <video 
                src={previewUrl} 
                controls 
                className="w-full h-full object-contain"
              />
            ) : (
              <div className="text-center p-6 text-gray-500">
                <i className="fas fa-video text-4xl mb-4 block opacity-20"></i>
                <p className="text-sm">แสดงตัวอย่างวิดีโอที่นี่</p>
              </div>
            )}
          </div>

          <div className="md:col-span-2 flex justify-end">
            <button
              type="submit"
              disabled={!file || !testType}
              className={`flex items-center space-x-2 bg-blue-600 text-white px-8 py-4 rounded-xl font-bold shadow-lg transition-all transform active:scale-95 ${
                (!file || !testType) ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-700 hover:-translate-y-1 shadow-blue-200'
              }`}
            >
              <i className="fas fa-magic"></i>
              <span>เริ่มการวิเคราะห์ด้วย AI</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UploadPanel;
