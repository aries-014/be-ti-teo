import React from 'react';
import type { ExercisePoseId } from '../data/exercisesData';

interface ExercisePoseArtworkProps {
  poseId: ExercisePoseId;
}

/**
 * Anatomically contoured, multi-layer prenatal exercise illustrations with clear
 * Vietnamese posture cues (two-phase comparisons where motion matters).
 */
export const ExercisePoseArtwork: React.FC<ExercisePoseArtworkProps> = ({ poseId }) => {
  const skin = '#F7CDBF';
  const skinStroke = '#C98F7E';
  const hair = '#5A4248';
  const top = '#E87A90';
  const topLight = '#F6B2C0';
  const pants = '#564D5B';
  const mat = '#BFE2D2';
  const accent = '#4B8B74';
  const labelText = '#4B3C42';

  return (
    <div className="w-full rounded-2xl bg-gradient-to-br from-[#FFF9F6] via-[#FFF4F6] to-[#F2FAF6] border border-[#F3DFDA] p-2.5">
      <svg
        viewBox="0 0 340 165"
        className="w-full h-44 select-none"
        role="img"
        aria-label={`Minh họa tư thế ${poseId}`}
      >
        <defs>
          <marker
            id="arrowSage"
            markerWidth="6"
            markerHeight="6"
            refX="5"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L6,3 L0,6 Z" fill={accent} />
          </marker>
          <marker
            id="arrowPink"
            markerWidth="6"
            markerHeight="6"
            refX="5"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L6,3 L0,6 Z" fill="#D65D76" />
          </marker>
        </defs>

        {/* === 1. CAT-COW (2-phase side-by-side) === */}
        {poseId === 'cat_cow' && (
          <g>
            {/* Divider */}
            <line x1="170" y1="12" x2="170" y2="152" stroke="#EEDBD5" strokeDasharray="4 4" />

            {/* LEFT: Phase 1 - Cow / Neutral */}
            <text x="85" y="18" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={accent}>
              1. Hít vào · Mở ngực (lưng êm)
            </text>
            <rect x="20" y="132" width="132" height="6" rx="3" fill={mat} />
            {/* Back leg kneeling */}
            <path d="M46,132 L26,132 C24,132 23,128 26,127 L48,125 L52,96 L64,96 L60,127 Z" fill={pants} />
            {/* Front arm */}
            <path d="M114,88 L119,132 L127,132 L123,88 Z" fill={skin} stroke={skinStroke} strokeWidth="0.8" />
            {/* Torso + gentle pregnant belly */}
            <path d="M52,86 Q86,90 118,80 L122,94 Q90,114 54,100 Z" fill={top} />
            <path d="M72,96 Q90,116 108,95" fill={topLight} opacity="0.65" />
            {/* Head looking slightly forward */}
            <circle cx="133" cy="75" r="10.5" fill={skin} stroke={skinStroke} strokeWidth="0.8" />
            <path d="M124,69 Q132,61 141,69 Q136,64 127,68 Z" fill={hair} />
            <circle cx="122" cy="68" r="4.5" fill={hair} />
            {/* Alignment guides */}
            <line x1="56" y1="84" x2="56" y2="132" stroke="#C7B2BA" strokeWidth="0.9" strokeDasharray="2 2" />
            <line x1="120" y1="84" x2="120" y2="132" stroke="#C7B2BA" strokeWidth="0.9" strokeDasharray="2 2" />
            <text x="85" y="150" textAnchor="middle" fontSize="8" fill={labelText}>
              Tay thẳng dưới vai · Gối mở bằng hông
            </text>

            {/* RIGHT: Phase 2 - Cat arch */}
            <text x="255" y="18" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#D65D76">
              2. Thở ra · Cuộn tròn lưng Mèo
            </text>
            <rect x="188" y="132" width="132" height="6" rx="3" fill={mat} />
            {/* Kneeling legs */}
            <path d="M214,132 L194,132 C192,132 191,128 194,127 L216,125 L220,96 L232,96 L228,127 Z" fill={pants} />
            {/* Supporting arm */}
            <path d="M282,86 L287,132 L295,132 L291,86 Z" fill={skin} stroke={skinStroke} strokeWidth="0.8" />
            {/* Arched cat back */}
            <path d="M220,86 Q256,56 289,80 L290,94 Q256,74 222,100 Z" fill={top} />
            {/* Head tucked gently toward belly */}
            <circle cx="298" cy="95" r="10.5" fill={skin} stroke={skinStroke} strokeWidth="0.8" />
            <path d="M291,87 Q302,82 308,92 Q302,86 293,89 Z" fill={hair} />
            <circle cx="295" cy="83" r="4.5" fill={hair} />
            {/* Upward arch arrow */}
            <path d="M256,64 L256,42" stroke="#D65D76" strokeWidth="2" markerEnd="url(#arrowPink)" />
            <text x="255" y="150" textAnchor="middle" fontSize="8" fill={labelText}>
              Đẩy lưng cong nhẹ lên · Thư giãn thắt lưng
            </text>
          </g>
        )}

        {/* === 2. BUTTERFLY (Front symmetrical view) === */}
        {poseId === 'butterfly' && (
          <g>
            <text x="170" y="18" textAnchor="middle" fontSize="10" fontWeight="700" fill="#D65D76">
              Ngồi thẳng lưng · Áp hai lòng bàn chân vào nhau
            </text>
            {/* Mat */}
            <rect x="52" y="132" width="236" height="7" rx="3.5" fill={mat} />
            {/* Supportive cushions under thighs */}
            <ellipse cx="105" cy="127" rx="20" ry="6" fill="#F9E3C6" stroke="#DEC09A" strokeWidth="1" />
            <ellipse cx="235" cy="127" rx="20" ry="6" fill="#F9E3C6" stroke="#DEC09A" strokeWidth="1" />

            {/* Open butterfly legs (thighs out, shins inward to feet together) */}
            <path d="M150,114 L98,116 Q88,118 96,125 L154,130 L162,124 L118,119 L154,120 Z" fill={pants} />
            <path d="M190,114 L242,116 Q252,118 244,125 L186,130 L178,124 L222,119 L186,120 Z" fill={pants} />
            {/* Feet soles touching in center */}
            <ellipse cx="164" cy="128" rx="7" ry="4.5" fill={skin} stroke={skinStroke} strokeWidth="0.9" />
            <ellipse cx="176" cy="128" rx="7" ry="4.5" fill={skin} stroke={skinStroke} strokeWidth="0.9" />

            {/* Torso + maternity bump */}
            <path d="M152,60 Q170,56 188,60 L192,114 Q170,120 148,114 Z" fill={top} />
            <ellipse cx="170" cy="96" rx="17" ry="15" fill={topLight} />

            {/* Arms reaching gently to ankles */}
            <path d="M151,64 Q142,92 158,122 L164,121 Q150,94 156,67 Z" fill={skin} stroke={skinStroke} strokeWidth="0.8" />
            <path d="M189,64 Q198,92 182,122 L176,121 Q190,94 184,67 Z" fill={skin} stroke={skinStroke} strokeWidth="0.8" />

            {/* Head + hair */}
            <circle cx="170" cy="36" r="5" fill={hair} />
            <circle cx="170" cy="44" r="12" fill={skin} stroke={skinStroke} strokeWidth="0.8" />
            <path d="M158,42 Q170,30 182,42 Q175,35 165,35 Z" fill={hair} />

            {/* Labels */}
            <text x="72" y="106" textAnchor="middle" fontSize="8" fill={accent} fontWeight="700">
              Kê gối nâng đùi
            </text>
            <text x="268" y="106" textAnchor="middle" fontSize="8" fill={accent} fontWeight="700">
              Không ấn gối mạnh
            </text>
            <text x="170" y="154" textAnchor="middle" fontSize="8.5" fill={labelText}>
              Hai bàn chân chạm nhau · Thở chậm thả lỏng khớp háng
            </text>
          </g>
        )}

        {/* === 3. PELVIC BALL (Sitting on birthing ball) === */}
        {poseId === 'pelvic_ball' && (
          <g>
            <text x="170" y="18" textAnchor="middle" fontSize="10" fontWeight="700" fill={accent}>
              Ngồi vững giữa bóng · Đầu gối thấp hơn hông
            </text>
            {/* Floor mat */}
            <rect x="40" y="136" width="260" height="6" rx="3" fill={mat} />
            {/* Wall behind for safety */}
            <rect x="64" y="26" width="8" height="110" rx="2" fill="#E9DCD7" />

            {/* Birthing ball */}
            <circle cx="156" cy="108" r="30" fill="#A9D6C5" stroke={accent} strokeWidth="1.5" />
            <ellipse cx="147" cy="98" rx="10" ry="6" fill="#D5EFE5" opacity="0.7" />

            {/* Leg planted forward */}
            <path d="M158,82 L202,86 Q210,88 210,96 L210,134 L220,136 L198,136 L198,96 L156,94 Z" fill={pants} />
            {/* Second foot slightly visible */}
            <ellipse cx="209" cy="135" rx="9" ry="3.5" fill={skin} stroke={skinStroke} strokeWidth="0.8" />

            {/* Upright torso + baby bump */}
            <path d="M144,44 L164,44 L170,84 L144,84 Z" fill={top} />
            <path d="M164,56 Q182,68 168,82 Z" fill={topLight} />

            {/* Arm resting on thigh */}
            <path d="M153,50 L176,74 L194,85 L190,90 L170,79 L148,54 Z" fill={skin} stroke={skinStroke} strokeWidth="0.8" />

            {/* Head */}
            <circle cx="142" cy="30" r="5" fill={hair} />
            <circle cx="154" cy="31" r="10.5" fill={skin} stroke={skinStroke} strokeWidth="0.8" />
            <path d="M144,29 Q154,19 164,29 Q157,24 148,25 Z" fill={hair} />

            {/* Circular hip cue */}
            <path d="M120,86 Q156,74 190,86" fill="none" stroke="#D65D76" strokeWidth="1.8" strokeDasharray="3 2" markerEnd="url(#arrowPink)" />
            <text x="258" y="88" fontSize="8" fill="#D65D76" fontWeight="700">
              Xoay hông nhẹ
            </text>
            <text x="258" y="99" fontSize="8" fill={labelText}>
              vòng tròn / số 8
            </text>
            <text x="170" y="155" textAnchor="middle" fontSize="8.5" fill={labelText}>
              Hai bàn chân mở rộng hơn vai đặt phẳng hoàn toàn trên sàn
            </text>
          </g>
        )}

        {/* === 4. WALL SQUAT (2-phase: upright vs 45-60 deg squat) === */}
        {poseId === 'wall_squat' && (
          <g>
            <line x1="170" y1="12" x2="170" y2="152" stroke="#EEDBD5" strokeDasharray="4 4" />
            <text x="85" y="18" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={accent}>
              1. Tựa lưng sát tường
            </text>
            <text x="255" y="18" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#D65D76">
              2. Trượt xuống (gối 45–60°)
            </text>

            {/* LEFT: Upright against wall */}
            <rect x="46" y="28" width="10" height="106" rx="2" fill="#E2D3CD" />
            <rect x="34" y="134" width="106" height="5" rx="2.5" fill={mat} />
            {/* Legs slightly forward */}
            <path d="M58,84 L68,84 L82,134 L72,134 L62,92 L58,134 L58,84 Z" fill={pants} />
            <ellipse cx="82" cy="133" rx="8" ry="3" fill={skin} stroke={skinStroke} strokeWidth="0.7" />
            {/* Torso against wall */}
            <path d="M57,44 L73,44 L74,84 L57,84 Z" fill={top} />
            <path d="M73,56 Q87,68 74,82 Z" fill={topLight} />
            <circle cx="66" cy="32" r="9.5" fill={skin} stroke={skinStroke} strokeWidth="0.8" />
            <circle cx="57" cy="30" r="4" fill={hair} />
            <text x="85" y="152" textAnchor="middle" fontSize="8" fill={labelText}>
              Chân cách tường ~35 cm
            </text>

            {/* RIGHT: Half wall squat */}
            <rect x="206" y="28" width="10" height="106" rx="2" fill="#E2D3CD" />
            <rect x="194" y="134" width="116" height="5" rx="2.5" fill={mat} />
            {/* Squatting thighs + vertical shins */}
            <path d="M218,92 L254,96 Q262,98 262,106 L262,134 L252,134 L252,106 L218,104 Z" fill={pants} />
            <ellipse cx="261" cy="133" rx="8" ry="3" fill={skin} stroke={skinStroke} strokeWidth="0.7" />
            {/* Torso slid down wall */}
            <path d="M217,54 L233,54 L234,94 L217,94 Z" fill={top} />
            <path d="M233,66 Q247,78 234,92 Z" fill={topLight} />
            <circle cx="226" cy="42" r="9.5" fill={skin} stroke={skinStroke} strokeWidth="0.8" />
            <circle cx="217" cy="40" r="4" fill={hair} />
            {/* Vertical alignment check: knee behind toes */}
            <line x1="258" y1="88" x2="258" y2="134" stroke={accent} strokeWidth="1.2" strokeDasharray="3 2" />
            <path d="M196,52 L196,76" stroke="#D65D76" strokeWidth="2" markerEnd="url(#arrowPink)" />
            <text x="255" y="152" textAnchor="middle" fontSize="8" fill={labelText}>
              Gối không vượt mũi chân · Không ngồi sâu
            </text>
          </g>
        )}

        {/* === 5. CALF STRETCH (Against wall) === */}
        {poseId === 'calf_stretch' && (
          <g>
            <text x="170" y="18" textAnchor="middle" fontSize="10" fontWeight="700" fill="#D65D76">
              Chống tay vào tường · Gót chân sau chạm hẳn xuống sàn
            </text>
            {/* Wall on right */}
            <rect x="242" y="24" width="12" height="112" rx="2" fill="#E2D3CD" />
            {/* Floor */}
            <rect x="44" y="134" width="218" height="6" rx="3" fill={mat} />

            {/* Back leg straight heel down (calf highlighted) */}
            <path d="M148,84 L158,88 L112,134 L102,134 Z" fill={pants} />
            <ellipse cx="105" cy="133" rx="8" ry="3" fill={skin} stroke={skinStroke} strokeWidth="0.8" />
            {/* Highlight calf stretch zone */}
            <circle cx="126" cy="116" r="10" fill="#E87A90" opacity="0.22" />

            {/* Front leg bent */}
            <path d="M154,84 L196,94 L196,134 L186,134 L184,102 L150,94 Z" fill={pants} />
            <ellipse cx="194" cy="133" rx="8" ry="3" fill={skin} stroke={skinStroke} strokeWidth="0.8" />

            {/* Leaning straight torso + bump */}
            <path d="M152,86 L168,46 L184,52 L166,90 Z" fill={top} />
            <path d="M178,60 Q190,74 172,86 Z" fill={topLight} />

            {/* Arms pressing gently against wall */}
            <path d="M174,50 L242,50 L242,57 L172,57 Z" fill={skin} stroke={skinStroke} strokeWidth="0.8" />

            {/* Head */}
            <circle cx="182" cy="36" r="10" fill={skin} stroke={skinStroke} strokeWidth="0.8" />
            <circle cx="171" cy="33" r="4.5" fill={hair} />

            {/* Arrows & labels */}
            <path d="M98,116 L98,131" stroke={accent} strokeWidth="2" markerEnd="url(#arrowSage)" />
            <text x="72" y="114" textAnchor="middle" fontSize="8" fontWeight="700" fill={accent}>
              Ép gót xuống sàn
            </text>
            <text x="170" y="154" textAnchor="middle" fontSize="8.5" fill={labelText}>
              Chân trước gập nhẹ · Chân sau duỗi thẳng giãn bắp chân 20–30 giây
            </text>
          </g>
        )}

        {/* === 6. KEGEL (Seated + Pelvic Floor Sling Lift) === */}
        {poseId === 'kegel' && (
          <g>
            <line x1="170" y1="12" x2="170" y2="152" stroke="#EEDBD5" strokeDasharray="4 4" />
            <text x="85" y="18" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#D65D76">
              Tư thế ngồi thẳng thoải mái
            </text>
            <text x="255" y="18" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={accent}>
              Cơ chế siết &amp; thả sàn chậu
            </text>

            {/* LEFT: Mom seated upright on chair/cushion */}
            <rect x="44" y="102" width="76" height="8" rx="3" fill="#DEC4B8" />
            <rect x="48" y="110" width="6" height="28" fill="#CBB0A4" />
            <rect x="110" y="110" width="6" height="28" fill="#CBB0A4" />
            {/* Legs at 90 deg */}
            <path d="M72,92 L114,92 Q122,92 122,102 L122,136 L112,136 L112,104 L72,104 Z" fill={pants} />
            <ellipse cx="120" cy="136" rx="8" ry="3" fill={skin} stroke={skinStroke} strokeWidth="0.8" />
            {/* Upright torso */}
            <path d="M68,48 L86,48 L88,94 L68,94 Z" fill={top} />
            <path d="M86,60 Q102,74 87,90 Z" fill={topLight} />
            <circle cx="78" cy="34" r="10" fill={skin} stroke={skinStroke} strokeWidth="0.8" />
            <circle cx="67" cy="32" r="4.5" fill={hair} />
            <text x="85" y="152" textAnchor="middle" fontSize="8" fill={labelText}>
              Đùi, bụng và mông vẫn thả lỏng
            </text>

            {/* RIGHT: Pelvic floor sling diagram */}
            <path d="M210,56 Q204,96 226,112" fill="none" stroke="#9B8990" strokeWidth="4" strokeLinecap="round" />
            <path d="M300,56 Q306,96 284,112" fill="none" stroke="#9B8990" strokeWidth="4" strokeLinecap="round" />
            {/* Uterus / Baby support */}
            <ellipse cx="255" cy="70" rx="22" ry="20" fill="#FDE1E7" stroke="#E87A90" strokeWidth="1.5" />
            <text x="255" y="73" textAnchor="middle" fontSize="8" fontWeight="700" fill="#B84B63">
              Tử cung &amp; Bé
            </text>
            {/* Relaxed sling dashed */}
            <path d="M224,114 Q255,130 286,114" fill="none" stroke="#B7A3AA" strokeWidth="2.5" strokeDasharray="3 3" />
            {/* Lifted contracted sling */}
            <path d="M224,110 Q255,100 286,110" fill="none" stroke={accent} strokeWidth="4.5" strokeLinecap="round" />
            <path d="M255,125 L255,107" stroke={accent} strokeWidth="2.2" markerEnd="url(#arrowSage)" />
            <text x="255" y="140" textAnchor="middle" fontSize="8" fontWeight="700" fill={accent}>
              Siết nâng lên 5s ↑ · Thả lỏng 5s ↓
            </text>
            <text x="255" y="152" textAnchor="middle" fontSize="8" fill={labelText}>
              Không nín thở khi tập
            </text>
          </g>
        )}

        {/* === 7. WALKING (Upright walking posture) === */}
        {poseId === 'walk' && (
          <g>
            <text x="170" y="18" textAnchor="middle" fontSize="10" fontWeight="700" fill={accent}>
              Lưng thẳng · Nhìn về trước · Đánh tay tự nhiên
            </text>
            <rect x="34" y="134" width="272" height="6" rx="3" fill={mat} />

            {/* Back striding leg */}
            <path d="M158,84 L132,132 L122,130 L148,82 Z" fill={pants} />
            <ellipse cx="124" cy="132" rx="9" ry="3.5" fill="#FFFFFF" stroke="#9A878E" strokeWidth="1" />

            {/* Front striding leg */}
            <path d="M164,84 L192,132 L182,134 L154,86 Z" fill={pants} />
            <ellipse cx="190" cy="133" rx="9" ry="3.5" fill="#FFFFFF" stroke="#9A878E" strokeWidth="1" />

            {/* Upright torso + baby bump */}
            <path d="M150,42 L168,42 L172,86 L148,86 Z" fill={top} />
            <path d="M168,54 Q186,68 171,84 Z" fill={topLight} />

            {/* Arm swinging gently */}
            <path d="M156,48 L142,74 L154,86 L158,82 L149,73 L161,51 Z" fill={skin} stroke={skinStroke} strokeWidth="0.8" />

            {/* Head */}
            <circle cx="147" cy="29" r="4.5" fill={hair} />
            <circle cx="159" cy="30" r="10.5" fill={skin} stroke={skinStroke} strokeWidth="0.8" />
            <path d="M149,28 Q159,18 169,28 Q162,23 153,24 Z" fill={hair} />

            {/* Gentle pace arrow */}
            <path d="M204,64 L242,64" stroke="#D65D76" strokeWidth="2" markerEnd="url(#arrowPink)" />
            <text x="224" y="56" textAnchor="middle" fontSize="8" fontWeight="700" fill="#D65D76">
              Nhịp đi vừa phải
            </text>
            <text x="170" y="154" textAnchor="middle" fontSize="8.5" fill={labelText}>
              Vẫn nói chuyện thoải mái khi đi · Mang giày đế mềm chống trượt
            </text>
          </g>
        )}

        {/* === 8. BREATHING 4-6 === */}
        {poseId === 'breathing' && (
          <g>
            <text x="170" y="18" textAnchor="middle" fontSize="10" fontWeight="700" fill="#D65D76">
              Ngồi thoải mái · Hai tay ôm bụng cảm nhận hơi thở 4–6
            </text>
            <rect x="64" y="130" width="212" height="7" rx="3.5" fill={mat} />
            {/* Meditation cushion */}
            <ellipse cx="170" cy="126" rx="34" ry="8" fill="#F9E3C6" stroke="#DEC09A" strokeWidth="1" />

            {/* Cross-legged posture */}
            <path d="M146,112 Q112,118 122,128 L174,128 L174,118 L148,118 Z" fill={pants} />
            <path d="M194,112 Q228,118 218,128 L166,128 L166,118 L192,118 Z" fill={pants} />

            {/* Torso + bump */}
            <path d="M152,56 L188,56 L192,114 L148,114 Z" fill={top} />
            <ellipse cx="170" cy="94" rx="17" ry="15" fill={topLight} />

            {/* Arms curved resting softly on belly */}
            <path d="M151,60 Q138,84 158,96 L162,91 Q146,82 156,64 Z" fill={skin} stroke={skinStroke} strokeWidth="0.8" />
            <path d="M189,60 Q202,84 182,96 L178,91 Q194,82 184,64 Z" fill={skin} stroke={skinStroke} strokeWidth="0.8" />

            {/* Calm head */}
            <circle cx="170" cy="31" r="5" fill={hair} />
            <circle cx="170" cy="41" r="12" fill={skin} stroke={skinStroke} strokeWidth="0.8" />
            <path d="M158,39 Q170,27 182,39 Q175,32 165,32 Z" fill={hair} />
            {/* Closed peaceful eyes */}
            <path d="M164,41 Q166,43 168,41 M172,41 Q174,43 176,41" fill="none" stroke="#6E5358" strokeWidth="1.2" strokeLinecap="round" />

            {/* Breathing cues left & right */}
            <rect x="16" y="48" width="96" height="36" rx="10" fill="#FFFFFF" stroke="#CBE3D8" />
            <text x="64" y="63" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={accent}>
              Hít mũi chậm 4s
            </text>
            <text x="64" y="76" textAnchor="middle" fontSize="8" fill={labelText}>
              Bụng phình nhẹ
            </text>

            <rect x="228" y="48" width="96" height="36" rx="10" fill="#FFFFFF" stroke="#F3CCD5" />
            <text x="276" y="63" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#D65D76">
              Thở miệng êm 6s
            </text>
            <text x="276" y="76" textAnchor="middle" fontSize="8" fill={labelText}>
              Thả lỏng vai gáy
            </text>

            <text x="170" y="154" textAnchor="middle" fontSize="8.5" fill={labelText}>
              Giúp tăng oxy cho bé và giảm căng thẳng hiệu quả
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};
