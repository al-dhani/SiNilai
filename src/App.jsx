import React, { useState } from 'react';
import { GraduationCap, Plus, Trash2, Calculator, Award, TrendingUp, Sparkles } from 'lucide-react';

export default function SNBPCalculator() {
  const [subjects, setSubjects] = useState([
    { id: 1, name: '', semester1: '', semester2: '', semester3: '', semester4: '', semester5: '' }
  ]);
  const [result, setResult] = useState(null);

  const addSubject = () => {
    setSubjects([
      ...subjects,
      { 
        id: Date.now(), 
        name: '', 
        semester1: '', 
        semester2: '', 
        semester3: '', 
        semester4: '', 
        semester5: '' 
      }
    ]);
  };

  const removeSubject = (id) => {
    if (subjects.length > 1) {
      setSubjects(subjects.filter(s => s.id !== id));
    }
  };

  const updateSubject = (id, field, value) => {
    setSubjects(subjects.map(s => 
      s.id === id ? { ...s, [field]: value } : s
    ));
  };

  const calculateAverage = () => {
    let totalScore = 0;
    let totalEntries = 0;

    subjects.forEach(subject => {
      ['semester1', 'semester2', 'semester3', 'semester4', 'semester5'].forEach(sem => {
        const score = parseFloat(subject[sem]);
        if (!isNaN(score) && score > 0) {
          totalScore += score;
          totalEntries++;
        }
      });
    });

    if (totalEntries > 0) {
      const average = totalScore / totalEntries;
      setResult({
        average: average.toFixed(2),
        totalSubjects: subjects.length,
        totalEntries: totalEntries
      });
    }
  };

  const getGradeEmoji = (avg) => {
    if (avg >= 90) return '🌟';
    if (avg >= 80) return '🎉';
    if (avg >= 70) return '👍';
    return '💪';
  };

  const getMotivationText = (avg) => {
    if (avg >= 90) return 'Luar biasa! Kamu calon mahasiswa berprestasi!';
    if (avg >= 80) return 'Hebat! Peluangmu cerah untuk SNBP!';
    if (avg >= 70) return 'Bagus! Terus tingkatkan ya!';
    return 'Semangat! Masih ada waktu untuk improve!';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 animate-bounce">
          <div className="flex items-center justify-center gap-3 mb-4">
            <GraduationCap className="w-12 h-12 text-white" />
            <h1 className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg">
              Kalkulator Nilai SNBP
            </h1>
            <Sparkles className="w-12 h-12 text-yellow-300" />
          </div>
          <p className="text-white text-lg drop-shadow-md">
            Hitung rata-rata nilai rapor kamu dengan mudah dan seru! 🚀
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-8 mb-6">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="w-6 h-6 text-purple-600" />
            <h2 className="text-2xl font-bold text-gray-800">Input Nilai Mata Pelajaran</h2>
          </div>

          {/* Subjects List */}
          <div className="space-y-4 mb-6">
            {subjects.map((subject, index) => (
              <div key={subject.id} className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-2xl border-2 border-purple-200">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold">
                    {index + 1}
                  </div>
                  
                  <div className="flex-grow space-y-3">
                    <input
                      type="text"
                      placeholder="Nama Mata Pelajaran (contoh: Matematika)"
                      value={subject.name}
                      onChange={(e) => updateSubject(subject.id, 'name', e.target.value)}
                      className="w-full px-4 py-2 border-2 border-purple-300 rounded-xl focus:border-purple-500 focus:outline-none"
                    />
                    
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                      {['semester1', 'semester2', 'semester3', 'semester4', 'semester5'].map((sem, i) => (
                        <input
                          key={sem}
                          type="number"
                          placeholder={`Sem ${i + 1}`}
                          value={subject[sem]}
                          onChange={(e) => updateSubject(subject.id, sem, e.target.value)}
                          min="0"
                          max="100"
                          step="0.01"
                          className="px-3 py-2 border-2 border-purple-200 rounded-lg focus:border-purple-500 focus:outline-none text-center"
                        />
                      ))}
                    </div>
                  </div>

                  {subjects.length > 1 && (
                    <button
                      onClick={() => removeSubject(subject.id)}
                      className="flex-shrink-0 p-2 text-red-500 hover:bg-red-100 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col md:flex-row gap-3">
            <button
              onClick={addSubject}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all transform hover:scale-105 font-semibold shadow-lg"
            >
              <Plus className="w-5 h-5" />
              Tambah Mata Pelajaran
            </button>
            
            <button
              onClick={calculateAverage}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105 font-semibold shadow-lg"
            >
              <Calculator className="w-5 h-5" />
              Hitung Rata-Rata
            </button>
          </div>
        </div>

        {/* Result Card */}
        {result && (
          <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-8 animate-pulse">
            <div className="text-center">
              <div className="inline-block p-4 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full mb-4">
                <Award className="w-12 h-12 text-white" />
              </div>
              
              <h3 className="text-3xl font-bold text-gray-800 mb-2">
                Hasil Perhitungan
              </h3>
              
              <div className="text-7xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent my-6">
                {result.average} {getGradeEmoji(parseFloat(result.average))}
              </div>
              
              <p className="text-2xl font-semibold text-gray-700 mb-4">
                {getMotivationText(parseFloat(result.average))}
              </p>
              
              <div className="grid grid-cols-2 gap-4 mt-6 max-w-md mx-auto">
                <div className="bg-purple-100 p-4 rounded-xl">
                  <p className="text-purple-600 font-semibold">Total Mapel</p>
                  <p className="text-3xl font-bold text-purple-800">{result.totalSubjects}</p>
                </div>
                <div className="bg-pink-100 p-4 rounded-xl">
                  <p className="text-pink-600 font-semibold">Total Nilai</p>
                  <p className="text-3xl font-bold text-pink-800">{result.totalEntries}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tips Section */}
        <div className="mt-6 bg-white/90 backdrop-blur rounded-2xl p-6 shadow-lg">
          <h3 className="text-xl font-bold text-purple-800 mb-3 flex items-center gap-2">
            <Sparkles className="w-5 h-5" />
            Tips SNBP
          </h3>
          <ul className="space-y-2 text-gray-700">
            <li>✨ Masukkan semua nilai rapor dari semester 1-5</li>
            <li>🎯 Fokus pada mata pelajaran yang relevan dengan jurusan pilihanmu</li>
            <li>📚 Konsistensi nilai lebih penting dari nilai tinggi sesekali</li>
            <li>💪 Jangan lupa lengkapi prestasi dan portofolio!</li>
          </ul>
        </div>
      </div>
    </div>
  );
}