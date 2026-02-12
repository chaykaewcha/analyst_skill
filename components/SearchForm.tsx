
import React, { useState } from 'react';
import { Student } from '../types';

interface SearchFormProps {
  onStudentFound: (student: Student) => void;
}

const SearchForm: React.FC<SearchFormProps> = ({ onStudentFound }) => {
  const [studentId, setStudentId] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentId) return;

    setLoading(true);
    setError('');

    // Simulate search logic from the GS code provided
    // In a real app, this would call google.script.run
    setTimeout(() => {
      if (studentId === '12345') {
        onStudentFound({
          studentId: '12345',
          fullName: 'สมชาย รักเรียน',
          classNo: 'ม.5/1 เลขที่ 10'
        });
      } else if (studentId.length >= 5) {
         // Mock dynamic result
         onStudentFound({
          studentId: studentId,
          fullName: `นักเรียน ประจำตัว ${studentId}`,
          classNo: 'ม.6/2 เลขที่ 15'
        });
      } else {
        setError('ไม่พบข้อมูลนักเรียนคนนี้ในระบบ');
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md mx-auto transform transition-all hover:scale-[1.01]">
      <div className="text-center mb-8">
        <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <i className="fas fa-user-graduate text-blue-600 text-2xl"></i>
        </div>
        <h2 className="text-2xl font-bold text-gray-800">ค้นหาข้อมูลนักเรียน</h2>
        <p className="text-gray-500 mt-2">ระบุเลขประจำตัวเพื่อเริ่มต้นการวิเคราะห์ทักษะ</p>
      </div>

      <form onSubmit={handleSearch} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            เลขประจำตัวนักเรียน
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
              <i className="fas fa-id-card"></i>
            </span>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="เช่น 12345"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              disabled={loading}
              autoFocus
            />
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border-l-4 border-red-400 p-4 text-sm text-red-700">
            <div className="flex">
              <i className="fas fa-exclamation-circle mt-0.5 mr-2"></i>
              <p>{error}</p>
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={loading || !studentId}
          className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors ${
            (loading || !studentId) ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          {loading ? (
            <>
              <i className="fas fa-spinner fa-spin mr-2"></i>
              กำลังค้นหา...
            </>
          ) : (
            'ดำเนินการต่อ'
          )}
        </button>
      </form>
      
      <div className="mt-8 pt-6 border-t border-gray-100 text-center">
        <p className="text-xs text-gray-400">ระบุเลขประจำตัว 5 หลักเพื่อทดสอบ (เช่น 12345)</p>
      </div>
    </div>
  );
};

export default SearchForm;
