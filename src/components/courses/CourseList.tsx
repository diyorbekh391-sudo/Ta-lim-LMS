import React, { useState } from 'react';
import { useLms } from '../../context/LmsContext';
import { Course } from '../../types/lms';
import {
  Plus,
  BookOpen,
  Clock,
  Users,
  Calendar,
  CheckCircle,
  Trash2,
  Edit2,
  ExternalLink,
  Search,
  Sparkles,
} from 'lucide-react';

export const CourseList: React.FC = () => {
  const {
    courses,
    addCourse,
    updateCourse,
    deleteCourse,
    selectedCourseId,
    setSelectedCourseId,
    setActiveTab,
    groups,
    role,
    currentUser,
  } = useLms();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    code: '',
    description: '',
    category: 'Dasturiy Taʼminot',
    durationWeeks: 14,
    totalHours: 60,
    coverGradient: 'from-blue-600 to-indigo-700',
    selectedGroups: [] as string[],
  });

  const categories = ['all', 'Dasturiy Taʼminot', 'Maʼlumotlar Tahlili', 'Infratuzilma', 'Kiberxavfsizlik'];

  const filteredCourses = courses.filter((c) => {
    const matchesSearch =
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.code.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = selectedCategory === 'all' || c.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const openCreateModal = () => {
    setEditingCourse(null);
    setFormData({
      title: '',
      code: '',
      description: '',
      category: 'Dasturiy Taʼminot',
      durationWeeks: 14,
      totalHours: 60,
      coverGradient: 'from-blue-600 to-indigo-700',
      selectedGroups: ['grp-412'],
    });
    setIsModalOpen(true);
  };

  const openEditModal = (c: Course) => {
    setEditingCourse(c);
    setFormData({
      title: c.title,
      code: c.code,
      description: c.description,
      category: c.category,
      durationWeeks: c.durationWeeks,
      totalHours: c.totalHours,
      coverGradient: c.coverGradient,
      selectedGroups: c.groupIds || [],
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.code) return;

    if (editingCourse) {
      updateCourse(editingCourse.id, {
        title: formData.title,
        code: formData.code,
        description: formData.description,
        category: formData.category,
        durationWeeks: Number(formData.durationWeeks),
        totalHours: Number(formData.totalHours),
        coverGradient: formData.coverGradient,
        groupIds: formData.selectedGroups,
      });
    } else {
      addCourse({
        title: formData.title,
        code: formData.code,
        description: formData.description,
        category: formData.category,
        durationWeeks: Number(formData.durationWeeks),
        totalHours: Number(formData.totalHours),
        coverGradient: formData.coverGradient,
        instructor: {
          id: currentUser?.id || 'inst-1',
          name: currentUser?.fullName || 'O‘qituvchi',
          title: currentUser?.academicDegree || 'Katta O‘qituvchi',
          avatar:
            currentUser?.avatar ||
            'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
        },
        groupIds: formData.selectedGroups,
        status: 'active',
      });
    }

    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header and Call to Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded bg-indigo-600 text-white text-xs font-bold flex items-center justify-center">
              1
            </span>
            <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">Kurs yaratish va boshqarish</h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Platformada yangi fanlar ochish, sillabus, o‘quv rejasi va guruhlarni belgilash
          </p>
        </div>

        {role === 'teacher' && (
          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg shadow-xs transition-colors shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Yangi Kurs Yaratish</span>
          </button>
        )}
      </div>

      {/* Filters and Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Kurs nomi yoki kodi bo‘yicha qidirish..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
          />
        </div>

        {/* Category filter segmented control */}
        <div className="flex items-center gap-1 overflow-x-auto w-full sm:w-auto p-1 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-xs font-semibold'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              {cat === 'all' ? 'Barcha fanlar' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Courses Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredCourses.map((c) => {
          const isSelected = c.id === selectedCourseId;
          return (
            <div
              key={c.id}
              className={`bg-white dark:bg-slate-900 rounded-xl border transition-all flex flex-col justify-between overflow-hidden ${
                isSelected
                  ? 'border-indigo-600 dark:border-indigo-500 ring-2 ring-indigo-500/15 shadow-sm'
                  : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div>
                {/* Cover Header */}
                <div className={`h-24 bg-gradient-to-r ${c.coverGradient} p-4 flex flex-col justify-between text-white relative`}>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold bg-black/25 backdrop-blur-xs px-2 py-0.5 rounded">
                      {c.code}
                    </span>
                    {isSelected && (
                      <span className="text-[11px] bg-white dark:bg-slate-900 text-indigo-700 dark:text-indigo-300 px-2 py-0.5 rounded font-semibold flex items-center gap-1 shadow-xs">
                        <CheckCircle className="w-3 h-3" /> Faol kurs
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] text-white/80">{c.category}</span>
                </div>

                {/* Content body */}
                <div className="p-4 space-y-3">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 line-clamp-1">{c.title}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                    {c.description}
                  </p>

                  <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                      <span>{c.durationWeeks} hafta ({c.totalHours} soat)</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                      <span>{c.enrolledStudentsCount} nafar talaba</span>
                    </div>
                  </div>

                  {/* Groups assigned */}
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                    <span className="text-slate-400 dark:text-slate-500">Guruhlar:</span>
                    <div className="flex items-center gap-1 flex-wrap">
                      {c.groupIds?.map((gid) => {
                        const g = groups.find((grp) => grp.id === gid);
                        return (
                          <span
                            key={gid}
                            className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-1.5 py-0.5 rounded text-[10px] font-medium"
                          >
                            {g?.code || gid}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-3 bg-slate-50/70 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCourseId(c.id);
                    setActiveTab('curriculum');
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all inline-flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-indigo-600 text-white'
                      : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  <span>Mavzularni ko‘rish</span>
                  <ExternalLink className="w-3 h-3" />
                </button>

                {role === 'teacher' && (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => openEditModal(c)}
                      className="p-1.5 text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md transition-colors"
                      title="Kursni tahrirlash"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    {courses.length > 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          if (confirm(`"${c.title}" kursini o‘chirishni tasdiqlaysizmi?`)) {
                            deleteCourse(c.id);
                          }
                        }}
                        className="p-1.5 text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md transition-colors"
                        title="Kursni o‘chirish"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal for Creating or Editing Course */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xl max-w-lg w-full border border-slate-200 dark:border-slate-800 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {editingCourse ? 'Kursni tahrirlash' : 'Yangi kurs yaratish'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  O‘quv kursi parametrlari va sillabus sozlamalari
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-lg font-bold leading-none"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-4 sm:p-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Kurs nomi *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Masalan: Maʼlumotlar Tuzilmasi va Algoritmlar"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Kurs kodi *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="CS-401"
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                    className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Kategoriya
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
                  >
                    <option value="Dasturiy Taʼminot">Dasturiy Taʼminot</option>
                    <option value="Maʼlumotlar Tahlili">Maʼlumotlar Tahlili</option>
                    <option value="Infratuzilma">Infratuzilma</option>
                    <option value="Kiberxavfsizlik">Kiberxavfsizlik</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Qisqacha tavsif
                </label>
                <textarea
                  rows={3}
                  placeholder="Kurs maqsadi, o‘rganiladigan texnologiyalar va kutilayotgan natijalar..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Davomiyligi (hafta)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="40"
                    value={formData.durationWeeks}
                    onChange={(e) => setFormData({ ...formData, durationWeeks: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Jami yuklama (soat)
                  </label>
                  <input
                    type="number"
                    min="10"
                    max="200"
                    value={formData.totalHours}
                    onChange={(e) => setFormData({ ...formData, totalHours: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Biriktiriladigan Guruhlar
                </label>
                <div className="flex flex-wrap gap-2 pt-1">
                  {groups.map((g) => {
                    const isChecked = formData.selectedGroups.includes(g.id);
                    return (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => {
                          setFormData({
                            ...formData,
                            selectedGroups: isChecked
                              ? formData.selectedGroups.filter((id) => id !== g.id)
                              : [...formData.selectedGroups, g.id],
                          });
                        }}
                        className={`px-2.5 py-1 rounded text-xs font-medium border transition-colors ${
                          isChecked
                            ? 'bg-indigo-50 dark:bg-indigo-950/70 border-indigo-300 dark:border-indigo-700 text-indigo-700 dark:text-indigo-300 font-semibold'
                            : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                        }`}
                      >
                        {g.code} ({g.name})
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold shadow-xs"
                >
                  {editingCourse ? 'Saqlash' : 'Kursni yaratish'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
