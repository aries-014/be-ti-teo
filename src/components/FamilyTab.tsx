import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Camera,
  Check,
  Copy,
  Crown,
  Download,
  Eye,
  Images,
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
  X,
} from 'lucide-react';
import type {
  FamilyMember,
  FamilyMessage,
  FamilyPhoto,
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
  extractRoomPhotos,
  fetchFamilyRoom,
  generateRoomCode,
  getOrCreateDeviceId,
  normalizeRoomCode,
  publishMomRoom,
  sendFamilyMessage,
  uploadRoomPhoto,
  verifyPreActivationCode,
} from '../utils/firebaseSync';
import { useAppLanguage } from '../utils/i18n';
import { compressImageToDataUrl, triggerPhotoDownload } from '../utils/photoCompression';
import { computeGestationalInfo, formatLocalDate } from '../utils/pregnancyCalc';

interface FamilyTabProps {
  state: PregnancyAppState;
  isPremium: boolean;
  onActivatePremium: (pkg: PremiumPackageState) => void;
  onAddMember: (member: FamilyMember) => void;
  onDeleteMember: (id: string) => void;
  onAddFamilyPhoto: (photo: FamilyPhoto) => void;
  onDeleteFamilyPhoto: (id: string) => void;
  onSyncPhotosFromRoom: (photos: FamilyPhoto[]) => void;
  onUpdateShareSettings: (settings: FamilyShareSettings) => void;
  onSetFamilyRoomCode: (roomCode: string | undefined) => void;
  onSyncMembersFromRoom: (members: FamilyMember[]) => void;
  onPreviewSharedView: (snapshot: FamilySharedSnapshot) => void;
}

const ROLE_OPTIONS: FamilyRole[] = ['Bố của bé', 'Ông / Bà', 'Người thân chăm sóc'];

export const FamilyTab: React.FC<FamilyTabProps> = ({
  state,
  isPremium,
  onActivatePremium,
  onAddMember,
  onDeleteMember,
  onAddFamilyPhoto,
  onDeleteFamilyPhoto,
  onSyncPhotosFromRoom,
  onUpdateShareSettings,
  onSetFamilyRoomCode,
  onSyncMembersFromRoom,
  onPreviewSharedView,
}) => {
  const { lang, tr } = useAppLanguage();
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

  // Family Photo Gallery state
  const [showPhotoUpload, setShowPhotoUpload] = useState(false);
  const [photoFilter, setPhotoFilter] = useState<'all' | 'mom_baby' | 'ultrasound' | 'family_moment'>('all');
  const [photoTitle, setPhotoTitle] = useState('');
  const [photoCategory, setPhotoCategory] = useState<'mom_baby' | 'ultrasound' | 'family_moment'>('mom_baby');
  const [photoDate, setPhotoDate] = useState(() => formatLocalDate(new Date()));
  const [photoUploading, setPhotoUploading] = useState(false);
  const [photoFeedback, setPhotoFeedback] = useState('');
  const [stagedPhotos, setStagedPhotos] = useState<{ id: string; dataUrl: string; caption: string }[]>([]);
  const [lightboxPhoto, setLightboxPhoto] = useState<{
    id: string;
    title: string;
    takenDate: string;
    week?: number;
    uploaderName: string;
    uploaderRole: string;
    dataUrl: string;
    canDelete: boolean;
    category: 'mom_baby' | 'ultrasound' | 'family_moment';
  } | null>(null);
  const photoInputRef = useRef<HTMLInputElement | null>(null);
  const cameraInputRef = useRef<HTMLInputElement | null>(null);

  const myDeviceId = useMemo(() => getOrCreateDeviceId(), []);
  const syncMembersRef = useRef(onSyncMembersFromRoom);
  syncMembersRef.current = onSyncMembersFromRoom;
  const syncPhotosRef = useRef(onSyncPhotosFromRoom);
  syncPhotosRef.current = onSyncPhotosFromRoom;

  const settings = state.familyShareSettings;
  const activeRoomCode = state.familyRoomCode;
  const currentWeek = useMemo(() => {
    if (!state.profile) return undefined;
    return computeGestationalInfo(state.profile.inputMode, state.profile.referenceDate).week;
  }, [state.profile]);

  const roleLabel = (role: string) => {
    if (lang !== 'en') return role;
    if (role === 'Bố của bé') return "Baby's Dad";
    if (role === 'Ông / Bà') return 'Grandparent';
    if (role === 'Người thân chăm sóc') return 'Caregiver';
    if (role === 'Mẹ bầu') return 'Mom';
    return role;
  };

  const quickChips = useMemo(
    () => [
      tr('🌸 Hôm nay hai mẹ con thấy khỏe lắm!', '🌸 Mom & baby are feeling great today!'),
      tr('👣 Bé vừa đạp nhiều lắm bố ơi!', '👣 Baby just kicked so much today!'),
      tr('🏥 Nhớ đồng hành cùng mẹ lịch khám tới nhé.', '🏥 Remember to join my next checkup!'),
    ],
    [tr]
  );

  const snapshot = useMemo(() => buildFamilySnapshot(state), [state]);
  const shareUrl = useMemo(() => {
    if (activeRoomCode) return buildRoomInviteUrl(activeRoomCode);
    return snapshot ? buildShareUrl(snapshot) : '';
  }, [activeRoomCode, snapshot]);
  const summaryText = useMemo(
    () => (snapshot ? formatFamilySummaryText(snapshot, shareUrl, lang) : ''),
    [snapshot, shareUrl, lang]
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
          const cloudPhotos = extractRoomPhotos(room);
          if (cloudPhotos.length > 0) {
            syncPhotosRef.current(cloudPhotos);
          }
          setRoomError('');
        }
      } catch {
        if (!silent) {
          setRoomError(
            tr(
              'Chưa đồng bộ được với máy chủ. Kiểm tra kết nối mạng nhé.',
              'Could not sync with server. Please check your internet connection.'
            )
          );
        }
      } finally {
        if (!silent) setRoomSyncing(false);
      }
    },
    [activeRoomCode, tr]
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
      const existingPhotos = state.familyPhotos ?? [];
      if (existingPhotos.length > 0) {
        await Promise.all(
          existingPhotos.map((p) => uploadRoomPhoto(room.roomCode, p).catch(() => null))
        );
      }
      setShareFeedback(
        tr(
          `Đã mở Phòng Gia Đình mã ${room.roomCode}! Hãy gửi link mời hoặc mã phòng cho Bố / Ông Bà.`,
          `Family Room ${room.roomCode} opened! Share the invite link or room code with your family.`
        )
      );
    } catch {
      setRoomError(
        tr(
          'Không thể tạo Phòng Gia Đình lúc này. Vui lòng kiểm tra kết nối mạng.',
          'Unable to create Family Room right now. Please check your network.'
        )
      );
    } finally {
      setRoomLoading(false);
    }
  };

  const handleConnectExistingRoom = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!snapshot) return;
    const code = normalizeRoomCode(existingCodeInput);
    if (!code) {
      setRoomError(
        tr('Vui lòng nhập mã phòng hợp lệ (VD: BTT-4829).', 'Please enter a valid code (e.g. BTT-4829).')
      );
      return;
    }
    setRoomLoading(true);
    setRoomError('');
    try {
      const existing = await fetchFamilyRoom(code);
      if (!existing) {
        setRoomError(tr('Không tìm thấy phòng với mã này.', 'No room found with this code.'));
        return;
      }
      const updated = await publishMomRoom(code, snapshot, state.familyMembers);
      onSetFamilyRoomCode(updated.roomCode);
      const cloudMembers = extractRoomMembers(updated);
      if (cloudMembers.length > 0) {
        onSyncMembersFromRoom(cloudMembers);
      }
      const cloudPhotos = extractRoomPhotos(updated);
      if (cloudPhotos.length > 0) {
        onSyncPhotosFromRoom(cloudPhotos);
      }
      setMessages(extractRoomMessages(updated));
      setShowConnectExisting(false);
      setExistingCodeInput('');
      setShareFeedback(
        tr(
          `Đã kết nối lại với Phòng Gia Đình ${updated.roomCode}!`,
          `Reconnected to Family Room ${updated.roomCode}!`
        )
      );
    } catch {
      setRoomError(tr('Lỗi kết nối tới Firebase. Vui lòng thử lại.', 'Firebase connection error. Please retry.'));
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
      setRoomError(tr('Chưa gửi được tin nhắn. Vui lòng kiểm tra mạng.', 'Could not send message.'));
    } finally {
      setSendingChat(false);
    }
  };

  const handlePhotoFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = '';
    if (files.length === 0) return;
    setPhotoUploading(true);
    setPhotoFeedback('');
    try {
      const processed: { id: string; dataUrl: string; caption: string }[] = [];
      for (const file of files) {
        const dataUrl = await compressImageToDataUrl(file, 960, 0.78);
        processed.push({
          id: `stage-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          dataUrl,
          caption: photoTitle.trim(),
        });
      }
      setStagedPhotos((prev) => [...prev, ...processed]);
      setPhotoFeedback(
        tr(
          `Đã thêm ${processed.length} ảnh vào danh sách chờ. Bấm "Chụp ảnh" hoặc "Chọn nhiều ảnh" để thêm tiếp rồi bấm Lưu nhé!`,
          `Added ${processed.length} photo(s) to queue. Add/capture more or tap Save!`
        )
      );
    } catch {
      setPhotoFeedback(
        tr('Không thể xử lý một số ảnh vừa chọn. Vui lòng thử lại.', 'Unable to process selected photo(s).')
      );
    } finally {
      setPhotoUploading(false);
    }
  };

  const handleSaveStagedPhotos = () => {
    if (stagedPhotos.length === 0) return;
    const baseTime = Date.now();
    stagedPhotos.forEach((item, index) => {
      const defaultTitle =
        photoCategory === 'ultrasound'
          ? tr(`Ảnh siêu âm tuần ${currentWeek ?? ''}`, `Week ${currentWeek ?? ''} Ultrasound`)
          : photoCategory === 'family_moment'
            ? tr('Khoảnh khắc gia đình', 'Family Moment')
            : tr(
                `Khoảnh khắc Mẹ & ${state.profile?.babyNickname || 'Bé'}`,
                `Mom & ${state.profile?.babyNickname || 'Baby'}`
              );
      const newPhoto: FamilyPhoto = {
        id: `fphoto-${baseTime}-${index}-${Math.random().toString(36).slice(2, 6)}`,
        title: item.caption.trim() || photoTitle.trim() || defaultTitle,
        takenDate: photoDate || formatLocalDate(new Date()),
        week: currentWeek,
        uploaderName: state.profile?.momName || tr('Mẹ bầu', 'Mom'),
        uploaderRole: 'Mẹ bầu',
        uploaderDeviceId: myDeviceId,
        category: photoCategory,
        dataUrl: item.dataUrl,
        createdAt: new Date(baseTime + index).toISOString(),
      };
      onAddFamilyPhoto(newPhoto);
    });
    const savedCount = stagedPhotos.length;
    setStagedPhotos([]);
    setPhotoTitle('');
    setShowPhotoUpload(false);
    setPhotoFeedback(
      activeRoomCode
        ? tr(
            `Đã lưu ${savedCount} ảnh vào album & đồng bộ lên Phòng Gia Đình!`,
            `Saved ${savedCount} photo(s) and synced to Family Room!`
          )
        : tr(
            `Đã lưu ${savedCount} ảnh vào Thư viện Gia đình trên máy!`,
            `Saved ${savedCount} photo(s) to Family Gallery!`
          )
    );
    window.setTimeout(() => setPhotoFeedback(''), 3500);
  };

  const combinedAlbum = useMemo(() => {
    const familyList = (state.familyPhotos ?? []).map((p) => ({
      id: p.id,
      title: p.title,
      takenDate: p.takenDate,
      week: p.week,
      uploaderName: p.uploaderName,
      uploaderRole: p.uploaderRole,
      dataUrl: p.dataUrl,
      createdAt: p.createdAt,
      category: p.category,
      canDelete: true,
    }));

    const ultrasoundList = (state.ultrasoundPhotos ?? []).map((u) => ({
      id: `us-${u.id}`,
      title: u.notes?.trim() || tr(`Siêu âm tuần ${u.week}`, `Week ${u.week} Ultrasound`),
      takenDate: u.takenDate,
      week: u.week,
      uploaderName: state.profile?.momName || tr('Mẹ bầu', 'Mom'),
      uploaderRole: 'Mẹ bầu',
      dataUrl: u.dataUrl,
      createdAt: u.createdAt,
      category: 'ultrasound' as const,
      canDelete: false,
    }));

    const all = [...familyList, ...ultrasoundList].sort((a, b) =>
      b.createdAt.localeCompare(a.createdAt)
    );
    if (photoFilter === 'all') return all;
    return all.filter((item) => item.category === photoFilter);
  }, [state.familyPhotos, state.ultrasoundPhotos, state.profile?.momName, photoFilter, tr]);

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
          ? tr(
              `Đã sao chép mã phòng ${content}! Bố / Ông Bà chỉ cần nhập mã này khi mở app.`,
              `Copied room code ${content}! Relatives just enter this code to join.`
            )
          : kind === 'link'
            ? tr(
                'Đã sao chép link mời! Bạn có thể dán gửi qua Zalo / Messenger cho người thân.',
                'Invite link copied! Paste into your messaging app to invite relatives.'
              )
            : tr('Đã sao chép bản tin cập nhật thai kỳ!', 'Copied pregnancy update summary!')
      );
      window.setTimeout(() => setCopiedType(null), 2500);
    } catch {
      setShareFeedback(
        tr(
          'Trình duyệt không hỗ trợ tự động sao chép — bạn có thể sao chép thủ công bên dưới.',
          'Auto-copy is unavailable in this browser — please copy manually below.'
        )
      );
    }
  };

  const handleNativeShare = async () => {
    if (!snapshot) return;
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: tr(
            `Cập nhật thai kỳ - Mẹ ${snapshot.momName} & ${snapshot.babyNickname}`,
            `Pregnancy Update - ${snapshot.momName} & ${snapshot.babyNickname}`
          ),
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
            {tr('Gia đình cùng đồng hành (Gói Pre)', 'Family Companion Room (Premium)')}
          </h2>
          <p className="text-xs text-[#5D4B52] leading-relaxed">
            {tr(
              'Mục Gia đình là tính năng cao cấp dành cho thành viên đã mua Gói Pre — giúp Mẹ, Bố và Ông Bà theo dõi thai kỳ, lưu giữ & xem thư viện ảnh Mẹ & Bé trực tuyến qua 4G/Wi-Fi từ xa.',
              'The Family module is available with a Premium plan — connecting Mom, Dad, and grandparents in real time with 2-way chat and a shared Mom & Baby photo gallery.'
            )}
          </p>

          <ul className="space-y-2 pt-1 text-xs text-[#4F4046]">
            {[
              tr(
                'Tạo Phòng Gia Đình trực tuyến dùng qua 4G/Wi-Fi mọi lúc mọi nơi',
                'Create a live Family Room synced over 4G/Wi-Fi anywhere'
              ),
              tr(
                'Thư viện ảnh Mẹ & Bé: chụp, lưu giữ và cho người thân xem & tải ảnh từ xa',
                'Mom & Baby Photo Gallery: capture, save & share memories with relatives'
              ),
              tr(
                'Tự động đồng bộ Thành viên gia đình giữa điện thoại Mẹ, Bố và Ông Bà',
                'Auto-sync family member list across Mom, Dad, and grandparents'
              ),
              tr(
                'Trò chuyện 2 chiều & cập nhật tuần thai, sức khỏe, lịch khám theo quyền riêng tư',
                'Two-way family chat & privacy-filtered live pregnancy updates'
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
              <p className="text-[11px] font-bold text-[#6E5C63]">{tr('Gói Tháng', 'Monthly')}</p>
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
                'Đồng bộ thành viên gia đình, thư viện ảnh Mẹ & Bé, tuần thai và nhắn tin trao đổi 2 chiều giữa các điện thoại.',
                'Sync family members, Mom & Baby photo gallery, pregnancy progress, and two-way chat across devices.'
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
            {tr('Phòng Gia Đình Trực Tuyến', 'Live Family Room')}
          </h3>
          {activeRoomCode && (
            <button
              type="button"
              onClick={() => refreshRoom(false)}
              disabled={roomSyncing}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#EFF7F3] text-[#3F7A61] text-[11px] font-bold cursor-pointer disabled:opacity-60"
            >
              <RefreshCw className={`w-3 h-3 ${roomSyncing ? 'animate-spin' : ''}`} />
              {tr('Đồng bộ', 'Sync')}
            </button>
          )}
        </div>

        {activeRoomCode ? (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2 bg-[#EFF7F3] border border-[#CBE5D8] rounded-2xl px-3.5 py-2.5">
              <div>
                <p className="text-[10px] font-bold uppercase text-[#3F7A61]">
                  {tr('Mã phòng của nhà mình', 'Your Family Room Code')}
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
                  {copiedType === 'code' ? tr('Đã chép', 'Copied') : tr('Chép mã', 'Copy')}
                </button>
                <button
                  type="button"
                  onClick={() => onSetFamilyRoomCode(undefined)}
                  className="px-2 py-1.5 rounded-xl text-[11px] font-semibold text-[#8A777D] hover:text-[#D65D76] cursor-pointer"
                >
                  {tr('Ngắt', 'Leave')}
                </button>
              </div>
            </div>
            <p className="text-[11px] text-[#6E5C63] leading-relaxed">
              {tr(
                `Bố / Ông Bà chỉ cần mở link mời hoặc chọn mục Người thân khi mở app, nhập mã ${activeRoomCode} là tự động xem ảnh, chỉ số và nhắn tin 2 chiều ngay!`,
                `Dad / grandparents simply open the invite link or choose Relative mode and enter ${activeRoomCode} to view photos, updates, and chat in real time!`
              )}
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            <p className="text-xs text-[#6E5C63] leading-relaxed">
              {tr(
                'Tạo phòng chung để tự động đồng bộ Thành viên gia đình, Album ảnh Mẹ & Bé và nhắn tin qua lại trực tiếp giữa nhiều điện thoại.',
                'Create a shared room to sync family members, the Mom & Baby photo gallery, and 2-way chat across multiple phones.'
              )}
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
                    {tr('Đang tạo Phòng Gia Đình...', 'Creating Family Room...')}
                  </>
                ) : (
                  <>
                    <Wifi className="w-4 h-4" />
                    {tr('Tạo Phòng Gia Đình (Đồng bộ 2 chiều)', 'Create Family Room (2-way Sync)')}
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setShowConnectExisting((v) => !v)}
                className="w-full py-2 rounded-2xl bg-[#FAF6F4] hover:bg-[#F3EBE7] text-[#5D4B52] text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <KeyRound className="w-3.5 h-3.5" />
                {showConnectExisting
                  ? tr('Đóng nhập mã cũ', 'Close code input')
                  : tr('Đã có mã phòng từ máy khác? Nhập lại', 'Already have a room code? Reconnect')}
              </button>
            </div>

            {showConnectExisting && (
              <form onSubmit={handleConnectExistingRoom} className="flex gap-2 pt-1">
                <input
                  type="text"
                  value={existingCodeInput}
                  onChange={(e) => setExistingCodeInput(e.target.value.toUpperCase())}
                  placeholder={tr('Nhập mã (VD: BTT-4829)', 'Enter code (e.g. BTT-4829)')}
                  className="flex-1 px-3 py-2 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs font-mono uppercase"
                />
                <button
                  type="submit"
                  disabled={roomLoading}
                  className="px-3.5 py-2 rounded-xl bg-[#E87A90] text-white text-xs font-bold cursor-pointer disabled:opacity-60"
                >
                  {tr('Kết nối', 'Connect')}
                </button>
              </form>
            )}
          </div>
        )}

        {roomError && (
          <p className="text-xs text-[#C94A4A] bg-[#FDECEC] px-3 py-2 rounded-xl">{roomError}</p>
        )}
      </section>

      {/* Mom & Baby Photo Gallery */}
      <section className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-[#3D3136] flex items-center gap-1.5">
            <Images className="w-4 h-4 text-[#E87A90]" />
            {tr(
              `Thư viện ảnh Mẹ & Bé (${combinedAlbum.length})`,
              `Mom & Baby Photo Gallery (${combinedAlbum.length})`
            )}
          </h3>
          <button
            type="button"
            onClick={() => setShowPhotoUpload((v) => !v)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#E87A90] hover:bg-[#DC667E] text-white text-xs font-bold cursor-pointer shrink-0"
          >
            <Camera className="w-3.5 h-3.5" />
            {showPhotoUpload ? tr('Đóng', 'Close') : tr('Chụp / Lưu ảnh', 'Add Photo')}
          </button>
        </div>

        <p className="text-[11px] text-[#6E5C63] leading-relaxed">
          {tr(
            'Lưu giữ những khoảnh khắc mẹ & bé chụp và ảnh siêu âm. Người thân trong Phòng Gia Đình xem và tải ảnh về làm kỷ niệm được ngay.',
            'Save Mom & Baby photos and ultrasound scans. Relatives in your Family Room can browse and download memories anytime.'
          )}
        </p>

        {showPhotoUpload && (
          <div className="bg-[#FFF9F6] rounded-2xl p-3 border border-[#F3D7DE] space-y-2.5">
            <div className="grid grid-cols-2 gap-2">
              <select
                value={photoCategory}
                onChange={(e) =>
                  setPhotoCategory(e.target.value as 'mom_baby' | 'ultrasound' | 'family_moment')
                }
                className="px-2.5 py-2 rounded-xl border border-[#EFE0DC] bg-white text-xs font-semibold"
              >
                <option value="mom_baby">{tr('Khoảnh khắc Mẹ & Bé', 'Mom & Baby')}</option>
                <option value="ultrasound">{tr('Ảnh siêu âm', 'Ultrasound')}</option>
                <option value="family_moment">{tr('Ảnh Gia đình', 'Family Moment')}</option>
              </select>
              <input
                type="date"
                value={photoDate}
                onChange={(e) => setPhotoDate(e.target.value)}
                className="px-2.5 py-2 rounded-xl border border-[#EFE0DC] bg-white text-xs font-semibold"
              />
            </div>

            <input
              type="text"
              value={photoTitle}
              onChange={(e) => setPhotoTitle(e.target.value)}
              placeholder={tr('Chú thích chung cho đợt ảnh (VD: Bụng bầu tuần 24, Hai mẹ con...)', 'Shared caption (e.g. Week 24 bump...)')}
              className="w-full px-3 py-2 rounded-xl border border-[#EFE0DC] bg-white text-xs"
            />

            <input
              ref={photoInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handlePhotoFileChange}
              className="hidden"
            />
            <input
              ref={cameraInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handlePhotoFileChange}
              className="hidden"
            />

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={photoUploading}
                onClick={() => photoInputRef.current?.click()}
                className="py-2.5 px-2.5 rounded-xl bg-[#7BAE9B] hover:bg-[#699C89] disabled:opacity-60 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {photoUploading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Images className="w-4 h-4" />
                )}
                {tr('Chọn nhiều ảnh', 'Pick Multiple')}
              </button>
              <button
                type="button"
                disabled={photoUploading}
                onClick={() => cameraInputRef.current?.click()}
                className="py-2.5 px-2.5 rounded-xl bg-[#E87A90] hover:bg-[#DC667E] disabled:opacity-60 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Camera className="w-4 h-4" />
                {tr('Chụp thêm ảnh', 'Take Photo')}
              </button>
            </div>

            {stagedPhotos.length > 0 && (
              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between text-[11px] font-bold text-[#5D4B52]">
                  <span>
                    {tr(
                      `Danh sách chờ (${stagedPhotos.length} ảnh):`,
                      `Queued (${stagedPhotos.length} photos):`
                    )}
                  </span>
                  <button
                    type="button"
                    onClick={() => setStagedPhotos([])}
                    className="text-[#C94A4A] hover:underline cursor-pointer"
                  >
                    {tr('Xóa hết', 'Clear all')}
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {stagedPhotos.map((item, idx) => (
                    <div
                      key={item.id}
                      className="relative rounded-xl overflow-hidden bg-white border border-[#EFE0DC]"
                    >
                      <img
                        src={item.dataUrl}
                        alt={`Staged ${idx + 1}`}
                        className="w-full h-20 object-cover"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setStagedPhotos((prev) => prev.filter((p) => p.id !== item.id))
                        }
                        aria-label={tr('Bỏ ảnh này', 'Remove photo')}
                        className="absolute top-1 right-1 p-1 rounded-full bg-black/60 text-white cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                      <input
                        type="text"
                        value={item.caption}
                        onChange={(e) => {
                          const val = e.target.value;
                          setStagedPhotos((prev) =>
                            prev.map((p) => (p.id === item.id ? { ...p, caption: val } : p))
                          );
                        }}
                        placeholder={tr(`Ảnh #${idx + 1}`, `Photo #${idx + 1}`)}
                        className="w-full px-1.5 py-1 text-[10px] border-t border-[#EFE0DC] focus:outline-none"
                      />
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={handleSaveStagedPhotos}
                  className="w-full py-2.5 rounded-xl bg-[#3D3136] hover:bg-[#2A2024] text-white text-xs font-bold cursor-pointer"
                >
                  {tr(
                    `Lưu tất cả ${stagedPhotos.length} ảnh vào Album`,
                    `Save All ${stagedPhotos.length} Photos`
                  )}
                </button>
              </div>
            )}
          </div>
        )}

        {photoFeedback && (
          <p className="text-xs text-[#3F7A61] bg-[#EFF7F3] px-3 py-2 rounded-xl">{photoFeedback}</p>
        )}

        <div className="flex gap-1.5 overflow-x-auto pb-0.5">
          {(
            [
              { id: 'all', label: tr('Tất cả', 'All') },
              { id: 'mom_baby', label: tr('Mẹ & Bé', 'Mom & Baby') },
              { id: 'ultrasound', label: tr('Siêu âm', 'Ultrasound') },
              { id: 'family_moment', label: tr('Gia đình', 'Family') },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setPhotoFilter(f.id)}
              className={`px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap cursor-pointer transition ${
                photoFilter === f.id
                  ? 'bg-[#E87A90] text-white'
                  : 'bg-[#FAF6F4] text-[#6E5C63] border border-[#EFE0DC]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {combinedAlbum.length === 0 ? (
          <p className="text-xs text-[#8A777D] bg-[#FAF6F4] rounded-2xl p-4 text-center">
            {tr(
              'Chưa có bức ảnh nào trong album. Mẹ hãy bấm "Chụp / Lưu ảnh" để giữ lại những khoảnh khắc đầu đời cùng bé nhé!',
              'No photos in the album yet. Tap "Add Photo" to capture precious Mom & Baby moments!'
            )}
          </p>
        ) : (
          <div className="grid grid-cols-3 gap-2">
            {combinedAlbum.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxPhoto(item)}
                className="group relative aspect-square rounded-2xl overflow-hidden border border-[#F3E4E0] bg-[#FAF6F4] text-left cursor-pointer"
              >
                <img
                  src={item.dataUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-200"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-1.5">
                  <p className="text-[10px] font-bold text-white truncate">{item.title}</p>
                  <p className="text-[9px] text-white/85 truncate">
                    {item.week ? `${tr('Tuần', 'Wk')} ${item.week} · ` : ''}
                    {item.takenDate}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Lightbox Modal */}
      {lightboxPhoto && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-3xl overflow-hidden shadow-2xl">
            <div className="relative bg-black flex items-center justify-center max-h-[65vh]">
              <img
                src={lightboxPhoto.dataUrl}
                alt={lightboxPhoto.title}
                className="max-h-[65vh] w-auto object-contain"
              />
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                aria-label={tr('Đóng', 'Close')}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 space-y-2.5">
              <div>
                <h4 className="text-sm font-bold text-[#3D3136]">{lightboxPhoto.title}</h4>
                <p className="text-[11px] text-[#7A686E]">
                  {lightboxPhoto.uploaderName} ({roleLabel(lightboxPhoto.uploaderRole)}) · {lightboxPhoto.takenDate}
                  {lightboxPhoto.week ? ` · ${tr('Tuần', 'Week')} ${lightboxPhoto.week}` : ''}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() =>
                    triggerPhotoDownload(
                      lightboxPhoto.dataUrl,
                      `betiteo-${lightboxPhoto.takenDate || 'photo'}.jpg`
                    )
                  }
                  className="flex-1 py-2 rounded-xl bg-[#EFF7F3] text-[#2F6A52] text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  {tr('Lưu ảnh về máy', 'Save Photo')}
                </button>
                {lightboxPhoto.canDelete && (
                  <button
                    type="button"
                    onClick={() => {
                      onDeleteFamilyPhoto(lightboxPhoto.id);
                      setLightboxPhoto(null);
                    }}
                    className="px-3.5 py-2 rounded-xl bg-[#FDECEC] text-[#BA3E3E] text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    {tr('Xóa', 'Delete')}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Two-way Family Chat (when room active) */}
      {activeRoomCode && (
        <section className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#3D3136] flex items-center gap-1.5">
              <MessageCircleHeart className="w-4 h-4 text-[#E87A90]" />
              {tr(`Trao đổi gia đình (${messages.length})`, `Family Chat (${messages.length})`)}
            </h3>
            <span className="text-[10px] font-semibold text-[#7BAE9B] bg-[#EFF7F3] px-2 py-0.5 rounded-full">
              {tr('2 chiều trực tuyến', 'Live 2-way')}
            </span>
          </div>

          <div className="max-h-60 overflow-y-auto space-y-2 bg-[#FFFBF9] rounded-2xl p-3 border border-[#F5E7E3]">
            {messages.length === 0 ? (
              <p className="text-xs text-[#8A777D] text-center py-3">
                {tr(
                  'Chưa có tin nhắn nào. Mẹ hãy gửi lời nhắn đầu tiên cho Bố và Ông Bà nhé!',
                  'No messages yet. Send the first warm note to Dad and grandparents!'
                )}
              </p>
            ) : (
              messages.map((msg) => {
                const isMine = msg.senderDeviceId === myDeviceId || msg.senderRole === 'Mẹ bầu';
                const timeStr = new Date(msg.createdAt).toLocaleTimeString(
                  lang === 'en' ? 'en-US' : 'vi-VN',
                  { hour: '2-digit', minute: '2-digit' }
                );
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isMine ? 'items-end' : 'items-start'}`}
                  >
                    <span className="text-[10px] text-[#8A777D] mb-0.5 px-1">
                      {msg.senderName} · {roleLabel(msg.senderRole)} · {timeStr}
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
            {quickChips.map((chip) => (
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
              placeholder={tr('Nhắn tin cho Bố / Ông Bà...', 'Message Dad / grandparents...')}
              className="flex-1 px-3 py-2 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs focus:outline-none focus:border-[#E87A90]"
            />
            <button
              type="submit"
              disabled={sendingChat || !chatInput.trim()}
              className="px-3.5 py-2 rounded-xl bg-[#E87A90] hover:bg-[#DC667E] disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              {tr('Gửi', 'Send')}
            </button>
          </form>
        </section>
      )}

      {/* Family Members List */}
      <section className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-[#3D3136]">
            {tr(
              `Thành viên gia đình (${state.familyMembers.length})`,
              `Family Members (${state.familyMembers.length})`
            )}
          </h3>
          <button
            type="button"
            onClick={() => setShowAddForm((v) => !v)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#E87A90] text-white text-xs font-bold cursor-pointer"
          >
            <UserPlus className="w-3.5 h-3.5" />
            {showAddForm ? tr('Đóng', 'Close') : tr('Thêm người thân', 'Add relative')}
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
              placeholder={tr('Tên người thân (VD: Anh Hoàng, Bà Nội...)', 'Relative name (e.g. David, Grandma...)')}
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
                    {roleLabel(r)}
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={memberContact}
                onChange={(e) => setMemberContact(e.target.value)}
                placeholder={tr('SĐT / Zalo (tuỳ chọn)', 'Phone / contact (optional)')}
                className="px-3 py-2 rounded-xl border border-[#EFE0DC] bg-white text-xs"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2 rounded-xl bg-[#E87A90] text-white text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> {tr('Lưu thành viên', 'Save Member')}
            </button>
          </form>
        )}

        {state.familyMembers.length === 0 ? (
          <p className="text-xs text-[#8A777D] bg-[#FAF6F4] rounded-2xl p-3 text-center">
            {tr(
              'Chưa có thành viên nào. Thêm Bố hoặc Ông Bà để lưu danh sách người thân đồng hành nhé.',
              'No members added yet. Add Dad or grandparents to keep everyone connected.'
            )}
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
                      {roleLabel(member.role)}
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
                    title={tr('Sao chép link gửi thành viên này', 'Copy invite link')}
                    className="px-2.5 py-1.5 rounded-xl bg-[#EFF7F3] hover:bg-[#E1EFE8] text-[#3F7A61] text-[11px] font-bold cursor-pointer"
                  >
                    {tr('Gửi link', 'Share link')}
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteMember(member.id)}
                    aria-label={tr('Xóa thành viên', 'Remove member')}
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
            {tr('Lời nhắn của mẹ gửi gia đình', "Mom's Note for Family")}
          </label>
          <textarea
            rows={2}
            value={settings.familyNote}
            onChange={(e) => onUpdateShareSettings({ ...settings, familyNote: e.target.value })}
            placeholder={tr('VD: Cuối tuần này bố đưa mẹ đi siêu âm nhé...', 'e.g. Ultrasound checkup this Saturday...')}
            className="w-full px-3 py-2 rounded-2xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs focus:outline-none focus:border-[#E87A90]"
          />
        </div>

        <div className="space-y-2 pt-1">
          <h4 className="text-xs font-bold text-[#3D3136] flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-[#7BAE9B]" />
            {tr('Dữ liệu cho phép người thân xem', 'Privacy Sharing Controls')}
          </h4>
          {(
            [
              {
                key: 'shareBabyGrowth',
                label: tr('Tuần thai, ngày dự sinh & kích thước bé', 'Pregnancy week, due date & baby size'),
              },
              {
                key: 'shareScheduleAndBag',
                label: tr('Lịch khám sắp tới & Giỏ đồ đi sinh', 'Upcoming checkups & hospital bag'),
              },
              {
                key: 'shareKickAndContractions',
                label: tr('Lịch sử đếm bé đạp & cơn gò', 'Kick counts & contractions'),
              },
              {
                key: 'shareHealthMetrics',
                label: tr('Cân nặng & huyết áp gần nhất của mẹ', "Mom's latest weight & blood pressure"),
              },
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
            {tr('Chia sẻ dữ liệu ngay', 'Share Updates Now')}
          </h3>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => copyToClipboard(shareUrl, 'link')}
              className="py-2.5 px-3 rounded-2xl bg-[#E87A90] hover:bg-[#DC667E] text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {copiedType === 'link' ? <Check className="w-4 h-4" /> : <Link2 className="w-4 h-4" />}
              {copiedType === 'link' ? tr('Đã chép Link', 'Link Copied') : tr('Chép Link xem', 'Copy Link')}
            </button>

            <button
              type="button"
              onClick={() => copyToClipboard(summaryText, 'text')}
              className="py-2.5 px-3 rounded-2xl bg-[#EFF7F3] hover:bg-[#E1EFE8] text-[#3F7A61] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {copiedType === 'text' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copiedType === 'text' ? tr('Đã chép Tin', 'Text Copied') : tr('Chép tin nhắn', 'Copy Summary')}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onPreviewSharedView(snapshot)}
              className="py-2.5 px-3 rounded-2xl bg-[#FDF0F3] hover:bg-[#FCE2E8] text-[#D65D76] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Eye className="w-4 h-4" /> {tr('Xem góc nhìn Gia đình', 'Preview Family View')}
            </button>

            <button
              type="button"
              onClick={handleNativeShare}
              className="py-2.5 px-3 rounded-2xl bg-[#EEF5FA] hover:bg-[#E1EEF7] text-[#3A7499] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <MessageSquareShare className="w-4 h-4" /> {tr('Gửi nhanh', 'Quick Share')}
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
              {tr('Xem trước tin nhắn gửi người thân', 'Preview summary for relatives')}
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
