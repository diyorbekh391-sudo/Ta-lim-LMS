import React, { useState } from 'react';
import { useLms } from '../../context/LmsContext';
import { GradebookEntry } from '../../types/lms';
import {
  BarChart3,
  Search,
  Download,
  Filter,
  CheckCircle,
  AlertTriangle,
  Award,
  Sparkles,
  Edit2,
  Save,
} from 'lucide-react';

export const GradebookTable: React.FC = () => {
  const {
    currentCourse,
    courseGradebook,
    updateGradeEntry,
    groups,
    role,
    showNotification,
  } = useLms();

  const [selectedGroupFilter, setSelectedGroupFilter] = useState<string>('all');
  const [searchName, setSearchName] = useState<string>('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editFields, setEditFields] = useState<Partial<GradebookEntry>>({});

  if (!currentCourse) return null;

  const filteredEntries = courseGradebook.filter((entry) => {
    const matchesGroup =
      selectedGroupFilter === 'all' || entry.studentGroup.includes(selectedGroupFilter);
    const matchesSearch = entry.studentName.toLowerCase().includes(searchName.toLowerCase());
    return matchesGroup && matchesSearch;
  });

  const handleStartEdit = (entry: GradebookEntry) => {
    if (role !== 'teacher') return;
    setEditingId(entry.id);
    setEditFields({
      attendancePercent: entry.attendancePercent,
      assignmentsScore: entry.assignmentsScore,
      quizzesScore: entry.quizzesScore,
      midtermExamScore: entry.midtermExamScore,
      finalExamScore: entry.finalExamScore,
    });
  };

  const handleSaveEdit = (id: string) => {
    updateGradeEntry(id, editFields);
    setEditingId(null);
  };

  const getGradeBadge = (letter: GradebookEntry['letterGrade']) => {
    switch (letter) {
      case 'A':
        return 'text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800/70';
      case 'B':
        return 'text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 border-blue-200 dark:border-blue-800/70';
      case 'C':
        return 'text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-800/70';
      case 'D':
        return 'text-orange-700 dark:text-orange-300 bg-orange-50 dark:bg-orange-950/60 border-orange-200 dark:border-orange-800/70';
      default:
        return 'text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/60 border-rose-200 dark:border-rose-800/70';
    }
  };

  const exportCSV = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      'Talaba,Guruh,Davomat,Topshiriqlar (30),Testlar (20),Oraliq (20),Yakuniy (30),Jami (100),Baho\n' +
      filteredEntries
        .map(
          (e) =>
            `"${e.studentName}","${e.studentGroup}",${e.attendancePercent}%,${e.assignmentsScore},${e.quizzesScore},${e.midtermExamScore},${e.finalExamScore},${e.totalScore},"${e.letterGrade}"`
        )
        .join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `baholash_jurnali_${currentCourse.code}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showNotification('Baholash jurnali CSV formatida yuklab olindi');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded bg-orange-600 text-white text-xs font-bold flex items-center justify-center">
              8
            </span>
            <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">Baholash (Elektron Jurnal)</h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            "{currentCourse.title}" fani bo‘yicha 100 ballik akademik reyting, oraliq va yakuniy baholar
          </p>
        </div>

        <button
          type="button"
          onClick={exportCSV}
          className="inline-flex items-center gap-2 px-3.5 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold rounded-lg shadow-2xs transition-colors shrink-0"
        >
          <Download className="w-4 h-4 text-slate-500 dark:text-slate-400" />
          <span>Excel (CSV) ga Eksport</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Talaba ismi bo‘yicha qidirish..."
            value={searchName}
            onChange={(e) => setSearchName(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg text-xs placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        {/* Group filter */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
          <select
            value={selectedGroupFilter}
            onChange={(e) => setSelectedGroupFilter(e.target.value)}
            className="px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-200 focus:outline-none focus:border-indigo-500"
          >
            <option value="all">Barcha guruhlar</option>
            {groups.map((g) => (
              <option key={g.id} value={g.code}>
                {g.code} ({g.name})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Grade Table */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50/90 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 font-semibold border-b border-slate-200 dark:border-slate-800 text-[11px] uppercase tracking-wider">
                <th className="py-3 px-4">№</th>
                <th className="py-3 px-4">Talaba F.I.Sh.</th>
                <th className="py-3 px-3">Guruh</th>
                <th className="py-3 px-3 text-right">Davomat</th>
                <th className="py-3 px-3 text-right">Topshiriqlar (30)</th>
                <th className="py-3 px-3 text-right">Testlar (20)</th>
                <th className="py-3 px-3 text-right">Oraliq (20)</th>
                <th className="py-3 px-3 text-right">Yakuniy (30)</th>
                <th className="py-3 px-4 text-right">Jami Ball (100)</th>
                <th className="py-3 px-3 text-center">Baho</th>
                {role === 'teacher' && <th className="py-3 px-3 text-center">Amallar</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredEntries.length === 0 ? (
                <tr>
                  <td colSpan={11} className="py-14 text-center text-xs text-slate-400 dark:text-slate-500">
                    Jurnalda hali talabalar ro‘yxati yoki baholari mavjud emas. Talabalar tizimdan ro‘yxatdan o‘tgach va amaliy ishlar yoki testlarni bajargach, ularning baholari bu yerda avtomatik shakllanadi.
                  </td>
                </tr>
              ) : (
                filteredEntries.map((entry, idx) => {
                  const isEditing = editingId === entry.id;

                  return (
                    <tr
                      key={entry.id}
                      className={`hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors ${
                        isEditing ? 'bg-indigo-50/40 dark:bg-indigo-950/30' : ''
                      }`}
                    >
                      <td className="py-3 px-4 text-slate-400 dark:text-slate-500 font-mono text-[11px] tabular-nums">
                        {idx + 1}
                      </td>

                      <td className="py-3 px-4">
                        <span className="font-bold text-slate-900 dark:text-slate-100 block">{entry.studentName}</span>
                        <span className="text-[10px] text-slate-400 dark:text-slate-500">ID: {entry.studentId}</span>
                      </td>

                      <td className="py-3 px-3">
                        <span className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded font-medium text-[11px]">
                          {entry.studentGroup}
                        </span>
                      </td>

                      {/* Attendance */}
                      <td className="py-3 px-3 text-right tabular-nums font-mono">
                        {isEditing ? (
                          <input
                            type="number"
                            min="0"
                            max="100"
                            value={editFields.attendancePercent}
                            onChange={(e) =>
                              setEditFields({
                                ...editFields,
                                attendancePercent: Number(e.target.value),
                              })
                            }
                            className="w-14 px-1 py-0.5 text-right border border-slate-200 dark:border-slate-700 rounded bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                          />
                        ) : (
                          <span
                            className={
                              entry.attendancePercent < 80
                                ? 'text-amber-600 dark:text-amber-400 font-bold'
                                : 'text-slate-700 dark:text-slate-300'
                            }
                          >
                            {entry.attendancePercent}%
                          </span>
                        )}
                      </td>

                      {/* Assignments */}
                      <td className="py-3 px-3 text-right tabular-nums font-mono">
                        {isEditing ? (
                          <input
                            type="number"
                            min="0"
                            max="30"
                            value={editFields.assignmentsScore}
                            onChange={(e) =>
                              setEditFields({
                                ...editFields,
                                assignmentsScore: Number(e.target.value),
                              })
                            }
                            className="w-14 px-1 py-0.5 text-right border border-slate-200 dark:border-slate-700 rounded bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                          />
                        ) : (
                          <span className="font-semibold text-slate-900 dark:text-slate-100">
                            {entry.assignmentsScore}
                          </span>
                        )}
                      </td>

                      {/* Quizzes */}
                      <td className="py-3 px-3 text-right tabular-nums font-mono">
                        {isEditing ? (
                          <input
                            type="number"
                            min="0"
                            max="20"
                            value={editFields.quizzesScore}
                            onChange={(e) =>
                              setEditFields({
                                ...editFields,
                                quizzesScore: Number(e.target.value),
                              })
                            }
                            className="w-14 px-1 py-0.5 text-right border border-slate-200 dark:border-slate-700 rounded bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                          />
                        ) : (
                          <span className="font-semibold text-slate-900 dark:text-slate-100">
                            {entry.quizzesScore}
                          </span>
                        )}
                      </td>

                      {/* Midterm */}
                      <td className="py-3 px-3 text-right tabular-nums font-mono">
                        {isEditing ? (
                          <input
                            type="number"
                            min="0"
                            max="20"
                            value={editFields.midtermExamScore}
                            onChange={(e) =>
                              setEditFields({
                                ...editFields,
                                midtermExamScore: Number(e.target.value),
                              })
                            }
                            className="w-14 px-1 py-0.5 text-right border border-slate-200 dark:border-slate-700 rounded bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                          />
                        ) : (
                          <span className="text-slate-700 dark:text-slate-300">{entry.midtermExamScore}</span>
                        )}
                      </td>

                      {/* Final */}
                      <td className="py-3 px-3 text-right tabular-nums font-mono">
                        {isEditing ? (
                          <input
                            type="number"
                            min="0"
                            max="30"
                            value={editFields.finalExamScore}
                            onChange={(e) =>
                              setEditFields({
                                ...editFields,
                                finalExamScore: Number(e.target.value),
                              })
                            }
                            className="w-14 px-1 py-0.5 text-right border border-slate-200 dark:border-slate-700 rounded bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                          />
                        ) : (
                          <span className="text-slate-700 dark:text-slate-300">{entry.finalExamScore}</span>
                        )}
                      </td>

                      {/* Total Score */}
                      <td className="py-3 px-4 text-right tabular-nums font-mono">
                        <span className="text-sm font-bold text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 rounded">
                          {entry.totalScore}
                        </span>
                      </td>

                      {/* Letter Grade */}
                      <td className="py-3 px-3 text-center">
                        <span
                          className={`px-2 py-0.5 rounded text-xs font-bold border ${getGradeBadge(
                            entry.letterGrade
                          )}`}
                        >
                          {entry.letterGrade}
                        </span>
                      </td>

                      {/* Actions */}
                      {role === 'teacher' && (
                        <td className="py-3 px-3 text-center">
                          {isEditing ? (
                            <button
                              type="button"
                              onClick={() => handleSaveEdit(entry.id)}
                              className="p-1.5 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 rounded"
                              title="Saqlash"
                            >
                              <Save className="w-4 h-4" />
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleStartEdit(entry)}
                              className="p-1.5 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 rounded"
                              title="Tahrirlash"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </td>
                      )}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Legend / Info footer */}
        <div className="p-3 bg-slate-50/80 dark:bg-slate-800/60 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <span>
              <strong className="text-slate-700 dark:text-slate-200">A:</strong> 90–100 ball (Aʼlo)
            </span>
            <span>
              <strong className="text-slate-700 dark:text-slate-200">B:</strong> 80–89 ball (Yaxshi)
            </span>
            <span>
              <strong className="text-slate-700 dark:text-slate-200">C:</strong> 70–79 ball (Qoniqarli)
            </span>
            <span>
              <strong className="text-slate-700 dark:text-slate-200">D:</strong> 60–69 ball (Yetarli)
            </span>
            <span>
              <strong className="text-slate-700 dark:text-slate-200">F:</strong> &lt; 60 ball (Qoniqarsiz)
            </span>
          </div>
          <span>Jami: {filteredEntries.length} talaba jurnalda qayd etilgan</span>
        </div>
      </div>
    </div>
  );
};
