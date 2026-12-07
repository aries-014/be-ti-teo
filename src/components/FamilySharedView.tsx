import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Baby,
  CalendarHeart,
  Eye,
  Footprints,
  HeartPulse,
  Loader2,
  Luggage,
  MessageCircleHeart,
  RefreshCw,
  Ruler,
  Scale,
  Send,
  Users,
} from 'lucide-react';
import { getGuideForWeek } from '../data/weeklyGuide';
import type {
  FamilyMember,
  FamilyMessage,
  FamilyRoomState,
  FamilySharedSnapshot,
  JoinedFamilySession,
} from '../types/pregnancy';
import {
  extractRoomMembers,
  extractRoomMessages,
  fetchFamilyRoom,
  getOrCreateDeviceId,
  sendFamilyMessage,
} from '../utils/firebaseSync';
import {
  computeGestationalInfo,
  formatDisplayDateVi,
  formatDuration,
  formatLocalDate,
} from '../utils/pregnancyCalc';

interface FamilySharedViewProps {
  snapshot?: FamilySharedSnapshot;
  roomCode?: string;
  joinedSession?: JoinedFamilySession;
  isPreview?: boolean;
  onExit: () => void;
}

const RELATIVE_QUICK_CHIPS = [
  '❤️ Thương hai mẹ con nhiều lắm!',
  '💊 Mẹ nhớ uống thuốc bổ & nước ấm nhé',
  '🛒 Để bố/gia đình phụ chuẩn bị đồ đi sinh nha',
];

export const FamilySharedView: React.FC<FamilySharedViewProps> = ({
  snapshot: staticSnapshot,
  roomCode,
  joinedSession,
  isPreview = false,
  onExit,
}) => {
  const [liveRoom, setLiveRoom] = useState<FamilyRoomState | null>(null);
  const [loadingRoom, setLoadingRoom] = useState<boolean>(Boolean(roomCode));
  const [syncError, setSyncError] = useState('');
  const [chatInput, setChatInput] = useState('');
  const [sendingChat, setSendingChat] = useState(false);
  const myDeviceId = useMemo(() => getOrCreateDeviceId(), []);

  const refreshLiveRoom = useCallback(
    async (silent = false) => {
      if (!roomCode) return;
      if (!silent) setLoadingRoom(true);
      try {
        const room = await fetchFamilyRoom(roomCode);
        if (!room) {
          setSyncError('Không tìm thấy phòng gia đình hoặc phòng đã đóng.');
        } else {
          setLiveRoom(room);
          setSyncError('');
        }
      } catch {
        setSyncError('Chưa kết nối được máy chủ. Vui lòng kiểm tra mạng.');
      } finally {
        if (!silent) setLoadingRoom(false);
      }
    },
    [roomCode]
  );

  useEffect(() => {
    if (!roomCode) return;
    refreshLiveRoom(false);
    const interval = window.setInterval(() => {
      refreshLiveRoom(true);
    }, 4000);
    const onResume = () => {
      if (document.visibilityState === 'visible') {
        refreshLiveRoom(true);
      }
    };
    window.addEventListener('online', onResume);
    document.addEventListener('visibilitychange', onResume);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener('online', onResume);
      document.removeEventListener('visibilitychange', onResume);
    };
  }, [roomCode, refreshLiveRoom]);

  const snapshot = liveRoom?.snapshot ?? staticSnapshot ?? null;
  const members: FamilyMember[] = useMemo(() => {
    if (liveRoom) return extractRoomMembers(liveRoom);
    return staticSnapshot?.familyMembers ?? [];
  }, [liveRoom, staticSnapshot]);

  const messages: FamilyMessage[] = useMemo(
    () => extractRoomMessages(liveRoom),
    [liveRoom]
  );

  const handleSendChat = async (quickText?: string) => {
    const content = (quickText ?? chatInput).trim();
    if (!roomCode || !joinedSession || !content || sendingChat) return;
    setSendingChat(true);
    try {
      const msg = await sendFamilyMessage(
        roomCode,
        joinedSession.memberName,
        joinedSession.memberRole,
        content
      );
      setLiveRoom((prev) =>
        prev
          ? {
              ...prev,
              messages: {
                ...(prev.messages ?? {}),
                [msg.id]: msg,
              },
            }
          : prev
      );
      if (!quickText) setChatInput('');
      setSyncError('');
    } catch {
      setSyncError('Chưa gửi được tin nhắn. Vui lòng thử lại.');
    } finally {
      setSendingChat(false);
    }
  };

  if (!snapshot) {
    return (
      <div className="min-h-screen bg-[#F7ECE6] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-3xl p-6 border border-[#F3E4E0] shadow-md text-center space-y-4">
          {loadingRoom ? (
            <>
              <Loader2 className="w-8 h-8 animate-spin text-[#E87A90] mx-auto" />
              <p className="text-sm font-bold text-[#3D3136]">
                Đang tải Phòng Gia Đình {roomCode}...
              </p>
            </>
          ) : (
            <>
              <p className="text-sm font-bold text-[#C94A4A]">
                {syncError || 'Chưa có dữ liệu phòng gia đình.'}
              </p>
              <div className="flex gap-2 justify-center">
                {roomCode && (
                  <button
                    type="button"
                    onClick={() => refreshLiveRoom(false)}
                    className="px-4 py-2 rounded-xl bg-[#7BAE9B] text-white text-xs font-bold cursor-pointer"
                  >
                    Thử lại
                  </button>
                )}
                <button
                  type="button"
                  onClick={onExit}
                  className="px-4 py-2 rounded-xl bg-[#FAF0EC] text-[#5D4B52] text-xs font-bold cursor-pointer"
                >
                  Quay lại
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  const info = computeGestationalInfo(snapshot.inputMode, snapshot.referenceDate);
  const guide = getGuideForWeek(info.week);
  const eddStr = formatDisplayDateVi(formatLocalDate(info.eddDate));
  const sharedTimeStr = new Date(snapshot.sharedAt).toLocaleString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="min-h-screen bg-[#F7ECE6] flex justify-center">
      <div className="w-full max-w-md min-h-screen bg-[#FFFBF7] flex flex-col shadow-xl shadow-[#E87A90]/10">
        {/* Top Banner */}
        <header className="sticky top-0 z-20 bg-[#FFFBF7]/95 backdrop-blur-md border-b border-[#F3E4E0] px-4 py-3 safe-pt flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-8 h-8 rounded-xl bg-[#FDF0F3] text-[#D65D76] flex items-center justify-center shrink-0">
              {roomCode ? <Users className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </span>
            <div className="min-w-0">
              <h1 className="text-sm font-bold text-[#3D3136] truncate">
                {isPreview
                  ? 'Xem trước góc nhìn Gia đình'
                  : roomCode
                    ? `Phòng Gia Đình · ${roomCode}`
                    : 'Gia đình cùng theo dõi'}
              </h1>
              <p className="text-[11px] text-[#8A777D] truncate">
                {joinedSession
                  ? `${joinedSession.memberName} (${joinedSession.memberRole}) · Đồng bộ trực tuyến`
                  : `Cập nhật lúc ${sharedTimeStr} · Chỉ xem`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {roomCode && (
              <button
                type="button"
                onClick={() => refreshLiveRoom(false)}
                aria-label="Làm mới"
                className="p-2 rounded-full bg-[#EFF7F3] text-[#3F7A61] cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loadingRoom ? 'animate-spin' : ''}`} />
              </button>
            )}
            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#FAF0EC] hover:bg-[#F2E2DC] text-[#5D4B52] text-xs font-bold shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              {isPreview ? 'Đóng xem trước' : roomCode ? 'Rời phòng' : 'Về trang chính'}
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 pb-8 safe-pb space-y-4">
          {syncError && (
            <p className="text-xs text-[#C94A4A] bg-[#FDECEC] px-3 py-2 rounded-xl">{syncError}</p>
          )}
          {/* Hero Pregnancy Card */}
          <section className="rounded-3xl bg-gradient-to-br from-[#FDE3E9] via-[#FFF0E8] to-[#EBF5F0] p-5 border border-[#F6D7DF]">
            <p className="text-xs font-semibold text-[#7A686E]">
              Hành trình của Mẹ {snapshot.momName} & {snapshot.babyNickname} 🌸
            </p>
            <div className="flex items-end justify-between mt-1">
              <div>
                <h2 className="text-2xl font-bold text-[#3D3136]">
                  Tuần {info.rawWeek}{' '}
                  <span className="text-sm font-semibold text-[#D65D76]">
                    · {info.dayOfWeek} ngày
                  </span>
                </h2>
                <p className="text-xs text-[#6E5C63] mt-0.5">
                  Tam cá nguyệt {info.trimester} · Dự sinh {eddStr}
                </p>
              </div>
              <div className="bg-white/85 px-3 py-1.5 rounded-2xl text-right">
                <p className="text-[10px] text-[#7A686E] font-semibold">Còn lại</p>
                <p className="text-base font-extrabold text-[#D65D76]">{info.daysRemaining} ngày</p>
              </div>
            </div>

            <div className="mt-3 h-2 bg-white/75 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#F4A6B8] via-[#E87A90] to-[#7BAE9B]"
                style={{ width: `${info.progressPercent}%` }}
              />
            </div>
          </section>

          {/* Synced Family Members Card */}
          <section className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-2.5">
            <h3 className="text-xs font-bold text-[#3D3136] flex items-center gap-1.5">
              <Users className="w-4 h-4 text-[#7BAE9B]" />
              Thành viên gia đình ({members.length + 1})
            </h3>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-[#FDF0F3] border border-[#F6D7DF] text-xs font-bold text-[#C84E68]">
                Mẹ {snapshot.momName}
                <span className="text-[10px] font-semibold opacity-80">· Chủ phòng</span>
              </span>
              {members.map((m) => (
                <span
                  key={m.id}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-[#EFF7F3] border border-[#D4EADF] text-xs font-semibold text-[#336B55]"
                >
                  {m.name}
                  <span className="text-[10px] opacity-80">· {m.role}</span>
                </span>
              ))}
            </div>
          </section>

          {/* Two-way Family Chat (Live Room mode) */}
          {roomCode && joinedSession && (
            <section className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-[#3D3136] flex items-center gap-1.5">
                  <MessageCircleHeart className="w-4 h-4 text-[#E87A90]" />
                  Trao đổi cùng Mẹ ({messages.length})
                </h3>
                <span className="text-[10px] font-semibold text-[#3F7A61] bg-[#EFF7F3] px-2 py-0.5 rounded-full">
                  2 chiều trực tuyến
                </span>
              </div>

              <div className="max-h-56 overflow-y-auto space-y-2 bg-[#FFFBF9] rounded-2xl p-3 border border-[#F5E7E3]">
                {messages.length === 0 ? (
                  <p className="text-xs text-[#8A777D] text-center py-2">
                    Chưa có tin nhắn nào. Hãy gửi lời động viên cho Mẹ {snapshot.momName} nhé!
                  </p>
                ) : (
                  messages.map((msg) => {
                    const isMine = msg.senderDeviceId === myDeviceId;
                    const timeStr = new Date(msg.createdAt).toLocaleTimeString('vi-VN', {
                      hour: '2-digit',
                      minute: '2-digit',
                    });
                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${isMine ? 'items-end' : 'items-start'}`}
                      >
                        <span className="text-[10px] text-[#8A777D] mb-0.5 px-1">
                          {msg.senderName} · {msg.senderRole} · {timeStr}
                        </span>
                        <div
                          className={`max-w-[85%] rounded-2xl px-3 py-2 text-xs leading-relaxed ${
                            isMine
                              ? 'bg-[#7BAE9B] text-white rounded-br-xs'
                              : 'bg-white border border-[#EFE0DC] text-[#3D3136] rounded-bl-xs'
                          }`}
                        >
                          {msg.text}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {RELATIVE_QUICK_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => handleSendChat(chip)}
                    disabled={sendingChat}
                    className="text-[11px] px-2.5 py-1 rounded-full bg-[#EFF7F3] hover:bg-[#E1EFE8] text-[#336B55] font-semibold cursor-pointer disabled:opacity-60"
                  >
                    {chip}
                  </button>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendChat();
                }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Nhắn tin gửi Mẹ & cả nhà..."
                  className="flex-1 px-3 py-2 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs focus:outline-none focus:border-[#7BAE9B]"
                />
                <button
                  type="submit"
                  disabled={sendingChat || !chatInput.trim()}
                  className="px-3.5 py-2 rounded-xl bg-[#7BAE9B] hover:bg-[#679A87] disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  Gửi
                </button>
              </form>
            </section>
          )}

          {/* Mom's Note to Family */}
          {snapshot.familyNote && (
            <section className="bg-[#FFF7F2] rounded-3xl p-4 border border-[#F5DFD3] flex items-start gap-2.5">
              <MessageCircleHeart className="w-5 h-5 text-[#E87A90] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-[#B85C38]">
                  Lời nhắn từ Mẹ {snapshot.momName}
                </p>
                <p className="text-xs text-[#4F4046] mt-1 leading-relaxed">
                  "{snapshot.familyNote}"
                </p>
              </div>
            </section>
          )}

          {/* Baby Growth */}
          {snapshot.permissions.babyGrowth && (
            <section className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-2.5">
              <h3 className="text-xs font-bold text-[#3D3136] flex items-center gap-1.5">
                <Baby className="w-4 h-4 text-[#E87A90]" />
                {snapshot.babyNickname} tuần {info.week}
              </h3>
              <div className="flex items-center gap-3.5 bg-[#FFF9F6] rounded-2xl p-3 border border-[#F8EAE5]">
                <span className="w-14 h-14 rounded-2xl bg-[#FFEBF0] flex items-center justify-center text-3xl shrink-0">
                  {guide.emoji}
                </span>
                <div>
                  <p className="text-sm font-bold text-[#3D3136]">Cỡ {guide.fruitName}</p>
                  <div className="flex gap-2 mt-1 text-[11px] text-[#5D4B52]">
                    <span className="inline-flex items-center gap-1 bg-white px-2 py-0.5 rounded-lg border border-[#F3E4E0]">
                      <Ruler className="w-3 h-3 text-[#E87A90]" /> ~{guide.lengthCm} cm
                    </span>
                    <span className="inline-flex items-center gap-1 bg-white px-2 py-0.5 rounded-lg border border-[#F3E4E0]">
                      <Scale className="w-3 h-3 text-[#7BAE9B]" />{' '}
                      {guide.weightGrams >= 1000
                        ? `${(guide.weightGrams / 1000).toFixed(2)} kg`
                        : `${guide.weightGrams} g`}
                    </span>
                  </div>
                </div>
              </div>
              <p className="text-xs text-[#5D4B52] leading-relaxed">{guide.babyHighlight}</p>
            </section>
          )}

          {/* Health Snapshot */}
          {snapshot.permissions.healthMetrics && (
            <section className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-2">
              <h3 className="text-xs font-bold text-[#3D3136] flex items-center gap-1.5">
                <HeartPulse className="w-4 h-4 text-[#E87A90]" />
                Tình hình sức khỏe mẹ gần nhất
              </h3>
              {snapshot.latestHealth ? (
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="px-2.5 py-1 rounded-xl bg-[#FAF2EE] text-[#5D4B52] font-semibold">
                    Ngày {formatDisplayDateVi(snapshot.latestHealth.date)}
                  </span>
                  {snapshot.latestHealth.weightKg !== undefined && (
                    <span className="px-2.5 py-1 rounded-xl bg-[#FDF0F3] text-[#C84E68] font-bold">
                      {snapshot.latestHealth.weightKg} kg
                    </span>
                  )}
                  {snapshot.latestHealth.systolicBp !== undefined &&
                    snapshot.latestHealth.diastolicBp !== undefined && (
                      <span className="px-2.5 py-1 rounded-xl bg-[#EFF7F3] text-[#3F735F] font-bold">
                        HA: {snapshot.latestHealth.systolicBp}/{snapshot.latestHealth.diastolicBp} mmHg
                      </span>
                    )}
                </div>
              ) : (
                <p className="text-xs text-[#8A777D]">Mẹ chưa ghi nhận chỉ số sức khỏe mới.</p>
              )}
            </section>
          )}

          {/* Kicks & Contractions */}
          {snapshot.permissions.kickAndContractions && (
            <section className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-2">
              <h3 className="text-xs font-bold text-[#3D3136] flex items-center gap-1.5">
                <Footprints className="w-4 h-4 text-[#7BAE9B]" />
                Cử động thai gần đây
              </h3>
              {snapshot.recentKicks && snapshot.recentKicks.length > 0 ? (
                <div className="space-y-1.5">
                  {snapshot.recentKicks.map((k, idx) => (
                    <div
                      key={`${k.startedAt}-${idx}`}
                      className="flex items-center justify-between text-xs bg-[#FAF6F4] rounded-xl px-3 py-2"
                    >
                      <span className="text-[#5D4B52]">
                        {new Date(k.startedAt).toLocaleDateString('vi-VN', {
                          day: '2-digit',
                          month: '2-digit',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                      <span className="font-bold text-[#4C826D]">
                        {k.kickCount} lần / {formatDuration(k.durationSeconds)}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-[#8A777D]">Chưa có phiên đếm bé đạp nào được lưu.</p>
              )}
            </section>
          )}

          {/* Upcoming Milestones & Hospital Bag */}
          {snapshot.permissions.scheduleAndBag && (
            <>
              <section className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-2">
                <h3 className="text-xs font-bold text-[#3D3136] flex items-center gap-1.5">
                  <CalendarHeart className="w-4 h-4 text-[#E87A90]" />
                  Lịch khám sắp tới (gia đình nhớ đồng hành)
                </h3>
                {snapshot.upcomingMilestones && snapshot.upcomingMilestones.length > 0 ? (
                  <div className="space-y-1.5">
                    {snapshot.upcomingMilestones.map((m) => (
                      <div
                        key={m.title}
                        className="bg-[#FFF9F6] rounded-2xl p-2.5 border border-[#F5E7E3] text-xs"
                      >
                        <p className="font-bold text-[#3D3136]">{m.title}</p>
                        <p className="text-[11px] text-[#7A686E] mt-0.5">
                          Tuần {m.weekFrom}
                          {m.weekTo !== m.weekFrom ? `–${m.weekTo}` : ''}
                          {m.scheduledDate ? ` · Hẹn ngày ${formatDisplayDateVi(m.scheduledDate)}` : ''}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-[#8A777D]">Đã hoàn tất các mốc khám hiện tại.</p>
                )}
              </section>

              {snapshot.bagSummary && (
                <section className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold text-[#3D3136] flex items-center gap-1.5">
                      <Luggage className="w-4 h-4 text-[#7BAE9B]" />
                      Giỏ đồ đi sinh
                    </h3>
                    <span className="text-xs font-bold text-[#D65D76]">
                      {snapshot.bagSummary.checked}/{snapshot.bagSummary.total} món
                    </span>
                  </div>
                  {snapshot.bagSummary.pendingItems.length > 0 && (
                    <div className="text-xs text-[#6E5C63] space-y-1">
                      <p className="font-semibold text-[11px] text-[#8A777D]">
                        Đồ còn thiếu gia đình có thể phụ chuẩn bị:
                      </p>
                      {snapshot.bagSummary.pendingItems.map((item) => (
                        <p key={item} className="flex items-start gap-1.5">
                          <span className="text-[#E87A90]">•</span>
                          <span>{item}</span>
                        </p>
                      ))}
                    </div>
                  )}
                </section>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
};
