import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Crown,
  Eye,
  KeyRound,
  Link2,
  Loader2,
  Lock,
  MessageCircleHeart,
  MessageSquareShare,
  Phone,
  Plus,
  RefreshCw,
  Send,
  Share2,
  ShieldCheck,
  Sparkles,
  Trash2,
  UserPlus,
  Users,
  Wifi,
} from 'lucide-react';
import type {
  FamilyMember,
  FamilyMessage,
  FamilyRole,
  FamilySharedSnapshot,
  FamilyShareSettings,
  PregnancyAppState,
  PremiumPackageState,
} from '../types/pregnancy';
import {
  buildShareUrl,
  buildFamilySnapshot,
  formatFamilySummaryText,
} from '../utils/familyShare';
import {
  buildRoomInviteUrl,
  extractRoomMembers,
  extractRoomMessages,
  fetchFamilyRoom,
  generateRoomCode,
  getOrCreateDeviceId,
  normalizeRoomCode,
  publishMomRoom,
  sendFamilyMessage,
  verifyPreActivationCode,
} from '../utils/firebaseSync';
import { useAppLanguage } from '../utils/i18n';

interface FamilyTabProps {
  state: PregnancyAppState;
  isPremium: boolean;
  onActivatePremium: (pkg: PremiumPackageState) => void;
  onAddMember: (member: FamilyMember) => void;
  onDeleteMember: (id: string) => void;
  onUpdateShareSettings: (settings: FamilyShareSettings) => void;
  onSetFamilyRoomCode: (roomCode: string | undefined) => void;
  onSyncMembersFromRoom: (members: FamilyMember[]) => void;
  onPreviewSharedView: (snapshot: FamilySharedSnapshot) => void;
}

const ROLE_OPTIONS: FamilyRole[] = ['Bố của bé', 'Ông / Bà', 'Người thân chăm sóc'];

const MOM_QUICK_CHIPS = [
  '🌸 Hôm nay hai mẹ con thấy khỏe lắm!',
  '👣 Bé vừa đạp nhiều lắm bố ơi!',
  '🏥 Nhớ đồng hành cùng mẹ lịch khám tới nhé.',
];

export const FamilyTab: React.FC<FamilyTabProps> = ({
  state,
  isPremium,
  onActivatePremium,
  onAddMember,
  onDeleteMember,
  onUpdateShareSettings,
  onSetFamilyRoomCode,
  onSyncMembersFromRoom,
  onPreviewSharedView,
}) => {
  const { tr } = useAppLanguage();
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'lifetime'>('lifetime');
  const [preCodeInput, setPreCodeInput] = useState('');
  const [activatingPre, setActivatingPre] = useState(false);
  const [preError, setPreError] = useState('');

  const [showAddForm, setShowAddForm] = useState(false);
  const [memberName, setMemberName] = useState('');
  const [memberRole, setMemberRole] = useState<FamilyRole>('Bố của bé');
  const [memberContact, setMemberContact] = useState('');

  const [copiedType, setCopiedType] = useState<'link' | 'text' | 'code' | null>(null);
  const [shareFeedback, setShareFeedback] = useState('');

  const [roomLoading, setRoomLoading] = useState(false);
  const [roomSyncing, setRoomSyncing] = useState(false);
  const [roomError, setRoomError] = useState('');
  const [showConnectExisting, setShowConnectExisting] = useState(false);
  const [existingCodeInput, setExistingCodeInput] = useState('');
  const [messages, setMessages] = useState<FamilyMessage[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [sendingChat, setSendingChat] = useState(false);
  const myDeviceId = useMemo(() => getOrCreateDeviceId(), []);
  const syncMembersRef = useRef(onSyncMembersFromRoom);
  syncMembersRef.current = onSyncMembersFromRoom;

  const settings = state.familyShareSettings;
  const activeRoomCode = state.familyRoomCode;

  const snapshot = useMemo(() => buildFamilySnapshot(state), [state]);
  const shareUrl = useMemo(() => {
    if (activeRoomCode) return buildRoomInviteUrl(activeRoomCode);
    return snapshot ? buildShareUrl(snapshot) : '';
  }, [activeRoomCode, snapshot]);
  const summaryText = useMemo(
    () => (snapshot ? formatFamilySummaryText(snapshot, shareUrl) : ''),
    [snapshot, shareUrl]
  );

  const refreshRoom = useCallback(
    async (silent = false) => {
      if (!activeRoomCode) return;
      if (!silent) setRoomSyncing(true);
      try {
        const room = await fetchFamilyRoom(activeRoomCode);
        if (room) {
          setMessages(extractRoomMessages(room));
          const cloudMembers = extractRoomMembers(room);
          if (cloudMembers.length > 0) {
            syncMembersRef.current(cloudMembers);
          }
          setRoomError('');
        }
      } catch {
        if (!silent) {
          setRoomError('Chưa đồng bộ được với máy chủ. Kiểm tra kết nối mạng nhé.');
        }
      } finally {
        if (!silent) setRoomSyncing(false);
      }
    },
    [activeRoomCode]
  );

  useEffect(() => {
    if (!activeRoomCode) {
      setMessages([]);
      return;
    }
    refreshRoom(false);
    const interval = window.setInterval(() => {
      refreshRoom(true);
    }, 4000);
    const onResume = () => {
      if (document.visibilityState === 'visible') {
        refreshRoom(true);
      }
    };
    window.addEventListener('online', onResume);
    document.addEventListener('visibilitychange', onResume);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener('online', onResume);
      document.removeEventListener('visibilitychange', onResume);
    };
  }, [activeRoomCode, refreshRoom]);

  const handleCreateRoom = async () => {
    if (!snapshot) return;
    setRoomLoading(true);
    setRoomError('');
    try {
      const code = generateRoomCode();
      const room = await publishMomRoom(code, snapshot, state.familyMembers);
      onSetFamilyRoomCode(room.roomCode);
      setMessages(extractRoomMessages(room));
      setShareFeedback(
        `Đã mở Phòng Gia Đình mã ${room.roomCode}! Hãy gửi link mời hoặc mã phòng cho Bố / Ông Bà.`
      );
    } catch {
      setRoomError('Không thể tạo Phòng Gia Đình lúc này. Vui lòng kiểm tra kết nối mạng.');
    } finally {
      setRoomLoading(false);
    }
  };

  const handleConnectExistingRoom = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!snapshot) return;
    const code = normalizeRoomCode(existingCodeInput);
    if (!code) {
      setRoomError('Vui lòng nhập mã phòng hợp lệ (VD: BTT-4829).');
      return;
    }
    setRoomLoading(true);
    setRoomError('');
    try {
      const existing = await fetchFamilyRoom(code);
      if (!existing) {
        setRoomError('Không tìm thấy phòng với mã này.');
        return;
      }
      const updated = await publishMomRoom(code, snapshot, state.familyMembers);
      onSetFamilyRoomCode(updated.roomCode);
      const cloudMembers = extractRoomMembers(updated);
      if (cloudMembers.length > 0) {
        onSyncMembersFromRoom(cloudMembers);
      }
      setMessages(extractRoomMessages(updated));
      setShowConnectExisting(false);
      setExistingCodeInput('');
      setShareFeedback(`Đã kết nối lại với Phòng Gia Đình ${updated.roomCode}!`);
    } catch {
      setRoomError('Lỗi kết nối tới Firebase. Vui lòng thử lại.');
    } finally {
      setRoomLoading(false);
    }
  };

  const handleSendChat = async (textToSend?: string) => {
    const content = (textToSend ?? chatInput).trim();
    if (!activeRoomCode || !content || sendingChat) return;
    setSendingChat(true);
    setRoomError('');
    try {
      const msg = await sendFamilyMessage(
        activeRoomCode,
        state.profile?.momName || 'Mẹ bầu',
        'Mẹ bầu',
        content
      );
      setMessages((prev) => [...prev, msg]);
      if (!textToSend) setChatInput('');
    } catch {
      setRoomError('Chưa gửi được tin nhắn. Vui lòng kiểm tra mạng.');
    } finally {
      setSendingChat(false);
    }
  };

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!memberName.trim()) return;
    onAddMember({
      id: `fam-${Date.now()}`,
      name: memberName.trim(),
      role: memberRole,
      phoneOrContact: memberContact.trim() || undefined,
      addedAt: new Date().toISOString(),
    });
    setMemberName('');
    setMemberContact('');
    setShowAddForm(false);
  };

  const copyToClipboard = async (content: string, kind: 'link' | 'text' | 'code') => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedType(kind);
      setShareFeedback(
        kind === 'code'
          ? `Đã sao chép mã phòng ${content}! Bố / Ông Bà chỉ cần nhập mã này khi mở app.`
          : kind === 'link'
            ? 'Đã sao chép link mời! Bạn có thể dán gửi qua Zalo / Messenger cho người thân.'
            : 'Đã sao chép bản tin cập nhật thai kỳ!'
      );
      window.setTimeout(() => setCopiedType(null), 2500);
    } catch {
      setShareFeedback('Trình duyệt không hỗ trợ tự động sao chép — bạn có thể chọn và sao chép thủ công bên dưới.');
    }
  };

  const handleNativeShare = async () => {
    if (!snapshot) return;
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: `Cập nhật thai kỳ - Mẹ ${snapshot.momName} & ${snapshot.babyNickname}`,
          text: summaryText,
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback to copy if cancelled or unsupported
      }
    }
    await copyToClipboard(summaryText, 'text');
  };

  const togglePermission = (key: keyof Omit<FamilyShareSettings, 'familyNote'>) => {
    onUpdateShareSettings({
      ...settings,
      [key]: !settings[key],
    });
  };

  const handleActivatePreCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!preCodeInput.trim()) {
      setPreError(
        tr(
          'Vui lòng nhập Mã kích hoạt Gói Pre sau khi đăng ký mua gói.',
          'Please enter your Premium activation code after purchase.'
        )
      );
      return;
    }
    setActivatingPre(true);
    setPreError('');
    try {
      const verified = await verifyPreActivationCode(preCodeInput);
      onActivatePremium({
        isPremium: true,
        planType: verified.planType,
        activationCode: verified.code,
        activatedAt: new Date().toISOString(),
      });
      setPreCodeInput('');
    } catch (err) {
      setPreError(
        err instanceof Error
          ? err.message
          : tr(
              'Không kiểm tra được mã kích hoạt. Vui lòng kiểm tra kết nối mạng.',
              'Unable to verify activation code. Please check your connection.'
            )
      );
    } finally {
      setActivatingPre(false);
    }
  };

  if (!isPremium) {
    return (
      <div className="space-y-4 pb-4">
        <section className="rounded-3xl bg-gradient-to-br from-[#FDE8ED] via-[#FFF4EE] to-[#FFF8E6] p-5 border border-[#F3D5BD] shadow-xs space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F59E0B] text-white text-[11px] font-extrabold">
            <Crown className="w-3.5 h-3.5" />
            {tr('TÍNH NĂNG GÓI PRE', 'PREMIUM FEATURE')}
          </div>
          <h2 className="text-lg font-bold text-[#3D3136]">
            {tr(
              'Gia đình cùng đồng hành (Gói Pre)',
              'Family Companion Room (Premium)'
            )}
          </h2>
          <p className="text-xs text-[#5D4B52] leading-relaxed">
            {tr(
              'Mục Gia đình là tính năng cao cấp dành cho thành viên đã mua Gói Pre — giúp Mẹ, Bố và Ông Bà theo dõi thai kỳ trực tuyến qua 4G/Wi-Fi từ xa.',
              'The Family module is available with a Premium plan — connecting Mom, Dad, and grandparents in real time over 4G or Wi-Fi.'
            )}
          </p>

          <ul className="space-y-2 pt-1 text-xs text-[#4F4046]">
            {[
              tr(
                'Tạo Phòng Gia Đình trực tuyến dùng qua 4G/Wi-Fi mọi lúc mọi nơi',
                'Create a live Family Room synced over 4G/Wi-Fi anywhere'
              ),
              tr(
                'Tự động đồng bộ Thành viên gia đình giữa điện thoại Mẹ, Bố và Ông Bà',
                'Auto-sync family member list across Mom, Dad, and grandparents'
              ),
              tr(
                'Trò chuyện & gửi lời động viên 2 chiều trực tiếp trong app',
                'Two-way family messaging and quick encouragement notes'
              ),
              tr(
                'Tự động cập nhật tuần thai, sức khỏe, lịch khám & giỏ đồ đi sinh theo quyền riêng tư',
                'Live updates for pregnancy progress, health logs, checkups & hospital bag'
              ),
            ].map((feat) => (
              <li key={feat} className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#3F7A61] shrink-0 mt-0.5" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Plans */}
        <section className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-3">
          <h3 className="text-sm font-bold text-[#3D3136] flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#F59E0B]" />
            {tr('Chọn Gói Pre phù hợp', 'Choose your Premium Plan')}
          </h3>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setSelectedPlan('monthly')}
              className={`p-3 rounded-2xl border text-left transition cursor-pointer ${
                selectedPlan === 'monthly'
                  ? 'bg-[#FDF0F3] border-[#E87A90] ring-1 ring-[#E87A90]'
                  : 'bg-[#FFFBF8] border-[#EFE0DC]'
              }`}
            >
              <p className="text-[11px] font-bold text-[#6E5C63]">
                {tr('Gói Tháng', 'Monthly')}
              </p>
              <p className="text-base font-extrabold text-[#3D3136] mt-0.5">
                {tr('49.000đ', '$1.99')}
                <span className="text-[10px] font-semibold text-[#8A777D]">
                  {tr('/tháng', '/mo')}
                </span>
              </p>
              <p className="text-[10px] text-[#7A686E] mt-1">
                {tr('Linh hoạt từng tháng', 'Flexible monthly access')}
              </p>
            </button>

            <button
              type="button"
              onClick={() => setSelectedPlan('lifetime')}
              className={`p-3 rounded-2xl border text-left transition cursor-pointer relative ${
                selectedPlan === 'lifetime'
                  ? 'bg-[#FFF8EB] border-[#F59E0B] ring-1 ring-[#F59E0B]'
                  : 'bg-[#FFFBF8] border-[#EFE0DC]'
              }`}
            >
              <span className="absolute -top-2 right-2 px-2 py-0.5 rounded-full bg-[#F59E0B] text-white text-[9px] font-extrabold">
                {tr('Tiết kiệm 55%', 'Best value')}
              </span>
              <p className="text-[11px] font-bold text-[#9E521C]">
                {tr('Trọn Thai Kỳ', 'Full Pregnancy')}
              </p>
              <p className="text-base font-extrabold text-[#3D3136] mt-0.5">
                {tr('199.000đ', '$7.99')}
                <span className="text-[10px] font-semibold text-[#8A777D]">
                  {tr('/trọn gói', '/lifetime')}
                </span>
              </p>
              <p className="text-[10px] text-[#7A686E] mt-1">
                {tr('Dùng suốt thai kỳ & hậu sản', 'Full pregnancy & postpartum')}
              </p>
            </button>
          </div>

          <div className="bg-[#FAF6F4] rounded-2xl p-3 border border-[#EFE0DC] text-xs text-[#5D4B52] space-y-1">
            <p className="font-bold text-[#3D3136] flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#7BAE9B]" />
              {tr('Cách mua & mở khóa Gói Pre:', 'How to purchase & unlock Premium:')}
            </p>
            <p className="text-[11px] leading-relaxed">
              {tr(
                'Sau khi thanh toán gói đã chọn, hệ thống/quản trị viên sẽ cấp cho bạn 01 Mã kích hoạt Gói Pre. Nhập mã bên dưới để mở khóa vĩnh viễn trên thiết bị này (người thân tham gia phòng qua link mời không cần mua lại).',
                'After completing payment for your selected plan, enter the issued Premium Activation Code below to unlock the Family module immediately (invited relatives join for free).'
              )}
            </p>
          </div>

          <form onSubmit={handleActivatePreCode} className="space-y-2.5">
            <label className="block text-xs font-bold text-[#3D3136]">
              {tr('Nhập Mã kích hoạt Gói Pre', 'Enter Premium Activation Code')}
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={preCodeInput}
                onChange={(e) => setPreCodeInput(e.target.value.toUpperCase())}
                placeholder={tr('VD: BETITEO-PRE-01', 'e.g. BETITEO-PRE-01')}
                className="flex-1 px-3 py-2.5 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs font-mono font-bold uppercase focus:outline-none focus:border-[#F59E0B]"
              />
              <button
                type="submit"
                disabled={activatingPre}
                className="px-4 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] disabled:opacity-60 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
              >
                {activatingPre ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <KeyRound className="w-3.5 h-3.5" />
                )}
                {tr('Kích hoạt', 'Unlock')}
              </button>
            </div>
            {preError && (
              <p className="text-xs text-[#C94A4A] bg-[#FDECEC] px-3 py-2 rounded-xl">{preError}</p>
            )}
          </form>
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-4 pb-4">
      {/* Hero Banner */}
      <section className="rounded-3xl bg-gradient-to-br from-[#FDE8ED] via-[#FFF4EE] to-[#EAF5F0] p-4 border border-[#F5D8E0]">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FFF3CD] text-[#9E521C] text-[10px] font-extrabold mb-1.5">
              <Crown className="w-3 h-3" />
              {tr('Gói Pre đã kích hoạt', 'Premium Unlocked')}
            </div>
            <h2 className="text-base font-bold text-[#3D3136] flex items-center gap-1.5">
              <Users className="w-4 h-4 text-[#D65D76]" />
              {tr('Gia đình cùng theo dõi', 'Family Sharing & Live Room')}
            </h2>
            <p className="text-xs text-[#6E5C63] mt-1 leading-relaxed">
              {tr(
                'Đồng bộ thành viên gia đình, tuần thai và nhắn tin trao đổi 2 chiều giữa điện thoại của Mẹ, Bố và Ông Bà.',
                'Sync family members, pregnancy progress, and two-way chat across Mom, Dad, and grandparents.'
              )}
            </p>
          </div>
        </div>
      </section>

      {/* Live Firebase Family Sync Room */}
      <section className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-[#3D3136] flex items-center gap-1.5">
            <Wifi className="w-4 h-4 text-[#7BAE9B]" />
            Phòng Gia Đình Trực Tuyến
          </h3>
          {activeRoomCode && (
            <button
              type="button"
              onClick={() => refreshRoom(false)}
              disabled={roomSyncing}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#EFF7F3] text-[#3F7A61] text-[11px] font-bold cursor-pointer disabled:opacity-60"
            >
              <RefreshCw className={`w-3 h-3 ${roomSyncing ? 'animate-spin' : ''}`} />
              Đồng bộ
            </button>
          )}
        </div>

        {activeRoomCode ? (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2 bg-[#EFF7F3] border border-[#CBE5D8] rounded-2xl px-3.5 py-2.5">
              <div>
                <p className="text-[10px] font-bold uppercase text-[#3F7A61]">
                  Mã phòng của nhà mình
                </p>
                <p className="text-lg font-extrabold font-mono tracking-wider text-[#265643]">
                  {activeRoomCode}
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => copyToClipboard(activeRoomCode, 'code')}
                  className="px-2.5 py-1.5 rounded-xl bg-white border border-[#CBE5D8] text-[#2F6A52] text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  {copiedType === 'code' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedType === 'code' ? 'Đã chép' : 'Chép mã'}
                </button>
                <button
                  type="button"
                  onClick={() => onSetFamilyRoomCode(undefined)}
                  className="px-2 py-1.5 rounded-xl text-[11px] font-semibold text-[#8A777D] hover:text-[#D65D76] cursor-pointer"
                >
                  Ngắt
                </button>
              </div>
            </div>
            <p className="text-[11px] text-[#6E5C63] leading-relaxed">
              Bố / Ông Bà chỉ cần mở link mời hoặc bấm chọn mục <span className="font-semibold">Người thân</span> khi mở app ngoài màn hình chính, nhập mã <span className="font-mono font-bold text-[#3D3136]">{activeRoomCode}</span> là tự động hiện thành viên và nhắn tin trao đổi 2 chiều ngay!
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            <p className="text-xs text-[#6E5C63] leading-relaxed">
              Tạo phòng chung để tự động đồng bộ danh sách <span className="font-semibold">Thành viên gia đình</span>, cập nhật chỉ số của Mẹ và nhắn tin qua lại trực tiếp giữa nhiều điện thoại.
            </p>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={handleCreateRoom}
                disabled={roomLoading || !snapshot}
                className="w-full py-2.5 px-3 rounded-2xl bg-[#7BAE9B] hover:bg-[#699C89] disabled:opacity-60 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {roomLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Đang tạo Phòng Gia Đình...
                  </>
                ) : (
                  <>
                    <Wifi className="w-4 h-4" />
                    Tạo Phòng Gia Đình (Đồng bộ 2 chiều)
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setShowConnectExisting((v) => !v)}
                className="w-full py-2 rounded-2xl bg-[#FAF6F4] hover:bg-[#F3EBE7] text-[#5D4B52] text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <KeyRound className="w-3.5 h-3.5" />
                {showConnectExisting ? 'Đóng nhập mã cũ' : 'Đã có mã phòng từ Safari / máy khác? Nhập lại'}
              </button>
            </div>

            {showConnectExisting && (
              <form onSubmit={handleConnectExistingRoom} className="flex gap-2 pt-1">
                <input
                  type="text"
                  value={existingCodeInput}
                  onChange={(e) => setExistingCodeInput(e.target.value.toUpperCase())}
                  placeholder="Nhập mã (VD: BTT-4829)"
                  className="flex-1 px-3 py-2 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs font-mono uppercase"
                />
                <button
                  type="submit"
                  disabled={roomLoading}
                  className="px-3.5 py-2 rounded-xl bg-[#E87A90] text-white text-xs font-bold cursor-pointer disabled:opacity-60"
                >
                  Kết nối
                </button>
              </form>
            )}
          </div>
        )}

        {roomError && (
          <p className="text-xs text-[#C94A4A] bg-[#FDECEC] px-3 py-2 rounded-xl">{roomError}</p>
        )}
      </section>

      {/* Two-way Family Chat (when room active) */}
      {activeRoomCode && (
        <section className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#3D3136] flex items-center gap-1.5">
              <MessageCircleHeart className="w-4 h-4 text-[#E87A90]" />
              Trao đổi gia đình ({messages.length})
            </h3>
            <span className="text-[10px] font-semibold text-[#7BAE9B] bg-[#EFF7F3] px-2 py-0.5 rounded-full">
              2 chiều trực tuyến
            </span>
          </div>

          <div className="max-h-60 overflow-y-auto space-y-2 bg-[#FFFBF9] rounded-2xl p-3 border border-[#F5E7E3]">
            {messages.length === 0 ? (
              <p className="text-xs text-[#8A777D] text-center py-3">
                Chưa có tin nhắn nào. Mẹ hãy gửi lời nhắn đầu tiên cho Bố và Ông Bà nhé!
              </p>
            ) : (
              messages.map((msg) => {
                const isMine = msg.senderDeviceId === myDeviceId || msg.senderRole === 'Mẹ bầu';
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
                          ? 'bg-[#E87A90] text-white rounded-br-xs'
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
            {MOM_QUICK_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => handleSendChat(chip)}
                disabled={sendingChat}
                className="text-[11px] px-2.5 py-1 rounded-full bg-[#FDF0F3] hover:bg-[#FCE2E8] text-[#C84E68] font-semibold cursor-pointer disabled:opacity-60"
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
              placeholder="Nhắn tin cho Bố / Ông Bà..."
              className="flex-1 px-3 py-2 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs focus:outline-none focus:border-[#E87A90]"
            />
            <button
              type="submit"
              disabled={sendingChat || !chatInput.trim()}
              className="px-3.5 py-2 rounded-xl bg-[#E87A90] hover:bg-[#DC667E] disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              Gửi
            </button>
          </form>
        </section>
      )}

      {/* Family Members List */}
      <section className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-[#3D3136]">
            Thành viên gia đình ({state.familyMembers.length})
          </h3>
          <button
            type="button"
            onClick={() => setShowAddForm((v) => !v)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#E87A90] text-white text-xs font-bold cursor-pointer"
          >
            <UserPlus className="w-3.5 h-3.5" />
            {showAddForm ? 'Đóng' : 'Thêm người thân'}
          </button>
        </div>

        {showAddForm && (
          <form
            onSubmit={handleAddMember}
            className="bg-[#FFF9F6] rounded-2xl p-3 border border-[#F3D7DE] space-y-2.5"
          >
            <input
              type="text"
              required
              value={memberName}
              onChange={(e) => setMemberName(e.target.value)}
              placeholder="Tên người thân (VD: Anh Hoàng, Bà Nội...)"
              className="w-full px-3 py-2 rounded-xl border border-[#EFE0DC] bg-white text-xs"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={memberRole}
                onChange={(e) => setMemberRole(e.target.value as FamilyRole)}
                className="px-3 py-2 rounded-xl border border-[#EFE0DC] bg-white text-xs"
              >
                {ROLE_OPTIONS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={memberContact}
                onChange={(e) => setMemberContact(e.target.value)}
                placeholder="SĐT / Zalo (tuỳ chọn)"
                className="px-3 py-2 rounded-xl border border-[#EFE0DC] bg-white text-xs"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2 rounded-xl bg-[#E87A90] text-white text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Lưu thành viên
            </button>
          </form>
        )}

        {state.familyMembers.length === 0 ? (
          <p className="text-xs text-[#8A777D] bg-[#FAF6F4] rounded-2xl p-3 text-center">
            Chưa có thành viên nào. Thêm Bố hoặc Ông Bà để lưu danh sách người thân đồng hành nhé.
          </p>
        ) : (
          <div className="space-y-2">
            {state.familyMembers.map((member) => (
              <div
                key={member.id}
                className="flex items-center justify-between gap-2 p-3 rounded-2xl bg-[#FFFBF9] border border-[#F3E4E0]"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-bold text-[#3D3136] truncate">{member.name}</p>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FDF0F3] text-[#D65D76] shrink-0">
                      {member.role}
                    </span>
                  </div>
                  {member.phoneOrContact && (
                    <p className="text-[11px] text-[#7A686E] flex items-center gap-1 mt-0.5">
                      <Phone className="w-3 h-3" /> {member.phoneOrContact}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => copyToClipboard(shareUrl, 'link')}
                    title="Sao chép link gửi thành viên này"
                    className="px-2.5 py-1.5 rounded-xl bg-[#EFF7F3] hover:bg-[#E1EFE8] text-[#3F7A61] text-[11px] font-bold cursor-pointer"
                  >
                    Gửi link
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteMember(member.id)}
                    aria-label="Xóa thành viên"
                    className="p-1.5 rounded-xl text-[#B09BA3] hover:text-[#D9534F] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Mom's Note & Privacy Controls */}
      <section className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-3">
        <div>
          <label className="block text-xs font-bold text-[#3D3136] mb-1">
            Lời nhắn của mẹ gửi gia đình
          </label>
          <textarea
            rows={2}
            value={settings.familyNote}
            onChange={(e) =>
              onUpdateShareSettings({ ...settings, familyNote: e.target.value })
            }
            placeholder="VD: Cuối tuần này bố đưa mẹ đi siêu âm nhé..."
            className="w-full px-3 py-2 rounded-2xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs focus:outline-none focus:border-[#E87A90]"
          />
        </div>

        <div className="space-y-2 pt-1">
          <h4 className="text-xs font-bold text-[#3D3136] flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-[#7BAE9B]" />
            Dữ liệu cho phép người thân xem
          </h4>
          {(
            [
              { key: 'shareBabyGrowth', label: 'Tuần thai, ngày dự sinh & kích thước bé' },
              { key: 'shareScheduleAndBag', label: 'Lịch khám sắp tới & Giỏ đồ đi sinh' },
              { key: 'shareKickAndContractions', label: 'Lịch sử đếm bé đạp & cơn gò' },
              { key: 'shareHealthMetrics', label: 'Cân nặng & huyết áp gần nhất của mẹ' },
            ] as const
          ).map((perm) => {
            const enabled = settings[perm.key];
            return (
              <button
                key={perm.key}
                type="button"
                onClick={() => togglePermission(perm.key)}
                className="w-full flex items-center justify-between px-3 py-2 rounded-2xl bg-[#FAF6F4] text-left cursor-pointer"
              >
                <span className="text-xs text-[#4F4046] font-medium">{perm.label}</span>
                <span
                  className={`w-10 h-5 rounded-full p-0.5 transition flex items-center ${
                    enabled ? 'bg-[#7BAE9B] justify-end' : 'bg-[#D8C9C3] justify-start'
                  }`}
                >
                  <span className="w-4 h-4 rounded-full bg-white shadow-xs" />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Share Actions */}
      {snapshot && (
        <section className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-3">
          <h3 className="text-sm font-bold text-[#3D3136] flex items-center gap-1.5">
            <Share2 className="w-4 h-4 text-[#E87A90]" />
            Chia sẻ dữ liệu ngay
          </h3>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => copyToClipboard(shareUrl, 'link')}
              className="py-2.5 px-3 rounded-2xl bg-[#E87A90] hover:bg-[#DC667E] text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {copiedType === 'link' ? (
                <Check className="w-4 h-4" />
              ) : (
                <Link2 className="w-4 h-4" />
              )}
              {copiedType === 'link' ? 'Đã chép Link' : 'Chép Link xem'}
            </button>

            <button
              type="button"
              onClick={() => copyToClipboard(summaryText, 'text')}
              className="py-2.5 px-3 rounded-2xl bg-[#EFF7F3] hover:bg-[#E1EFE8] text-[#3F7A61] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {copiedType === 'text' ? (
                <Check className="w-4 h-4" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
              {copiedType === 'text' ? 'Đã chép Tin' : 'Chép tin Zalo'}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onPreviewSharedView(snapshot)}
              className="py-2.5 px-3 rounded-2xl bg-[#FDF0F3] hover:bg-[#FCE2E8] text-[#D65D76] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Eye className="w-4 h-4" /> Xem góc nhìn Gia đình
            </button>

            <button
              type="button"
              onClick={handleNativeShare}
              className="py-2.5 px-3 rounded-2xl bg-[#EEF5FA] hover:bg-[#E1EEF7] text-[#3A7499] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <MessageSquareShare className="w-4 h-4" /> Gửi nhanh
            </button>
          </div>

          {shareFeedback && (
            <p className="text-xs text-[#3F7A61] bg-[#EFF7F3] px-3 py-2 rounded-xl">
              {shareFeedback}
            </p>
          )}

          {/* Live message preview */}
          <div className="bg-[#FFF9F6] rounded-2xl p-3 border border-[#F5E7E3]">
            <p className="text-[10px] font-bold text-[#8A777D] uppercase mb-1">
              Xem trước tin nhắn gửi người thân
            </p>
            <pre className="text-[11px] text-[#5D4B52] whitespace-pre-wrap font-sans leading-relaxed break-words">
              {summaryText}
            </pre>
          </div>
        </section>
      )}
    </div>
  );
};
