import React, { useState, useRef } from 'react';
import { useLms } from '../../context/LmsContext';
import { VideoLesson } from '../../types/lms';
import {
  Video,
  Plus,
  Play,
  Clock,
  Eye,
  Trash2,
  FileText,
  Volume2,
  ExternalLink,
  Search,
  Sparkles,
} from 'lucide-react';

export const VideoLessonsManager: React.FC = () => {
  const {
    currentCourse,
    courseVideos,
    addVideo,
    deleteVideo,
    activeVideoForWatching,
    setActiveVideoForWatching,
    role,
  } = useLms();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // New video form
  const [title, setTitle] = useState('');
  const [topicTitle, setTopicTitle] = useState('1-Modul: Web Arxitekturasi');
  const [videoUrl, setVideoUrl] = useState(
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'
  );
  const [duration, setDuration] = useState('24:15');
  const [description, setDescription] = useState('');
  const [transcript, setTranscript] = useState('');

  if (!currentCourse) return null;

  const filteredVideos = courseVideos.filter(
    (v) =>
      v.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.topicTitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateVideo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    addVideo({
      courseId: currentCourse.id,
      title,
      topicTitle,
      duration: duration || '20:00',
      durationSeconds: 1200,
      videoUrl:
        videoUrl ||
        'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      thumbnailGradient: 'from-blue-700 via-indigo-800 to-slate-900',
      description,
      transcript: transcript || 'Video darslik transkripti tayyorlanmoqda...',
      keyTimestamps: [
        { time: '00:00', seconds: 0, title: 'Kirish va mavzu bayoni' },
        { time: '05:30', seconds: 330, title: 'Asosiy tushunchalar' },
        { time: '15:00', seconds: 900, title: 'Amaliy namoyish' },
      ],
    });

    setIsAddModalOpen(false);
    setTitle('');
    setDescription('');
    setTranscript('');
  };

  const jumpToTimestamp = (seconds: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime = seconds;
      videoRef.current.play().catch(() => {});
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded bg-rose-600 text-white text-xs font-bold flex items-center justify-center">
              4
            </span>
            <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">Video darslarni joylashtirish</h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            "{currentCourse.title}" kursi uchun video maʼruzalar, amaliy screencastlar va vaqt teglari
          </p>
        </div>

        {role === 'teacher' && (
          <button
            type="button"
            onClick={() => setIsAddModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg shadow-xs transition-colors shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Yangi Video Dars Joylash</span>
          </button>
        )}
      </div>

      {/* Filter and search */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Video dars nomi bo‘yicha qidirish..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
          Mavjud: <span className="font-bold text-slate-900 dark:text-slate-100 tabular-nums">{courseVideos.length}</span> ta video darslik
        </p>
      </div>

      {/* Videos List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredVideos.map((vid) => {
          return (
            <div
              key={vid.id}
              className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-rose-300 dark:hover:border-rose-700 transition-all flex flex-col justify-between overflow-hidden shadow-2xs group"
            >
              <div>
                {/* Video Thumbnail Box */}
                <div
                  onClick={() => setActiveVideoForWatching(vid)}
                  className={`h-40 bg-gradient-to-tr ${vid.thumbnailGradient} p-4 flex flex-col justify-between text-white relative cursor-pointer overflow-hidden`}
                >
                  <div className="flex items-center justify-between z-10">
                    <span className="text-[10px] font-bold bg-black/40 backdrop-blur-xs px-2 py-0.5 rounded text-white">
                      {vid.topicTitle}
                    </span>
                    <span className="text-[10px] font-mono bg-black/60 px-2 py-0.5 rounded text-white/90 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {vid.duration}
                    </span>
                  </div>

                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-xs border border-white/40 flex items-center justify-center text-white group-hover:scale-110 group-hover:bg-rose-600 transition-all shadow-md">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </div>
                  </div>

                  <div className="z-10 flex items-center justify-between text-[10px] text-white/80">
                    <span className="flex items-center gap-1">
                      <Eye className="w-3 h-3" /> {vid.viewsCount} marta ko‘rilgan
                    </span>
                    <span>HD 1080p</span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-4 space-y-2">
                  <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100 line-clamp-1 group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
                    {vid.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {vid.description}
                  </p>

                  {/* Timestamps preview */}
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2 flex-wrap">
                    {vid.keyTimestamps?.slice(0, 2).map((ts, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded font-mono"
                      >
                        {ts.time} {ts.title}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-3 bg-slate-50/70 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setActiveVideoForWatching(vid)}
                  className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-xs font-semibold transition-colors inline-flex items-center gap-1.5"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Darsni ko‘rish</span>
                </button>

                {role === 'teacher' && courseVideos.length > 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      if (confirm(`"${vid.title}" videosini o‘chirishni xohlaysizmi?`)) {
                        deleteVideo(vid.id);
                      }
                    }}
                    className="p-1.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md transition-colors"
                    title="Videoni o‘chirish"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Video Player Modal */}
      {activeVideoForWatching && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[92vh] flex flex-col border border-slate-200 dark:border-slate-800 overflow-hidden animate-in fade-in zoom-in-95">
            {/* Header */}
            <div className="px-5 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/80 flex items-center justify-between gap-3 shrink-0">
              <div className="min-w-0">
                <span className="text-[10px] font-bold uppercase text-rose-700 dark:text-rose-300 bg-rose-100 dark:bg-rose-950/70 px-2 py-0.5 rounded">
                  {activeVideoForWatching.topicTitle}
                </span>
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate mt-0.5">
                  {activeVideoForWatching.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideoForWatching(null)}
                className="px-3 py-1.5 bg-slate-900 dark:bg-indigo-600 text-white rounded-lg text-xs font-semibold hover:bg-slate-800 dark:hover:bg-indigo-500"
              >
                Yopish
              </button>
            </div>

            {/* Video Player */}
            <div className="bg-black aspect-video w-full flex items-center justify-center overflow-hidden">
              <video
                ref={videoRef}
                controls
                autoPlay
                className="w-full h-full object-contain"
                src={activeVideoForWatching.videoUrl}
              >
                Brauzeringiz video formatini qo‘llab-quvvatlamaydi.
              </video>
            </div>

            {/* Timestamps and Notes below video */}
            <div className="p-4 sm:p-5 overflow-y-auto space-y-4">
              <div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 mb-2">
                  Dars Mundarijasi (Vaqt belgilari bo‘yicha o‘tish):
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {activeVideoForWatching.keyTimestamps?.map((ts, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => jumpToTimestamp(ts.seconds)}
                      className="text-left p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-rose-300 dark:hover:border-rose-700 hover:bg-rose-50/50 dark:hover:bg-rose-950/40 flex items-center justify-between text-xs transition-colors"
                    >
                      <span className="font-medium text-slate-700 dark:text-slate-200">{ts.title}</span>
                      <span className="font-mono text-[11px] font-bold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60 px-1.5 py-0.5 rounded">
                        {ts.time}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 mb-1">Dars Bayoni va Ko‘rsatmalar:</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {activeVideoForWatching.description}
                </p>
              </div>

              {activeVideoForWatching.transcript && (
                <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
                  <h4 className="text-[11px] font-bold text-slate-700 dark:text-slate-200 mb-1">
                    Dars matni (Transkript):
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
                    {activeVideoForWatching.transcript}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal: Add Video */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xl max-w-lg w-full border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Yangi Video Dars Joylashtirish</h3>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-bold"
              >
                ×
              </button>
            </div>
            <form onSubmit={handleCreateVideo} className="p-4 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Video mavzusi / Sarlavhasi *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Masalan: TypeScript Asoslari va Interfeyslar"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Bog‘liq modul
                  </label>
                  <input
                    type="text"
                    value={topicTitle}
                    onChange={(e) => setTopicTitle(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Davomiyligi (daq:son)
                  </label>
                  <input
                    type="text"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Video fayl havolasi (URL yoki MP4 link)
                </label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={videoUrl}
                  onChange={(e) => setVideoUrl(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Dars haqida qisqacha maʼlumot
                </label>
                <textarea
                  rows={2}
                  placeholder="Talabalar dars davomida nimalarni bilib oladilar..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Transkript yoki asosiy konspekt
                </label>
                <textarea
                  rows={2}
                  placeholder="Dars matni va muhim formulalar..."
                  value={transcript}
                  onChange={(e) => setTranscript(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-3 py-1.5 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold"
                >
                  Videoni Joylash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
