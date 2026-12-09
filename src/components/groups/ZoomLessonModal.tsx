import React, { useState } from 'react';
import { useLms } from '../../context/LmsContext';
import {
  Video,
  VideoOff,
  Mic,
  MicOff,
  MonitorUp,
  Hand,
  Copy,
  Check,
  ExternalLink,
  Users,
  MessageSquare,
  Send,
  Settings,
  X,
  Play,
  Square,
  CalendarClock,
  Lock,
} from 'lucide-react';

export const ZoomLessonModal: React.FC = () => {
  const {
    activeZoomGroupId,
    setActiveZoomGroupId,
    groups,
    students,
    currentUser,
    role,
    messages,
    sendMessage,
    startGroupZoomLesson,
    endGroupZoomLesson,
    updateGroupZoom,
  } = useLms();

  const [camOn, setCamOn] = useState(true);
  const [micOn, setMicOn] = useState(role !== 'student');
  const [screenSharing, setScreenSharing] = useState(false);
  const [handRaised, setHandRaised] = useState(false);
  const [copiedField, setCopiedField] = useState<'link' | 'id' | null>(null);
  const [modalView, setModalView] = useState<'room' | 'settings'>('room');
  const [chatText, setChatText] = useState('');

  const group = groups.find((g) => g.id === activeZoomGroupId);

  const [editTopic, setEditTopic] = useState(group?.zoomSession?.topic || '');
  const [editJoinUrl, setEditJoinUrl] = useState(group?.zoomSession?.joinUrl || '');
  const [editMeetingId, setEditMeetingId] = useState(group?.zoomSession?.meetingId || '');
  const [editPasscode, setEditPasscode] = useState(group?.zoomSession?.passcode || '');
  const [editSchedule, setEditSchedule] = useState(group?.zoomSession?.scheduleText || '');

  React.useEffect(() => {
    if (group?.zoomSession) {
      setEditTopic(group.zoomSession.topic);
      setEditJoinUrl(group.zoomSession.joinUrl);
      setEditMeetingId(group.zoomSession.meetingId);
      setEditPasscode(group.zoomSession.passcode);
      setEditSchedule(group.zoomSession.scheduleText);
      setModalView('room');
    }
  }, [activeZoomGroupId]);

  if (!activeZoomGroupId || !group || !group.zoomSession) return null;

  const zoom = group.zoomSession;
  const isStaff = role === 'teacher' || role === 'admin';
  const groupStudents = students.filter((s) => s.groupId === group.id);
  const groupMessages = messages.filter((m) => m.groupId === group.id);

  const handleCopy = (text: string, type: 'link' | 'id') => {
    navigator.clipboard?.writeText(text);
    setCopiedField(type);
    setTimeout(() => setCopiedField(null), 1800);
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatText.trim()) return;
    sendMessage(chatText.trim(), undefined, group.id);
    setChatText('');
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateGroupZoom(group.id, {
      topic: editTopic.trim() || zoom.topic,
      joinUrl: editJoinUrl.trim() || zoom.joinUrl,
      meetingId: editMeetingId.trim() || zoom.meetingId,
      passcode: editPasscode.trim() || zoom.passcode,
      scheduleText: editSchedule.trim() || zoom.scheduleText,
    });
    setModalView('room');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5">
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl w-full max-w-5xl max-h-[92vh] flex flex-col overflow-hidden">
        {/* Top Modal Header */}
        <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 bg-slate-50 dark:bg-slate-800/80">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-blue-600 text-white flex items-center justify-center shrink-0">
              <Video className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-bold text-slate-900 dark:text-slate-100">{group.code}</span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{group.name}</span>
                <span aria-hidden="true">·</span>
                <span
                  className={
                    zoom.isLive
                      ? 'text-emerald-700 dark:text-emerald-400 font-semibold'
                      : 'text-slate-500 dark:text-slate-400'
                  }
                >
                  {zoom.isLive ? 'Jonli Zoom darsi' : 'Kutish xonasi'}
                </span>
              </div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate">{zoom.topic}</h2>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {isStaff && (
              <button
                type="button"
                onClick={() => setModalView(modalView === 'room' ? 'settings' : 'room')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                  modalView === 'settings'
                    ? 'bg-slate-900 dark:bg-indigo-600 text-white border-slate-900 dark:border-indigo-600'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                <Settings className="w-3.5 h-3.5" />
                <span>{modalView === 'settings' ? 'Dars xonasiga qaytish' : 'Zoom sozlamalari'}</span>
              </button>
            )}

            <a
              href={zoom.joinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Zoom ilovasida ochish</span>
            </a>

            <button
              type="button"
              onClick={() => setActiveZoomGroupId(null)}
              className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-700 rounded-lg transition-colors"
              aria-label="Yopish"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        {modalView === 'settings' && isStaff ? (
          <form onSubmit={handleSaveSettings} className="p-6 space-y-4 overflow-y-auto bg-white dark:bg-slate-900">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {group.code} guruhi uchun Zoom konferensiya maʼlumotlari
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Haqiqiy Zoom uchrashuv havolasi, ID va parolni kiriting — talabalar bir klikda qo‘shilishlari mumkin.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Dars mavzusi / Xona nomi
                </label>
                <input
                  type="text"
                  required
                  value={editTopic}
                  onChange={(e) => setEditTopic(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg text-xs focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Zoom qo‘shilish havolasi (Join URL)
                </label>
                <input
                  type="url"
                  required
                  placeholder="https://zoom.us/j/..."
                  value={editJoinUrl}
                  onChange={(e) => setEditJoinUrl(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-lg text-xs font-mono focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Meeting ID
                </label>
                <input
                  type="text"
                  required
                  value={editMeetingId}
                  onChange={(e) => setEditMeetingId(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg text-xs font-mono tabular-nums focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Kirish paroli (Passcode)
                </label>
                <input
                  type="text"
                  required
                  value={editPasscode}
                  onChange={(e) => setEditPasscode(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg text-xs font-mono focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Dars jadvali vaqti
                </label>
                <input
                  type="text"
                  placeholder="Masalan: Dushanba / Chorshanba · 10:00"
                  value={editSchedule}
                  onChange={(e) => setEditSchedule(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-lg text-xs focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setModalView('room')}
                className="px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                Bekor qilish
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold"
              >
                Sozlamalarni saqlash
              </button>
            </div>
          </form>
        ) : (
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 min-h-0 overflow-hidden">
            {/* Left: Video Stage & Controls */}
            <div className="lg:col-span-2 bg-slate-900 text-white p-4 sm:p-5 flex flex-col justify-between gap-4 overflow-y-auto">
              {/* Credentials Strip */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-slate-800/90 border border-slate-700 text-xs">
                <div className="flex flex-wrap items-center gap-4">
                  <div>
                    <span className="text-slate-400 mr-1.5">Meeting ID:</span>
                    <span className="font-mono font-semibold tabular-nums text-white">{zoom.meetingId}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Lock className="w-3 h-3 text-slate-400" />
                    <span className="text-slate-400 mr-1">Parol:</span>
                    <span className="font-mono font-semibold text-white">{zoom.passcode}</span>
                  </div>
                  <div className="flex items-center gap-1 text-slate-300">
                    <CalendarClock className="w-3.5 h-3.5 text-blue-400" />
                    <span>{zoom.scheduleText}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(zoom.joinUrl, 'link')}
                  className="px-2.5 py-1 bg-slate-700 hover:bg-slate-600 rounded-md text-[11px] font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
                >
                  {copiedField === 'link' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Nusxalandi</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Havolani nusxalash</span>
                    </>
                  )}
                </button>
              </div>

              {/* Video Grid Stage */}
              <div className="flex-1 flex flex-col justify-center">
                {screenSharing ? (
                  <div className="rounded-xl border border-blue-500/40 bg-slate-800/80 p-6 text-center space-y-2 min-h-[240px] flex flex-col items-center justify-center">
                    <MonitorUp className="w-10 h-10 text-blue-400 mx-auto" />
                    <p className="text-sm font-semibold text-white">
                      {currentUser?.fullName || zoom.hostName} ekranini ulashmoqda
                    </p>
                    <p className="text-xs text-slate-400 max-w-md">
                      {group.code} guruhining barcha ishtirokchilari taqdimot va kod namoyishini real vaqtda ko‘rmoqda.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* Active Current User Tile */}
                    <div className="relative rounded-xl bg-slate-800 border border-slate-700 aspect-video flex flex-col items-center justify-center p-4 overflow-hidden">
                      {camOn ? (
                        <div className="flex flex-col items-center gap-2">
                          <div className="w-14 h-14 rounded-full bg-blue-600 text-white font-bold text-lg flex items-center justify-center">
                            {(currentUser?.fullName || 'F').charAt(0).toUpperCase()}
                          </div>
                          <span className="text-xs text-slate-300">
                            {zoom.isLive ? 'Video aloqa faol' : 'Kamera tayyor'}
                          </span>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-2 text-slate-400">
                          <VideoOff className="w-8 h-8" />
                          <span className="text-xs">Kamera o‘chirilgan</span>
                        </div>
                      )}

                      <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-xs">
                        <span className="bg-slate-950/75 px-2 py-0.5 rounded font-medium truncate">
                          {currentUser?.fullName || 'Siz'} ({role === 'student' ? 'Talaba' : 'O‘qituvchi'})
                        </span>
                        <span className="bg-slate-950/75 p-1 rounded">
                          {micOn ? (
                            <Mic className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <MicOff className="w-3.5 h-3.5 text-rose-400" />
                          )}
                        </span>
                      </div>
                    </div>

                    {/* Host / Group Status Tile */}
                    <div className="relative rounded-xl bg-slate-800/70 border border-slate-700 aspect-video flex flex-col items-center justify-center p-4 text-center">
                      <Users className="w-8 h-8 text-blue-400 mb-2" />
                      <p className="text-xs font-semibold text-white">
                        {zoom.isLive ? `Dars olib boruvchi: ${zoom.hostName}` : 'Dars boshlanishi kutilmoqda'}
                      </p>
                      <p className="text-[11px] text-slate-400 mt-1 tabular-nums">
                        Guruhdagi talabalar: {groupStudents.length} nafar
                      </p>
                      {handRaised && (
                        <span className="mt-2 px-2 py-0.5 bg-amber-500/20 text-amber-300 rounded text-[11px] font-medium">
                          Qo‘l ko‘tarildi
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Media Controls Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-800">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setMicOn(!micOn)}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                      micOn ? 'bg-slate-800 hover:bg-slate-700 text-white' : 'bg-rose-600 text-white'
                    }`}
                  >
                    {micOn ? <Mic className="w-3.5 h-3.5" /> : <MicOff className="w-3.5 h-3.5" />}
                    <span>{micOn ? 'Mikrofon yoniq' : 'Mikrofon o‘chiq'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCamOn(!camOn)}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                      camOn ? 'bg-slate-800 hover:bg-slate-700 text-white' : 'bg-rose-600 text-white'
                    }`}
                  >
                    {camOn ? <Video className="w-3.5 h-3.5" /> : <VideoOff className="w-3.5 h-3.5" />}
                    <span>{camOn ? 'Kamera yoniq' : 'Kamera o‘chiq'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setScreenSharing(!screenSharing)}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                      screenSharing ? 'bg-blue-600 text-white' : 'bg-slate-800 hover:bg-slate-700 text-white'
                    }`}
                  >
                    <MonitorUp className="w-3.5 h-3.5" />
                    <span>{screenSharing ? 'Ulashishni to‘xtatish' : 'Ekran ulashish'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setHandRaised(!handRaised)}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                      handRaised ? 'bg-amber-600 text-white' : 'bg-slate-800 hover:bg-slate-700 text-white'
                    }`}
                  >
                    <Hand className="w-3.5 h-3.5" />
                    <span>Qo‘l ko‘tarish</span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {isStaff && (
                    zoom.isLive ? (
                      <button
                        type="button"
                        onClick={() => endGroupZoomLesson(group.id)}
                        className="px-3.5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                      >
                        <Square className="w-3.5 h-3.5" />
                        <span>Darsni yakunlash</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => startGroupZoomLesson(group.id)}
                        className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                      >
                        <Play className="w-3.5 h-3.5" />
                        <span>Darsni boshlash</span>
                      </button>
                    )
                  )}
                </div>
              </div>
            </div>

            {/* Right: Live Group Zoom Chat & Participants */}
            <div className="bg-white dark:bg-slate-900 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-800 flex flex-col min-h-[280px] max-h-[460px] lg:max-h-none">
              <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-slate-100">
                  <MessageSquare className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>{group.code} Dars Chati</span>
                </div>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                  {groupStudents.length} talaba
                </span>
              </div>

              <div className="flex-1 p-3.5 space-y-2.5 overflow-y-auto bg-slate-50/50 dark:bg-slate-950/50">
                {groupMessages.length === 0 ? (
                  <div className="py-10 text-center text-xs text-slate-400 dark:text-slate-500">
                    Zoom dars davomida savol yoki izohlaringizni shu yerga yozishingiz mumkin.
                  </div>
                ) : (
                  groupMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className="p-2.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2 mb-0.5">
                        <span className="font-bold text-slate-900 dark:text-slate-100 truncate">
                          {msg.senderName}
                        </span>
                        <span className="text-[10px] text-slate-400 dark:text-slate-500 shrink-0">
                          {msg.timestamp}
                        </span>
                      </div>
                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{msg.text}</p>
                    </div>
                  ))
                )}
              </div>

              <form
                onSubmit={handleSendChat}
                className="p-3 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2 bg-white dark:bg-slate-900"
              >
                <input
                  type="text"
                  placeholder="Xabar yozing..."
                  value={chatText}
                  onChange={(e) => setChatText(e.target.value)}
                  className="flex-1 px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-lg text-xs focus:outline-none focus:border-blue-500"
                />
                <button
                  type="submit"
                  className="p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors shrink-0"
                  aria-label="Yuborish"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
