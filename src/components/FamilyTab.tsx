import React, { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Eye,
  Link2,
  Lock,
  MessageSquareShare,
  Phone,
  Plus,
  Share2,
  Trash2,
  UserPlus,
  Users,
} from 'lucide-react';
import type {
  FamilyMember,
  FamilyRole,
  FamilySharedSnapshot,
  FamilyShareSettings,
  PregnancyAppState,
} from '../types/pregnancy';
import {
  buildShareUrl,
  buildFamilySnapshot,
  formatFamilySummaryText,
} from '../utils/familyShare';

interface FamilyTabProps {
  state: PregnancyAppState;
  onAddMember: (member: FamilyMember) => void;
  onDeleteMember: (id: string) => void;
  onUpdateShareSettings: (settings: FamilyShareSettings) => void;
  onPreviewSharedView: (snapshot: FamilySharedSnapshot) => void;
}

const ROLE_OPTIONS: FamilyRole[] = ['Bố của bé', 'Ông / Bà', 'Người thân chăm sóc'];

export const FamilyTab: React.FC<FamilyTabProps> = ({
  state,
  onAddMember,
  onDeleteMember,
  onUpdateShareSettings,
  onPreviewSharedView,
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [memberName, setMemberName] = useState('');
  const [memberRole, setMemberRole] = useState<FamilyRole>('Bố của bé');
  const [memberContact, setMemberContact] = useState('');

  const [copiedType, setCopiedType] = useState<'link' | 'text' | null>(null);
  const [shareFeedback, setShareFeedback] = useState('');

  const settings = state.familyShareSettings;

  const snapshot = useMemo(() => buildFamilySnapshot(state), [state]);
  const shareUrl = useMemo(
    () => (snapshot ? buildShareUrl(snapshot) : ''),
    [snapshot]
  );
  const summaryText = useMemo(
    () => (snapshot ? formatFamilySummaryText(snapshot, shareUrl) : ''),
    [snapshot, shareUrl]
  );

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

  const copyToClipboard = async (content: string, kind: 'link' | 'text') => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedType(kind);
      setShareFeedback(
        kind === 'link'
          ? 'Đã sao chép link chia sẻ! Bạn có thể dán gửi qua Zalo / Messenger cho người thân.'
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

  return (
    <div className="space-y-4 pb-4">
      {/* Hero Banner */}
      <section className="rounded-3xl bg-gradient-to-br from-[#FDE8ED] via-[#FFF4EE] to-[#EAF5F0] p-4 border border-[#F5D8E0]">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-[#3D3136] flex items-center gap-1.5">
              <Users className="w-4 h-4 text-[#D65D76]" />
              Gia đình cùng theo dõi
            </h2>
            <p className="text-xs text-[#6E5C63] mt-1 leading-relaxed">
              Chia sẻ hành trình tuần thai, lịch khám và giỏ đồ đi sinh cho Bố, Ông Bà và người thân dễ dàng theo dõi.
            </p>
          </div>
        </div>
      </section>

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
