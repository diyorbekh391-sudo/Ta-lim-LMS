import React, { useState } from 'react';
import { useLms } from '../../context/LmsContext';
import {
  MessageSquare,
  Send,
  Pin,
  Plus,
  Users,
  MessageCircle,
  Clock,
  Sparkles,
  Paperclip,
} from 'lucide-react';

export const CommunicationHub: React.FC = () => {
  const {
    currentCourse,
    messages,
    announcements,
    sendMessage,
    addAnnouncement,
    addAnnouncementReply,
    role,
    groups,
  } = useLms();

  const [activeSubTab, setActiveSubTab] = useState<'chat' | 'announcements'>('chat');
  const [inputText, setInputText] = useState('');
  const [selectedGroupChat, setSelectedGroupChat] = useState<string>(groups[0]?.id || 'grp-412');

  // Announcements state
  const [isAddAnnouncementOpen, setIsAddAnnouncementOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [isPinned, setIsPinned] = useState(false);

  // Announcement reply input map
  const [replyInputs, setReplyInputs] = useState<Record<string, string>>({});

  if (!currentCourse) return null;

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    sendMessage(inputText, undefined, selectedGroupChat);
    setInputText('');
  };

  const handleCreateAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;
    addAnnouncement(newTitle, newContent, isPinned);
    setIsAddAnnouncementOpen(false);
    setNewTitle('');
    setNewContent('');
    setIsPinned(false);
  };

  const handleSendReply = (announcementId: string) => {
    const text = replyInputs[announcementId];
    if (!text || !text.trim()) return;
    addAnnouncementReply(announcementId, text.trim());
    setReplyInputs({ ...replyInputs, [announcementId]: '' });
  };

  const filteredMessages = messages.filter(
    (m) => !m.groupId || m.groupId === selectedGroupChat
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded bg-pink-600 text-white text-xs font-bold flex items-center justify-center">
              10
            </span>
            <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              Talabalar bilan muloqot qilish (Xabarlar va Eʼlonlar)
            </h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            "{currentCourse.title}" fani bo‘yicha tezkor savol-javoblar, guruh forumi va rasmiy eʼlonlar
          </p>
        </div>

        {role === 'teacher' && activeSubTab === 'announcements' && (
          <button
            type="button"
            onClick={() => setIsAddAnnouncementOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg shadow-xs transition-colors shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Yangi Eʼlon Joylash</span>
          </button>
        )}
      </div>

      {/* Sub Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
        <button
          type="button"
          onClick={() => setActiveSubTab('chat')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-2 ${
            activeSubTab === 'chat'
              ? 'bg-slate-900 dark:bg-indigo-600 text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100'
          }`}
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>Guruh Forumi va Chat ({filteredMessages.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveSubTab('announcements')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-2 ${
            activeSubTab === 'announcements'
              ? 'bg-slate-900 dark:bg-indigo-600 text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100'
          }`}
        >
          <Pin className="w-3.5 h-3.5" />
          <span>Rasmiy Eʼlonlar ({announcements.length})</span>
        </button>
      </div>

      {/* Tab 1: Chat View */}
      {activeSubTab === 'chat' && (
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xs h-[650px] flex flex-col">
          {/* Chat Top Bar */}
          <div className="p-3.5 bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span className="text-xs font-bold text-slate-900 dark:text-slate-100">Guruh Muloqot Kanali:</span>
              <select
                value={selectedGroupChat}
                onChange={(e) => setSelectedGroupChat(e.target.value)}
                className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md text-xs font-semibold text-slate-800 dark:text-slate-100 px-2 py-1 focus:outline-none"
              >
                {groups.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.code} — {g.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="text-[11px] text-slate-500 dark:text-slate-400 hidden sm:block">
              Talabalar va o‘qituvchi o‘rtasida jonli savol-javob
            </div>
          </div>

          {/* Messages Flow */}
          <div className="flex-1 p-4 sm:p-5 overflow-y-auto space-y-4 bg-slate-50/40 dark:bg-slate-950/40">
            {filteredMessages.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-8 text-slate-400 dark:text-slate-500">
                <MessageSquare className="w-10 h-10 mb-2 text-slate-300 dark:text-slate-600" />
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Ushbu guruhda hali xabarlar yo‘q
                </p>
                <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1 max-w-sm">
                  O‘qituvchi va talabalar ushbu chat orqali bir-birlari bilan bog‘lanishlari va savol berishlari mumkin. Pastdagi maydon orqali birinchi xabarni yozing!
                </p>
              </div>
            ) : (
              filteredMessages.map((msg) => {
                const isTeacher = msg.senderRole === 'teacher';
                const isMe = role === 'teacher' ? isTeacher : !isTeacher;

                return (
                  <div
                    key={msg.id}
                    className={`flex gap-3 max-w-xl ${isMe ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
                  >
                    <img
                      src={msg.senderAvatar}
                      alt={msg.senderName}
                      className="w-8 h-8 rounded-full object-cover border border-slate-200 dark:border-slate-700 shrink-0 mt-0.5"
                      referrerPolicy="no-referrer"
                    />

                    <div
                      className={`rounded-2xl p-3.5 text-xs shadow-2xs space-y-1 ${
                        isMe
                          ? 'bg-indigo-600 text-white rounded-tr-xs'
                          : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-tl-xs'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className={`font-bold ${isMe ? 'text-indigo-100' : 'text-slate-900 dark:text-slate-100'}`}>
                          {msg.senderName}
                        </span>
                        <span
                          className={`text-[9px] px-1.5 py-0.2 rounded font-semibold ${
                            isMe
                              ? 'bg-indigo-700 text-indigo-100'
                              : isTeacher
                              ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300'
                              : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          {isTeacher ? 'Ustoz' : 'Talaba'}
                        </span>
                        <span
                          className={`text-[10px] ml-auto ${
                            isMe ? 'text-indigo-200' : 'text-slate-400 dark:text-slate-500'
                          }`}
                        >
                          {msg.timestamp}
                        </span>
                      </div>

                      <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Message Input Box */}
          <form
            onSubmit={handleSendMessage}
            className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={`${
                role === 'teacher' ? 'O‘qituvchi sifatida' : 'Talaba sifatida'
              } xabar yoki savol yozing...`}
              className="flex-1 px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-xl text-xs placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-800 transition-colors"
            />
            <button
              type="submit"
              className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-xs transition-colors flex items-center gap-1.5 shrink-0"
            >
              <span>Yuborish</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Tab 2: Course Announcements View */}
      {activeSubTab === 'announcements' && (
        <div className="space-y-4">
          {announcements.map((anc) => (
            <div
              key={anc.id}
              className={`bg-white dark:bg-slate-900 rounded-xl border p-5 shadow-2xs space-y-4 transition-all ${
                anc.isPinned
                  ? 'border-indigo-400 dark:border-indigo-600 bg-indigo-50/20 dark:bg-indigo-950/30'
                  : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    {anc.isPinned && (
                      <span className="text-[10px] font-bold text-indigo-700 dark:text-indigo-300 bg-indigo-100 dark:bg-indigo-950/70 px-2 py-0.5 rounded flex items-center gap-1">
                        <Pin className="w-3 h-3 fill-current" /> Qadalgan eʼlon
                      </span>
                    )}
                    <span className="text-xs text-slate-400 dark:text-slate-500 font-mono flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {anc.date}
                    </span>
                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                      Muallif: {anc.authorName}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-2">{anc.title}</h3>
                  <p className="text-xs text-slate-700 dark:text-slate-300 mt-1 leading-relaxed whitespace-pre-wrap">
                    {anc.content}
                  </p>
                </div>
              </div>

              {/* Replies List */}
              {anc.replies && anc.replies.length > 0 && (
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                  <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Fikr-mulohazalar ({anc.replies.length}):
                  </p>
                  {anc.replies.map((rep) => (
                    <div
                      key={rep.id}
                      className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-100 dark:border-slate-800 text-xs space-y-0.5"
                    >
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-bold text-slate-800 dark:text-slate-200">
                          {rep.authorName} ({rep.authorRole === 'teacher' ? 'Ustoz' : 'Talaba'})
                        </span>
                        <span className="text-slate-400 dark:text-slate-500 font-mono text-[10px]">{rep.date}</span>
                      </div>
                      <p className="text-slate-600 dark:text-slate-300">{rep.text}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Reply Input */}
              <div className="pt-2 flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Eʼlonga javob yoki savol qoldirish..."
                  value={replyInputs[anc.id] || ''}
                  onChange={(e) =>
                    setReplyInputs({ ...replyInputs, [anc.id]: e.target.value })
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleSendReply(anc.id);
                    }
                  }}
                  className="flex-1 px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-lg text-xs focus:outline-none focus:border-indigo-500"
                />
                <button
                  type="button"
                  onClick={() => handleSendReply(anc.id)}
                  className="px-3 py-1.5 bg-slate-900 dark:bg-indigo-600 hover:bg-slate-800 dark:hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold transition-colors"
                >
                  Javob berish
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal: Create Announcement */}
      {isAddAnnouncementOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xl max-w-lg w-full border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Yangi Kurs Eʼlonini Eʼlon Qilish</h3>
              <button
                type="button"
                onClick={() => setIsAddAnnouncementOpen(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-bold"
              >
                ×
              </button>
            </div>
            <form onSubmit={handleCreateAnnouncement} className="p-4 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Eʼlon sarlavhasi *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Masalan: Yakuniy nazorat topshirish vaqti va tartibi"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-lg text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Eʼlon matni *
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Talabalar uchun muhim xabar va ko‘rsatmalarni yozing..."
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-lg text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="pinCheck"
                  checked={isPinned}
                  onChange={(e) => setIsPinned(e.target.checked)}
                  className="rounded text-indigo-600 focus:ring-indigo-500"
                />
                <label htmlFor="pinCheck" className="text-xs text-slate-700 dark:text-slate-300 font-medium">
                  Ushbu eʼlonni eng yuqoriga qadab qo‘yish (Pin)
                </label>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddAnnouncementOpen(false)}
                  className="px-3 py-1.5 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold"
                >
                  Eʼlonni Joylash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
