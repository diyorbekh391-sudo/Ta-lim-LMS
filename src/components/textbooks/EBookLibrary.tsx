import React, { useState } from 'react';
import { useLms } from '../../context/LmsContext';
import { EBook } from '../../types/lms';
import {
  BookOpen,
  Plus,
  Search,
  Download,
  Trash2,
  FileText,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Sparkles,
} from 'lucide-react';

export const EBookLibrary: React.FC = () => {
  const {
    currentCourse,
    courseEBooks,
    addEBook,
    deleteEBook,
    activeBookForReading,
    setActiveBookForReading,
    role,
  } = useLms();

  const [searchQuery, setSearchQuery] = useState('');
  const [isAddBookModalOpen, setIsAddBookModalOpen] = useState(false);

  // Reader state
  const [currentChapterIndex, setCurrentChapterIndex] = useState(0);
  const [fontSize, setFontSize] = useState<'sm' | 'base' | 'lg'>('base');
  const [bookmarkedPages, setBookmarkedPages] = useState<number[]>([]);
  const [readerSearch, setReaderSearch] = useState('');

  // New book form
  const [newTitle, setNewTitle] = useState('');
  const [newAuthor, setNewAuthor] = useState('');
  const [newCategory, setNewCategory] = useState('O‘quv Qo‘llanma');
  const [newPageCount, setNewPageCount] = useState(120);
  const [newFileSize, setNewFileSize] = useState('3.5 MB');
  const [newDesc, setNewDesc] = useState('');
  const [newChapterTitle, setNewChapterTitle] = useState('');
  const [newChapterContent, setNewChapterContent] = useState('');

  if (!currentCourse) return null;

  const filteredBooks = courseEBooks.filter(
    (b) =>
      b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    addEBook({
      courseId: currentCourse.id,
      title: newTitle,
      author: newAuthor || 'Kafedra professor-o‘qituvchilari',
      edition: '1-nashr',
      pageCount: Number(newPageCount),
      fileSize: newFileSize,
      category: newCategory,
      description: newDesc,
      publishedYear: 2025,
      chapters: [
        {
          title: newChapterTitle || '1-Bob. Asosiy Nazariy Maʼlumotlar',
          pageStart: 1,
          text:
            newChapterContent ||
            'Ushbu bobda fan doirasidagi asosiy tushunchalar, qonuniyatlar va amaliy tavsiyalar to‘liq aks ettirilgan.',
        },
      ],
    });

    setIsAddBookModalOpen(false);
    setNewTitle('');
    setNewAuthor('');
    setNewDesc('');
    setNewChapterTitle('');
    setNewChapterContent('');
  };

  const toggleBookmark = (chapterIdx: number) => {
    setBookmarkedPages((prev) =>
      prev.includes(chapterIdx) ? prev.filter((i) => i !== chapterIdx) : [...prev, chapterIdx]
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded bg-purple-600 text-white text-xs font-bold flex items-center justify-center">
              3
            </span>
            <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">Elektron darslik berish (Kutubxona)</h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            "{currentCourse.title}" kursi uchun raqamli o‘quv qo‘llanmalar, darsliklar va mutolaa xonasi
          </p>
        </div>

        {role === 'teacher' && (
          <button
            type="button"
            onClick={() => setIsAddBookModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg shadow-xs transition-colors shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Yangi Elektron Darslik Yuklash</span>
          </button>
        )}
      </div>

      {/* Search and stats */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Darslik nomi yoki muallif bo‘yicha qidirish..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
          Mavjud: <span className="font-bold text-slate-900 dark:text-slate-100 tabular-nums">{courseEBooks.length}</span> ta elektron qo‘llanma
        </p>
      </div>

      {/* Book Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredBooks.map((book) => {
          return (
            <div
              key={book.id}
              className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-purple-300 dark:hover:border-purple-700 transition-all flex flex-col justify-between overflow-hidden shadow-2xs"
            >
              <div className="p-5">
                <div className="flex items-start gap-4">
                  {/* Book Spine Icon Box */}
                  <div className="w-14 h-20 rounded-lg bg-gradient-to-tr from-purple-700 to-indigo-800 text-white p-2.5 flex flex-col justify-between shadow-xs shrink-0 select-none">
                    <BookOpen className="w-4 h-4 text-purple-200" />
                    <div>
                      <span className="text-[9px] uppercase tracking-wider block font-bold text-purple-200">
                        {book.category}
                      </span>
                      <span className="text-[8px] opacity-75">{book.publishedYear}</span>
                    </div>
                  </div>

                  <div className="min-w-0">
                    <span className="text-[10px] font-semibold text-purple-700 dark:text-purple-300 bg-purple-50 dark:bg-purple-950/60 px-2 py-0.5 rounded">
                      {book.category}
                    </span>
                    <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100 mt-1 line-clamp-2 leading-snug">
                      {book.title}
                    </h3>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                      Muallif: {book.author}
                    </p>
                  </div>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 mt-3 leading-relaxed">
                  {book.description}
                </p>

                <div className="flex items-center gap-3 text-[11px] text-slate-400 dark:text-slate-500 pt-3 mt-3 border-t border-slate-100 dark:border-slate-800">
                  <span>{book.pageCount} bet</span>
                  <span>·</span>
                  <span>{book.fileSize}</span>
                  <span>·</span>
                  <span>{book.chapters.length} ta bob</span>
                </div>
              </div>

              {/* Action Bar */}
              <div className="p-3 bg-slate-50/70 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => {
                    setActiveBookForReading(book);
                    setCurrentChapterIndex(0);
                  }}
                  className="px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-xs font-semibold transition-colors inline-flex items-center gap-1.5"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Darslikni O‘qish</span>
                </button>

                <div className="flex items-center gap-1">
                  <a
                    href="#download"
                    onClick={(e) => {
                      e.preventDefault();
                      alert(`"${book.title}" yuklab olish uchun tayyorlanmoqda... (Hajmi: ${book.fileSize})`);
                    }}
                    className="p-1.5 text-slate-500 dark:text-slate-400 hover:text-purple-700 dark:hover:text-purple-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md transition-colors"
                    title="PDF yuklab olish"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </a>

                  {role === 'teacher' && courseEBooks.length > 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        if (confirm(`"${book.title}" elektron darsligini o‘chirishni xohlaysizmi?`)) {
                          deleteEBook(book.id);
                        }
                      }}
                      className="p-1.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md transition-colors"
                      title="O‘chirish"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive eBook Reader Modal */}
      {activeBookForReading && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl max-w-4xl w-full h-[90vh] flex flex-col border border-slate-200 dark:border-slate-800 overflow-hidden animate-in fade-in zoom-in-95">
            {/* Reader Header */}
            <div className="px-5 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/80 flex items-center justify-between gap-3 shrink-0">
              <div className="min-w-0">
                <span className="text-[10px] font-bold uppercase text-purple-700 dark:text-purple-300 bg-purple-100 dark:bg-purple-950/70 px-2 py-0.5 rounded">
                  Elektron Kitobxon Rejimi
                </span>
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate mt-0.5">
                  {activeBookForReading.title}
                </h3>
              </div>

              {/* Reader Controls */}
              <div className="flex items-center gap-2 shrink-0">
                <div className="flex items-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-0.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setFontSize('sm')}
                    className={`px-2 py-1 rounded ${fontSize === 'sm' ? 'bg-slate-100 dark:bg-slate-800 font-bold text-slate-900 dark:text-slate-100' : 'text-slate-600 dark:text-slate-400'}`}
                    title="Kichik shrift"
                  >
                    A-
                  </button>
                  <button
                    type="button"
                    onClick={() => setFontSize('base')}
                    className={`px-2 py-1 rounded ${fontSize === 'base' ? 'bg-slate-100 dark:bg-slate-800 font-bold text-slate-900 dark:text-slate-100' : 'text-slate-600 dark:text-slate-400'}`}
                    title="O‘rtacha shrift"
                  >
                    A
                  </button>
                  <button
                    type="button"
                    onClick={() => setFontSize('lg')}
                    className={`px-2 py-1 rounded ${fontSize === 'lg' ? 'bg-slate-100 dark:bg-slate-800 font-bold text-slate-900 dark:text-slate-100' : 'text-slate-600 dark:text-slate-400'}`}
                    title="Katta shrift"
                  >
                    A+
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => toggleBookmark(currentChapterIndex)}
                  className={`p-2 rounded-lg border transition-colors ${
                    bookmarkedPages.includes(currentChapterIndex)
                      ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-300 dark:border-amber-700 text-amber-600 dark:text-amber-400'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                  }`}
                  title="Xatcho‘p qo‘yish"
                >
                  <Bookmark className="w-4 h-4 fill-current" />
                </button>

                <button
                  type="button"
                  onClick={() => setActiveBookForReading(null)}
                  className="px-3 py-1.5 bg-slate-900 dark:bg-indigo-600 text-white rounded-lg text-xs font-semibold hover:bg-slate-800 dark:hover:bg-indigo-500 transition-colors"
                >
                  Yopish
                </button>
              </div>
            </div>

            {/* Reader Body with Chapters List and Reading Surface */}
            <div className="flex-1 flex overflow-hidden">
              {/* Left: Chapters Index */}
              <div className="w-64 border-r border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-3 overflow-y-auto hidden md:block shrink-0">
                <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                  Mundarija (Boblar)
                </p>
                <div className="space-y-1">
                  {activeBookForReading.chapters.map((ch, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setCurrentChapterIndex(idx)}
                      className={`w-full text-left p-2.5 rounded-lg text-xs transition-colors flex items-start gap-2 ${
                        currentChapterIndex === idx
                          ? 'bg-purple-100/70 dark:bg-purple-950/70 text-purple-900 dark:text-purple-200 font-semibold border border-purple-300 dark:border-purple-700'
                          : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span className="tabular-nums font-mono text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">
                        {idx + 1}.
                      </span>
                      <span className="line-clamp-2">{ch.title}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Right: Reading Canvas */}
              <div className="flex-1 p-6 sm:p-10 overflow-y-auto bg-white dark:bg-slate-900 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 mb-6">
                    <span className="text-xs font-semibold text-purple-700 dark:text-purple-300">
                      {activeBookForReading.chapters[currentChapterIndex]?.title}
                    </span>
                    <span className="text-xs text-slate-400 dark:text-slate-500 font-mono">
                      Bob {currentChapterIndex + 1} / {activeBookForReading.chapters.length}
                    </span>
                  </div>

                  {/* Prose Area with custom font size */}
                  <div
                    className={`text-slate-800 dark:text-slate-200 leading-relaxed font-serif whitespace-pre-line ${
                      fontSize === 'sm'
                        ? 'text-xs'
                        : fontSize === 'lg'
                        ? 'text-base sm:text-lg'
                        : 'text-sm sm:text-base'
                    }`}
                  >
                    {activeBookForReading.chapters[currentChapterIndex]?.text ||
                      'Ushbu bob uchun matn tez orada to‘ldiriladi.'}
                  </div>
                </div>

                {/* Bottom navigation within reader */}
                <div className="pt-8 mt-8 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <button
                    type="button"
                    disabled={currentChapterIndex === 0}
                    onClick={() => setCurrentChapterIndex((prev) => Math.max(0, prev - 1))}
                    className="px-3 py-1.5 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-1"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>Oldingi bob</span>
                  </button>

                  <span className="text-xs text-slate-400 dark:text-slate-500">
                    O‘qish jarayoni: {Math.round(((currentChapterIndex + 1) / activeBookForReading.chapters.length) * 100)}%
                  </span>

                  <button
                    type="button"
                    disabled={currentChapterIndex >= activeBookForReading.chapters.length - 1}
                    onClick={() =>
                      setCurrentChapterIndex((prev) =>
                        Math.min(activeBookForReading.chapters.length - 1, prev + 1)
                      )
                    }
                    className="px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-xs font-semibold disabled:opacity-40 flex items-center gap-1"
                  >
                    <span>Keyingi bob</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Add new EBook */}
      {isAddBookModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xl max-w-lg w-full border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Yangi Elektron Darslik Joylash</h3>
              <button
                type="button"
                onClick={() => setIsAddBookModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-bold"
              >
                ×
              </button>
            </div>
            <form onSubmit={handleCreateBook} className="p-4 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Darslik nomi *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Masalan: Axborot Xavfsizligi Nazariyasi"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Muallif(lar)
                  </label>
                  <input
                    type="text"
                    placeholder="Prof. A. Yusupov"
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Turi / Kategoriya
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
                  >
                    <option value="Darslik">Darslik</option>
                    <option value="O‘quv Qo‘llanma">O‘quv Qo‘llanma</option>
                    <option value="Maʼruzalar Matni">Maʼruzalar Matni</option>
                    <option value="Laboratoriya Ishlanmasi">Laboratoriya Ishlanmasi</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Sahifalar soni
                  </label>
                  <input
                    type="number"
                    value={newPageCount}
                    onChange={(e) => setNewPageCount(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Fayl hajmi
                  </label>
                  <input
                    type="text"
                    value={newFileSize}
                    onChange={(e) => setNewFileSize(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  1-Bob Sarlavhasi
                </label>
                <input
                  type="text"
                  placeholder="1-Bob. Fan predmeti va vazifalari"
                  value={newChapterTitle}
                  onChange={(e) => setNewChapterTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  1-Bob Matni (yoki matn qisqartmasi)
                </label>
                <textarea
                  rows={3}
                  placeholder="Elektron darslikning kirish bob matnini bu yerga joylashtiring..."
                  value={newChapterContent}
                  onChange={(e) => setNewChapterContent(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddBookModalOpen(false)}
                  className="px-3 py-1.5 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold"
                >
                  Darslikni Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
