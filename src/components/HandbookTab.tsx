import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Apple,
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Clock,
  Disc3,
  ExternalLink,
  Heart,
  HelpCircle,
  Hospital,
  Luggage,
  MapPin,
  Music,
  Pause,
  Play,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  SkipForward,
  Sparkles,
  Square,
  Syringe,
  Trash2,
  Volume2,
} from 'lucide-react';
import {
  MATERNITY_INSURANCES,
  MATERNITY_VACCINES,
} from '../data/benefitsData';
import {
  FOOD_CATEGORIES,
  NUTRITION_AUTHORITATIVE_SOURCES,
  NUTRITION_GUIDE,
  type FoodCategory,
} from '../data/handbookData';
import {
  getProvincesForRegion,
  HOSPITAL_MATERNITY_PACKAGES,
  HOSPITAL_REGIONS,
  HOSPITAL_TIERS,
  mergeHospitalPackagesWithLiveRates,
  type HospitalRegion,
  type HospitalTier,
  type LiveHospitalRatesFeed,
} from '../data/hospitalPackagesData';
import {
  BABY_NAME_ELEMENTS,
  BABY_NAME_SUGGESTIONS,
  BIRTH_PLAN_OPTIONS,
  PRENATAL_CLASSIC_WORKS,
  PRENATAL_EDUCATION_ITEMS,
  PRENATAL_MUSIC_TRACKS,
  PREGNANCY_QA_ITEMS,
  type MusicGenreFilter,
  type NameElement,
  type PrenatalMusicTrack,
  type PrenatalSenseCategory,
} from '../data/pregnancyCareExtras';
import {
  PRENATAL_STORIES_TOTAL_COUNT,
  STORY_SOURCES_SUMMARY,
  type PrenatalStoryItem,
  type StoryLengthType,
  type StoryOriginGroup,
} from '../data/prenatalStoriesTypes';
import { UI_COPY } from '../utils/appPreferences';
import { fetchLiveHospitalRates } from '../utils/firebaseSync';
import { useAppLanguage } from '../utils/i18n';
import { computeGestationalInfo } from '../utils/pregnancyCalc';
import { stopPrenatalAudio } from '../utils/prenatalAudio';
import {
  REGIONAL_VOICE_PROFILES,
  STORY_SPEED_PRESETS,
  STORY_VOICE_PROFILES,
  STYLE_VOICE_PROFILES,
  clampReadingRate,
  computeEffectiveSpeechParams,
  getVoiceProfileById,
  pickSystemVoiceForProfile,
} from '../utils/storyVoiceReader';
import {
  localizeChecklistItem,
  localizeFoodCategory,
  localizeHospitalProvince,
  localizeHospitalRegion,
  localizeHospitalTier,
  localizeInsurance,
  localizeNutritionItem,
  localizeVaccine,
} from '../utils/i18nData';
import type { ChecklistItem, PregnancyAppState } from '../types/pregnancy';

interface HandbookTabProps {
  state: PregnancyAppState;
  onToggleChecklist: (id: string) => void;
  onAddChecklistItem: (item: ChecklistItem) => void;
  onDeleteChecklistItem: (id: string) => void;
  onToggleBirthPlan?: (id: string) => void;
  onToggleFavoriteName?: (name: string) => void;
}

const CATEGORY_LABELS: Record<ChecklistItem['category'], { vi: string; en: string }> = {
  documents: { vi: 'Giấy tờ & Hồ sơ', en: 'Documents & Records' },
  mom: { vi: 'Đồ cho Mẹ', en: 'For Mom' },
  baby: { vi: 'Đồ cho Bé', en: 'For Baby' },
  support: { vi: 'Cho Người nhà', en: 'For Support' },
};

export const HandbookTab: React.FC<HandbookTabProps> = ({
  state,
  onToggleChecklist,
  onAddChecklistItem,
  onDeleteChecklistItem,
  onToggleBirthPlan,
  onToggleFavoriteName,
}) => {
  const { lang, tr } = useAppLanguage();
  const [subTab, setSubTab] = useState<'nutrition' | 'qa' | 'prenatal' | 'benefits' | 'hospitals' | 'bag'>('nutrition');
  const [qaSearch, setQaSearch] = useState('');
  const [qaSafetyFilter, setQaSafetyFilter] = useState<'all' | 'safe' | 'caution' | 'avoid'>('all');
  const [prenatalFilter, setPrenatalFilter] = useState<'all' | PrenatalSenseCategory>('all');
  const [prenatalWeekMatchOnly, setPrenatalWeekMatchOnly] = useState(false);
  const [prenatalView, setPrenatalView] = useState<'guides' | 'music' | 'stories'>('guides');
  const [storiesCatalog, setStoriesCatalog] = useState<PrenatalStoryItem[]>([]);
  const [storiesLoading, setStoriesLoading] = useState(false);
  const storiesLoadStartedRef = useRef(false);
  const STORIES_PER_PAGE = 20;
  const [storyPage, setStoryPage] = useState(1);
  const storyListTopRef = useRef<HTMLDivElement | null>(null);
  const pauseTimerRef = useRef<number | null>(null);
  const [voiceGroupTab, setVoiceGroupTab] = useState<'all' | 'regional' | 'style'>('all');
  const [storySearch, setStorySearch] = useState('');
  const [storyLengthFilter, setStoryLengthFilter] = useState<'all' | StoryLengthType>('all');
  const [storyOriginFilter, setStoryOriginFilter] = useState<'all' | StoryOriginGroup>('all');
  const [expandedStoryId, setExpandedStoryId] = useState<string | null>(null);
  const [speakingStoryId, setSpeakingStoryId] = useState<string | null>(null);
  const [speakingParagraphIdx, setSpeakingParagraphIdx] = useState<number | null>(null);
  const [selectedVoiceId, setSelectedVoiceId] = useState<string>(() => {
    try {
      return localStorage.getItem('be-ti-teo-story-voice') || STORY_VOICE_PROFILES[0].id;
    } catch {
      return STORY_VOICE_PROFILES[0].id;
    }
  });
  const [storySpeechRate, setStorySpeechRate] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem('be-ti-teo-story-rate'));
      return saved ? clampReadingRate(saved) : 0.9;
    } catch {
      return 0.9;
    }
  });
  const [manualSystemVoiceUri, setManualSystemVoiceUri] = useState<string>('auto');
  const [availableSystemVoices, setAvailableSystemVoices] = useState<SpeechSynthesisVoice[]>([]);
  const speechRunRef = useRef<number>(0);
  const [storyFontLarge, setStoryFontLarge] = useState(false);
  const [readStoryIds, setReadStoryIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('be-ti-teo-read-stories');
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });
  const [playingTrackId, setPlayingTrackId] = useState<string | null>(null);
  const [playerMode, setPlayerMode] = useState<'youtube' | 'audio'>('audio');
  const [musicVolume, setMusicVolume] = useState<number>(0.75);
  const [musicTimerMin, setMusicTimerMin] = useState<number>(10);
  const [musicGenreFilter, setMusicGenreFilter] = useState<'all' | MusicGenreFilter>('all');
  const [musicSearch, setMusicSearch] = useState('');
  const [audioError, setAudioError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const sleepTimerRef = useRef<number | null>(null);
  const [nameGenderFilter, setNameGenderFilter] = useState<'all' | 'girl' | 'boy' | 'nickname'>('all');
  const [nameElementFilter, setNameElementFilter] = useState<'all' | NameElement>('all');
  const [nameSurname, setNameSurname] = useState('');
  const [nameSearch, setNameSearch] = useState('');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [showAllNames, setShowAllNames] = useState(false);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | FoodCategory>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'recommended' | 'limit' | 'avoid'>('all');
  const [benefitsFilter, setBenefitsFilter] = useState<'all' | 'insurance' | 'vaccine'>('all');
  const [benefitsSearch, setBenefitsSearch] = useState('');
  const [hospitalSearch, setHospitalSearch] = useState('');
  const [regionFilter, setRegionFilter] = useState<'all' | HospitalRegion>('all');
  const [provinceFilter, setProvinceFilter] = useState<string>('all');
  const [tierFilter, setTierFilter] = useState<'all' | HospitalTier>('all');
  const [liveRatesFeed, setLiveRatesFeed] = useState<LiveHospitalRatesFeed | null>(null);
  const [loadingRates, setLoadingRates] = useState(false);
  const [ratesSyncStatus, setRatesSyncStatus] = useState<'idle' | 'live' | 'offline'>('idle');

  const tabLabels = UI_COPY[lang].handbookTabs;

  const [newItemLabel, setNewItemLabel] = useState('');
  const [newItemCat, setNewItemCat] = useState<ChecklistItem['category']>('mom');

  const currentWeek = useMemo(() => {
    if (!state.profile) return 20;
    try {
      return computeGestationalInfo(state.profile.inputMode, state.profile.referenceDate).week;
    } catch {
      return 20;
    }
  }, [state.profile]);

  const filteredPrenatalItems = useMemo(() => {
    return PRENATAL_EDUCATION_ITEMS.filter((item) => {
      if (prenatalFilter !== 'all' && item.category !== prenatalFilter) return false;
      if (prenatalWeekMatchOnly && (currentWeek < item.minWeek || currentWeek > item.maxWeek)) {
        return false;
      }
      return true;
    });
  }, [prenatalFilter, prenatalWeekMatchOnly, currentWeek]);

  const filteredNames = useMemo(() => {
    const q = nameSearch.trim().toLowerCase();
    return BABY_NAME_SUGGESTIONS.filter((n) => {
      if (nameGenderFilter !== 'all' && n.gender !== nameGenderFilter) return false;
      if (nameElementFilter !== 'all' && n.element !== nameElementFilter) return false;
      if (showFavoritesOnly && !(state.favoriteBabyNames ?? []).includes(n.name)) {
        return false;
      }
      if (!q) return true;
      return [n.name, n.meaningVi, n.meaningEn, n.styleVi, n.styleEn, n.element]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [nameGenderFilter, nameElementFilter, showFavoritesOnly, state.favoriteBabyNames, nameSearch]);

  const visibleNames = useMemo(() => {
    if (showAllNames || nameSearch.trim() || showFavoritesOnly) {
      return filteredNames;
    }
    return filteredNames.slice(0, 6);
  }, [filteredNames, showAllNames, nameSearch, showFavoritesOnly]);

  const clearSleepTimer = useCallback(() => {
    if (sleepTimerRef.current !== null) {
      window.clearTimeout(sleepTimerRef.current);
      sleepTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearSleepTimer();
      stopPrenatalAudio();
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, [clearSleepTimer]);

  const filteredMusicTracks = useMemo(() => {
    const q = musicSearch.trim().toLowerCase();
    return PRENATAL_MUSIC_TRACKS.filter((t) => {
      if (musicGenreFilter !== 'all' && t.genre !== musicGenreFilter) return false;
      if (!q) return true;
      return [
        t.titleVi,
        t.titleEn,
        t.categoryVi,
        t.categoryEn,
        t.instrumentVi,
        t.instrumentEn,
        t.benefitVi,
        t.benefitEn,
        t.source,
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [musicGenreFilter, musicSearch]);

  const filteredClassicWorks = useMemo(() => {
    const q = musicSearch.trim().toLowerCase();
    return PRENATAL_CLASSIC_WORKS.filter((w) => {
      if (musicGenreFilter !== 'all' && w.genre !== musicGenreFilter) return false;
      if (!q) return true;
      return [w.title, w.composer, w.noteVi, w.noteEn, w.tempoMoodVi, w.tempoMoodEn]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [musicGenreFilter, musicSearch]);

  const activeTrack = useMemo(
    () => PRENATAL_MUSIC_TRACKS.find((t) => t.id === playingTrackId) ?? null,
    [playingTrackId]
  );

  const playTrackNow = useCallback(
    (track: PrenatalMusicTrack, targetMode: 'youtube' | 'audio' = playerMode) => {
      setAudioError(null);
      clearSleepTimer();
      setPlayerMode(targetMode);
      setPlayingTrackId(track.id);

      const el = audioRef.current;
      if (targetMode === 'youtube') {
        if (el) {
          el.pause();
          el.currentTime = 0;
        }
        if (musicTimerMin > 0) {
          sleepTimerRef.current = window.setTimeout(() => {
            setPlayingTrackId(null);
          }, musicTimerMin * 60 * 1000);
        }
        return;
      }

      if (!el) return;
      try {
        el.src = track.freeMp3Url;
        el.loop = true;
        el.volume = Math.max(0.05, Math.min(1, musicVolume));
        el.currentTime = 0;
        const playPromise = el.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch((err: unknown) => {
            const name = err instanceof Error ? err.name : '';
            if (name === 'AbortError') return;
            setAudioError(
              tr(
                'Trình duyệt đang chờ bạn bấm Play trên thanh âm thanh bên dưới (hoặc chuyển sang YouTube).',
                'Tap Play on the audio bar below (or switch to YouTube).'
              )
            );
          });
        }
        if (musicTimerMin > 0) {
          sleepTimerRef.current = window.setTimeout(() => {
            el.pause();
            el.currentTime = 0;
            setPlayingTrackId(null);
          }, musicTimerMin * 60 * 1000);
        }
      } catch {
        setPlayingTrackId(null);
        setAudioError(
          tr(
            'Không thể phát luồng MP3 này — bạn hãy bấm thử Phát qua YouTube.',
            'Unable to start this MP3 stream — try playing via YouTube.'
          )
        );
      }
    },
    [clearSleepTimer, musicVolume, musicTimerMin, playerMode, tr]
  );

  const handleStopMusic = useCallback(() => {
    clearSleepTimer();
    stopPrenatalAudio();
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setPlayingTrackId(null);
  }, [clearSleepTimer]);

  const handleNextTrack = useCallback(() => {
    const list = filteredMusicTracks.length > 0 ? filteredMusicTracks : PRENATAL_MUSIC_TRACKS;
    if (list.length === 0) return;
    const idx = list.findIndex((t) => t.id === playingTrackId);
    const next = list[(idx + 1) % list.length];
    playTrackNow(next, playerMode);
  }, [filteredMusicTracks, playingTrackId, playTrackNow, playerMode]);

  const handleToggleTrack = useCallback(
    (track: PrenatalMusicTrack, mode: 'youtube' | 'audio') => {
      if (playingTrackId === track.id && playerMode === mode) {
        handleStopMusic();
        return;
      }
      playTrackNow(track, mode);
    },
    [playingTrackId, playerMode, handleStopMusic, playTrackNow]
  );

  const handleAudioFallbackOrError = useCallback(() => {
    setAudioError(
      tr(
        'Nguồn MP3 đang tải chậm hoặc bị gián đoạn mạng — bấm "Phát qua YouTube" ngay bên dưới để nghe liền.',
        'MP3 stream paused or slow network — tap "Play via YouTube" right below.'
      )
    );
  }, [tr]);

  const handleMusicVolumeChange = useCallback((val: number) => {
    setMusicVolume(val);
    if (audioRef.current) {
      audioRef.current.volume = Math.max(0.05, Math.min(1, val));
    }
  }, []);

  useEffect(() => {
    if (
      (subTab === 'prenatal' || prenatalView === 'stories') &&
      storiesCatalog.length === 0 &&
      !storiesLoadStartedRef.current
    ) {
      storiesLoadStartedRef.current = true;
      setStoriesLoading(true);
      import('../data/prenatalStoriesData')
        .then((mod) => {
          setStoriesCatalog(mod.PRENATAL_STORIES);
        })
        .catch(() => {
          storiesLoadStartedRef.current = false;
        })
        .finally(() => {
          setStoriesLoading(false);
        });
    }
  }, [subTab, prenatalView, storiesCatalog.length]);

  useEffect(() => {
    setStoryPage(1);
  }, [storySearch, storyLengthFilter, storyOriginFilter]);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const syncVoices = () => {
      try {
        const list = window.speechSynthesis.getVoices();
        if (list.length > 0) setAvailableSystemVoices(list);
      } catch {
        // Ignore browser voice enumeration issues
      }
    };
    syncVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', syncVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', syncVoices);
      speechRunRef.current += 1;
      if (pauseTimerRef.current !== null) {
        window.clearTimeout(pauseTimerRef.current);
        pauseTimerRef.current = null;
      }
      window.speechSynthesis.cancel();
    };
  }, []);

  const stopStorySpeech = useCallback(() => {
    speechRunRef.current += 1;
    if (pauseTimerRef.current !== null) {
      window.clearTimeout(pauseTimerRef.current);
      pauseTimerRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingStoryId(null);
    setSpeakingParagraphIdx(null);
  }, []);

  const startSpeakingStory = useCallback(
    (
      story: PrenatalStoryItem,
      startIdx: number,
      voiceId: string,
      baseRate: number,
      sysVoiceUri: string
    ) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      speechRunRef.current += 1;
      const runId = speechRunRef.current;
      if (pauseTimerRef.current !== null) {
        window.clearTimeout(pauseTimerRef.current);
        pauseTimerRef.current = null;
      }
      window.speechSynthesis.cancel();

      const profile = getVoiceProfileById(voiceId);
      const sysVoice = pickSystemVoiceForProfile(
        profile,
        lang,
        availableSystemVoices,
        sysVoiceUri
      );
      const { pitch, rate } = computeEffectiveSpeechParams(profile, baseRate);

      const title = lang === 'en' ? story.titleEn : story.titleVi;
      const paragraphs = lang === 'en' ? story.paragraphsEn : story.paragraphsVi;
      const moral = lang === 'en' ? story.moralEn : story.moralVi;

      const chunks: { paraIdx: number | null; text: string }[] = [];
      if (startIdx <= 0) {
        chunks.push({ paraIdx: null, text: title });
      }
      paragraphs.forEach((p, idx) => {
        if (idx >= startIdx) chunks.push({ paraIdx: idx, text: p });
      });
      chunks.push({
        paraIdx: null,
        text: `${tr('Lời nhắn gửi bé:', 'Gentle message for baby:')} ${moral}`,
      });

      setSpeakingStoryId(story.id);
      setSpeakingParagraphIdx(startIdx >= 0 && startIdx < paragraphs.length ? startIdx : 0);

      let cursor = 0;
      const speakNext = () => {
        if (speechRunRef.current !== runId) return;
        if (cursor >= chunks.length) {
          setSpeakingStoryId(null);
          setSpeakingParagraphIdx(null);
          return;
        }
        const current = chunks[cursor++];
        if (current.paraIdx !== null) {
          setSpeakingParagraphIdx(current.paraIdx);
        }
        const utterance = new SpeechSynthesisUtterance(current.text);
        utterance.lang = lang === 'en' ? 'en-US' : 'vi-VN';
        if (sysVoice) utterance.voice = sysVoice;
        utterance.pitch = pitch;
        utterance.rate = rate;
        utterance.onend = () => {
          if (speechRunRef.current !== runId) return;
          pauseTimerRef.current = window.setTimeout(speakNext, profile.pauseMs);
        };
        utterance.onerror = () => {
          if (speechRunRef.current === runId) {
            setSpeakingStoryId(null);
            setSpeakingParagraphIdx(null);
          }
        };
        window.speechSynthesis.speak(utterance);
      };

      speakNext();
    },
    [availableSystemVoices, lang, tr]
  );

  const handleToggleStoryRead = useCallback((id: string) => {
    setReadStoryIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem('be-ti-teo-read-stories', JSON.stringify(next));
      } catch {
        // Ignore storage quota issues
      }
      return next;
    });
  }, []);

  const handleSelectStoryVoice = useCallback(
    (voiceId: string) => {
      setSelectedVoiceId(voiceId);
      try {
        localStorage.setItem('be-ti-teo-story-voice', voiceId);
      } catch {
        // Ignore storage issues
      }
      if (speakingStoryId) {
        const currentStory = storiesCatalog.find((s) => s.id === speakingStoryId);
        if (currentStory) {
          startSpeakingStory(
            currentStory,
            speakingParagraphIdx ?? 0,
            voiceId,
            storySpeechRate,
            manualSystemVoiceUri
          );
        }
      }
    },
    [
      manualSystemVoiceUri,
      speakingParagraphIdx,
      speakingStoryId,
      startSpeakingStory,
      storiesCatalog,
      storySpeechRate,
    ]
  );

  const handleChangeStoryRate = useCallback(
    (nextRateRaw: number) => {
      const clamped = clampReadingRate(nextRateRaw);
      setStorySpeechRate(clamped);
      try {
        localStorage.setItem('be-ti-teo-story-rate', String(clamped));
      } catch {
        // Ignore storage issues
      }
      if (speakingStoryId) {
        const currentStory = storiesCatalog.find((s) => s.id === speakingStoryId);
        if (currentStory) {
          startSpeakingStory(
            currentStory,
            speakingParagraphIdx ?? 0,
            selectedVoiceId,
            clamped,
            manualSystemVoiceUri
          );
        }
      }
    },
    [
      manualSystemVoiceUri,
      selectedVoiceId,
      speakingParagraphIdx,
      speakingStoryId,
      startSpeakingStory,
      storiesCatalog,
    ]
  );

  const handlePreviewVoice = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    speechRunRef.current += 1;
    window.speechSynthesis.cancel();
    setSpeakingStoryId(null);
    setSpeakingParagraphIdx(null);

    const profile = getVoiceProfileById(selectedVoiceId);
    const sysVoice = pickSystemVoiceForProfile(
      profile,
      lang,
      availableSystemVoices,
      manualSystemVoiceUri
    );
    const { pitch, rate } = computeEffectiveSpeechParams(profile, storySpeechRate);
    const sampleText =
      lang === 'en'
        ? 'Hello little baby, Mommy and Daddy are reading a warm bedtime fairy tale for you.'
        : 'Bé yêu ơi, hôm nay bố mẹ kể cho con nghe một câu chuyện cổ tích thật dịu dàng nhé.';
    const utterance = new SpeechSynthesisUtterance(sampleText);
    utterance.lang = lang === 'en' ? 'en-US' : 'vi-VN';
    if (sysVoice) utterance.voice = sysVoice;
    utterance.pitch = pitch;
    utterance.rate = rate;
    window.speechSynthesis.speak(utterance);
  }, [availableSystemVoices, lang, manualSystemVoiceUri, selectedVoiceId, storySpeechRate]);

  const handleToggleSpeakStory = useCallback(
    (story: PrenatalStoryItem) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      if (speakingStoryId === story.id) {
        stopStorySpeech();
        return;
      }
      startSpeakingStory(
        story,
        0,
        selectedVoiceId,
        storySpeechRate,
        manualSystemVoiceUri
      );
    },
    [
      manualSystemVoiceUri,
      selectedVoiceId,
      speakingStoryId,
      startSpeakingStory,
      stopStorySpeech,
      storySpeechRate,
    ]
  );

  const storyCounts = useMemo(() => {
    return {
      short: storiesCatalog.filter((s) => s.lengthType === 'short').length,
      long: storiesCatalog.filter((s) => s.lengthType === 'long').length,
      vietnam: storiesCatalog.filter((s) => s.originGroup === 'vietnam').length,
      world: storiesCatalog.filter((s) => s.originGroup === 'world').length,
      bonding: storiesCatalog.filter((s) => s.originGroup === 'bonding').length,
    };
  }, [storiesCatalog]);

  const filteredStories = useMemo(() => {
    const q = storySearch.trim().toLowerCase();
    return storiesCatalog.filter((story) => {
      if (storyLengthFilter !== 'all' && story.lengthType !== storyLengthFilter) return false;
      if (storyOriginFilter !== 'all' && story.originGroup !== storyOriginFilter) return false;
      if (!q) return true;
      return (
        story.titleVi.toLowerCase().includes(q) ||
        story.titleEn.toLowerCase().includes(q) ||
        story.summaryVi.toLowerCase().includes(q) ||
        story.summaryEn.toLowerCase().includes(q) ||
        story.sourceLabelVi.toLowerCase().includes(q) ||
        story.sourceLabelEn.toLowerCase().includes(q) ||
        story.moralVi.toLowerCase().includes(q) ||
        story.moralEn.toLowerCase().includes(q)
      );
    });
  }, [storiesCatalog, storySearch, storyLengthFilter, storyOriginFilter]);

  const totalStoryPages = Math.max(1, Math.ceil(filteredStories.length / STORIES_PER_PAGE));
  const safeStoryPage = Math.min(storyPage, totalStoryPages);
  const paginatedStories = useMemo(() => {
    const start = (safeStoryPage - 1) * STORIES_PER_PAGE;
    return filteredStories.slice(start, start + STORIES_PER_PAGE);
  }, [filteredStories, safeStoryPage]);

  const handleChangeStoryPage = useCallback((nextPage: number) => {
    setStoryPage(nextPage);
    setExpandedStoryId(null);
    storyListTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const activeVoiceProfile = useMemo(() => getVoiceProfileById(selectedVoiceId), [selectedVoiceId]);
  const activeSpeechParams = useMemo(
    () => computeEffectiveSpeechParams(activeVoiceProfile, storySpeechRate),
    [activeVoiceProfile, storySpeechRate]
  );

  const filteredNutrition = useMemo(() => {
    const q = search.trim().toLowerCase();
    return NUTRITION_GUIDE.filter((raw) => {
      if (categoryFilter !== 'all' && raw.category !== categoryFilter) return false;
      if (statusFilter !== 'all' && raw.status !== statusFilter) return false;
      const item = localizeNutritionItem(raw, lang);
      if (!q) return true;
      return (
        raw.name.toLowerCase().includes(q) ||
        item.name.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.detail.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (raw.source?.toLowerCase().includes(q) ?? false) ||
        item.nutrients.some((n) => n.toLowerCase().includes(q))
      );
    }).map((raw) => localizeNutritionItem(raw, lang));
  }, [search, categoryFilter, statusFilter, lang]);

  const filteredInsurances = useMemo(() => {
    const q = benefitsSearch.trim().toLowerCase();
    return MATERNITY_INSURANCES.map((ins) => localizeInsurance(ins, lang)).filter((ins) =>
      !q
        ? true
        : [ins.title, ins.badge, ins.whoNeeds, ins.contributionRule, ins.importantNote, ...ins.benefits]
            .join(' ')
            .toLowerCase()
            .includes(q)
    );
  }, [benefitsSearch, lang]);

  const filteredVaccines = useMemo(() => {
    const q = benefitsSearch.trim().toLowerCase();
    return MATERNITY_VACCINES.map((vac) => localizeVaccine(vac, lang)).filter((vac) =>
      !q
        ? true
        : [vac.name, vac.timingLabel, vac.doses, vac.protection, vac.notes]
            .join(' ')
            .toLowerCase()
            .includes(q)
    );
  }, [benefitsSearch, lang]);

  const refreshHospitalRates = useCallback(async () => {
    setLoadingRates(true);
    try {
      const feed = await fetchLiveHospitalRates();
      if (feed) {
        setLiveRatesFeed(feed);
        setRatesSyncStatus('live');
      } else {
        setRatesSyncStatus('offline');
      }
    } catch {
      setRatesSyncStatus('offline');
    } finally {
      setLoadingRates(false);
    }
  }, []);

  useEffect(() => {
    if (subTab === 'hospitals' && ratesSyncStatus === 'idle') {
      refreshHospitalRates();
    }
  }, [subTab, ratesSyncStatus, refreshHospitalRates]);

  const mergedHospitals = useMemo(
    () => mergeHospitalPackagesWithLiveRates(HOSPITAL_MATERNITY_PACKAGES, liveRatesFeed),
    [liveRatesFeed]
  );

  const availableProvinces = useMemo(
    () => getProvincesForRegion(regionFilter, mergedHospitals),
    [regionFilter, mergedHospitals]
  );

  const filteredHospitals = useMemo(() => {
    const q = hospitalSearch.trim().toLowerCase();
    return mergedHospitals.filter((hosp) => {
      if (regionFilter !== 'all' && hosp.region !== regionFilter) return false;
      if (provinceFilter !== 'all' && hosp.province !== provinceFilter) return false;
      if (tierFilter !== 'all' && hosp.type !== tierFilter) return false;
      if (!q) return true;
      return [
        hosp.hospitalName,
        hosp.region,
        hosp.province,
        hosp.city,
        hosp.type,
        hosp.priceReference,
        hosp.priceBreakdown.normalBirth,
        hosp.priceBreakdown.cSection,
        hosp.priceBreakdown.extraServices,
        hosp.insuranceSupport,
        hosp.highlight,
        ...hosp.packages,
        ...hosp.includedItems,
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [mergedHospitals, hospitalSearch, regionFilter, provinceFilter, tierFilter]);

  const checkedBagCount = state.hospitalChecklist.filter((c) => c.checked).length;
  const bagProgress =
    state.hospitalChecklist.length > 0
      ? Math.round((checkedBagCount / state.hospitalChecklist.length) * 100)
      : 0;

  const handleAddBagItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemLabel.trim()) return;
    onAddChecklistItem({
      id: `bag-${Date.now()}`,
      label: newItemLabel.trim(),
      category: newItemCat,
      checked: false,
      isCustom: true,
    });
    setNewItemLabel('');
  };

  return (
    <div className="space-y-4 pb-4">
      <div className="grid grid-cols-3 gap-1.5 p-1.5 bg-[#F5E9E4] rounded-2xl">
        <button
          type="button"
          onClick={() => setSubTab('nutrition')}
          className={`py-1.5 px-1 rounded-xl text-[10px] font-bold flex flex-col items-center justify-center gap-0.5 cursor-pointer transition whitespace-nowrap ${
            subTab === 'nutrition' ? 'bg-white text-[#D65D76] shadow-xs' : 'text-[#6E5C63]'
          }`}
        >
          <Apple className="w-3.5 h-3.5 shrink-0" />
          <span>{tabLabels.nutrition}</span>
        </button>
        <button
          type="button"
          onClick={() => setSubTab('qa')}
          className={`py-1.5 px-1 rounded-xl text-[10px] font-bold flex flex-col items-center justify-center gap-0.5 cursor-pointer transition whitespace-nowrap ${
            subTab === 'qa' ? 'bg-white text-[#D65D76] shadow-xs' : 'text-[#6E5C63]'
          }`}
        >
          <HelpCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{tabLabels.qa}</span>
        </button>
        <button
          type="button"
          onClick={() => setSubTab('prenatal')}
          className={`py-1.5 px-1 rounded-xl text-[10px] font-bold flex flex-col items-center justify-center gap-0.5 cursor-pointer transition whitespace-nowrap ${
            subTab === 'prenatal' ? 'bg-white text-[#D65D76] shadow-xs' : 'text-[#6E5C63]'
          }`}
        >
          <Music className="w-3.5 h-3.5 shrink-0" />
          <span>{tabLabels.prenatal}</span>
        </button>
        <button
          type="button"
          onClick={() => setSubTab('benefits')}
          className={`py-1.5 px-1 rounded-xl text-[10px] font-bold flex flex-col items-center justify-center gap-0.5 cursor-pointer transition whitespace-nowrap ${
            subTab === 'benefits' ? 'bg-white text-[#D65D76] shadow-xs' : 'text-[#6E5C63]'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
          <span>{tabLabels.benefits}</span>
        </button>
        <button
          type="button"
          onClick={() => setSubTab('hospitals')}
          className={`py-1.5 px-1 rounded-xl text-[10px] font-bold flex flex-col items-center justify-center gap-0.5 cursor-pointer transition whitespace-nowrap ${
            subTab === 'hospitals' ? 'bg-white text-[#D65D76] shadow-xs' : 'text-[#6E5C63]'
          }`}
        >
          <Hospital className="w-3.5 h-3.5 shrink-0" />
          <span>{tabLabels.hospitals}</span>
        </button>
        <button
          type="button"
          onClick={() => setSubTab('bag')}
          className={`py-1.5 px-1 rounded-xl text-[10px] font-bold flex flex-col items-center justify-center gap-0.5 cursor-pointer transition whitespace-nowrap ${
            subTab === 'bag' ? 'bg-white text-[#D65D76] shadow-xs' : 'text-[#6E5C63]'
          }`}
        >
          <Luggage className="w-3.5 h-3.5 shrink-0" />
          <span>{tabLabels.bag}</span>
        </button>
      </div>

      {subTab === 'qa' && (
        <div className="space-y-4">
          {/* A-Z Medical Q&A */}
          <section className="space-y-3">
            <div className="bg-gradient-to-r from-[#FDF0F3] to-[#EEF5FA] rounded-3xl p-4 border border-[#F3E4E0]">
              <h3 className="text-sm font-bold text-[#3D3136] flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4 text-[#D65D76]" />
                {tr(
                  `Hỏi đáp Y khoa A–Z (${PREGNANCY_QA_ITEMS.length} chủ đề)`,
                  `Pregnancy Q&A & Symptoms A–Z (${PREGNANCY_QA_ITEMS.length})`
                )}
              </h3>
              <p className="text-xs text-[#6E5C63] mt-1">
                {tr(
                  'Tổng hợp giải đáp từ Bộ Y tế VN, BV Từ Dũ, Phụ sản TW/HN, WHO, ACOG, RCOG, NHS, CDC & Mayo Clinic.',
                  'Evidence-based answers from WHO, ACOG, RCOG, NHS, CDC, Mayo Clinic & Vietnam OB/GYN hospitals.'
                )}
              </p>
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-[#9A878E] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={qaSearch}
                onChange={(e) => setQaSearch(e.target.value)}
                placeholder={tr(
                  'Tìm: đi máy bay, đau bẹn, nằm ngửa, nhuộm tóc, gò giả...',
                  'Search: flying, round ligament, sleeping on back, hair dye...'
                )}
                className="w-full pl-9 pr-4 py-2.5 rounded-2xl border border-[#EFE0DC] bg-white text-xs"
              />
            </div>

            <div className="flex gap-1.5 flex-wrap">
              {(
                [
                  { id: 'all', label: tr('Tất cả', 'All') },
                  { id: 'safe', label: tr('An toàn', 'Safe') },
                  { id: 'caution', label: tr('Cẩn trọng', 'Caution') },
                  { id: 'avoid', label: tr('Cần tránh', 'Avoid') },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setQaSafetyFilter(f.id)}
                  className={`px-3 py-1 rounded-full text-[11px] font-bold cursor-pointer transition ${
                    qaSafetyFilter === f.id
                      ? 'bg-[#E87A90] text-white'
                      : 'bg-white text-[#6E5C63] border border-[#EFE0DC]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="space-y-2.5">
              {PREGNANCY_QA_ITEMS.filter((item) => {
                if (qaSafetyFilter !== 'all' && item.safety !== qaSafetyFilter) return false;
                const q = qaSearch.trim().toLowerCase();
                if (!q) return true;
                return [item.questionVi, item.questionEn, item.answerVi, item.answerEn, item.source]
                  .join(' ')
                  .toLowerCase()
                  .includes(q);
              }).map((item) => {
                const badge =
                  item.safety === 'safe'
                    ? { label: tr('An toàn', 'Safe'), cls: 'bg-[#E8F5EE] text-[#3F7A61]' }
                    : item.safety === 'caution'
                      ? { label: tr('Cẩn trọng', 'Caution'), cls: 'bg-[#FFF3E0] text-[#AD6B24]' }
                      : { label: tr('Cần tránh', 'Avoid'), cls: 'bg-[#FDECEC] text-[#BA3E3E]' };
                return (
                  <div
                    key={item.id}
                    className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-xs font-bold text-[#3D3136] leading-snug">
                        {lang === 'en' ? item.questionEn : item.questionVi}
                      </h4>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${badge.cls}`}>
                        {badge.label}
                      </span>
                    </div>
                    <p className="text-xs text-[#5D4B52] leading-relaxed">
                      {lang === 'en' ? item.answerEn : item.answerVi}
                    </p>
                    <p className="text-[10px] text-[#8A777D] font-semibold">
                      {tr('Nguồn tham khảo:', 'Source:')} {item.source}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Baby Name Suggestions (compact layout) */}
          <section className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <Sparkles className="w-4 h-4 text-[#E87A90] shrink-0" />
                <h3 className="text-sm font-bold text-[#3D3136] truncate">
                  {tr('Đặt tên cho bé', 'Baby Name Explorer')}
                </h3>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-[#FAF6F4] text-[#7A686E] shrink-0">
                  {filteredNames.length}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowFavoritesOnly((v) => !v)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer shrink-0 transition ${
                  showFavoritesOnly
                    ? 'bg-[#E87A90] text-white'
                    : 'bg-[#FDF0F3] text-[#D65D76]'
                }`}
              >
                {(state.favoriteBabyNames ?? []).length} ♥
              </button>
            </div>

            <div className="grid grid-cols-12 gap-1.5">
              <input
                type="text"
                value={nameSurname}
                onChange={(e) => setNameSurname(e.target.value)}
                placeholder={tr('Họ bé (VD: Nguyễn)', 'Surname')}
                className="col-span-5 px-2.5 py-2 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs font-semibold"
              />
              <div className="col-span-7 relative">
                <Search className="w-3.5 h-3.5 text-[#9A878E] absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={nameSearch}
                  onChange={(e) => setNameSearch(e.target.value)}
                  placeholder={tr('Tìm tên, ý nghĩa...', 'Search name...')}
                  className="w-full pl-8 pr-2.5 py-2 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs"
                />
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <div className="flex-1 grid grid-cols-4 bg-[#FAF6F4] p-0.5 rounded-xl">
                {(
                  [
                    { id: 'all', label: tr('Tất cả', 'All') },
                    { id: 'girl', label: tr('Gái', 'Girl') },
                    { id: 'boy', label: tr('Trai', 'Boy') },
                    { id: 'nickname', label: tr('Ở nhà', 'Home') },
                  ] as const
                ).map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setNameGenderFilter(g.id)}
                    className={`py-1.5 rounded-lg text-[11px] font-bold cursor-pointer transition text-center ${
                      nameGenderFilter === g.id
                        ? 'bg-[#7BAE9B] text-white shadow-2xs'
                        : 'text-[#6E5C63]'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
              <select
                aria-label={tr('Lọc theo ngũ hành', 'Filter by element')}
                value={nameElementFilter}
                onChange={(e) => setNameElementFilter(e.target.value as 'all' | NameElement)}
                className="shrink-0 px-2 py-1.5 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-[11px] font-bold text-[#5D4B52] cursor-pointer"
              >
                <option value="all">{tr('Ngũ hành', 'Element')}</option>
                {BABY_NAME_ELEMENTS.map((el) => (
                  <option key={el.id} value={el.id}>
                    {tr(`Mệnh ${el.vi}`, el.en)}
                  </option>
                ))}
              </select>
            </div>

            {visibleNames.length === 0 ? (
              <p className="text-xs text-[#8A777D] text-center py-4 bg-[#FFFBF9] rounded-2xl border border-[#F3E4E0]">
                {tr('Không tìm thấy tên phù hợp.', 'No matching names found.')}
              </p>
            ) : (
              <div className="divide-y divide-[#F5EAE6] rounded-2xl border border-[#EFE0DC] bg-[#FFFDFC] overflow-hidden">
                {visibleNames.map((item) => {
                  const fav = (state.favoriteBabyNames ?? []).includes(item.name);
                  const fullName =
                    nameSurname.trim() && item.gender !== 'nickname'
                      ? `${nameSurname.trim()} ${item.name}`
                      : item.name;
                  const elLabel =
                    lang === 'en'
                      ? BABY_NAME_ELEMENTS.find((e) => e.id === item.element)?.en ?? 'General'
                      : item.element;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => onToggleFavoriteName?.(item.name)}
                      className={`w-full px-3 py-2.5 text-left transition cursor-pointer flex items-center justify-between gap-2.5 ${
                        fav ? 'bg-[#FDF0F3]/80' : 'hover:bg-[#FFF7F5]'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-xs font-bold text-[#3D3136]">
                            {fullName}
                          </span>
                          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-[#EFF7F3] text-[#3F7A61]">
                            {elLabel}
                          </span>
                          <span className="text-[10px] text-[#8A777D]">
                            · {lang === 'en' ? item.styleEn : item.styleVi}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#6E5C63] mt-0.5 leading-snug">
                          {lang === 'en' ? item.meaningEn : item.meaningVi}
                        </p>
                      </div>
                      <Heart
                        className={`w-4 h-4 shrink-0 ${
                          fav ? 'fill-[#E87A90] text-[#E87A90]' : 'text-[#C7B3BA]'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            )}

            {!nameSearch.trim() && !showFavoritesOnly && filteredNames.length > 6 && (
              <button
                type="button"
                onClick={() => setShowAllNames((v) => !v)}
                className="w-full py-2 rounded-xl bg-[#FAF6F4] hover:bg-[#F3E9E6] text-[11px] font-bold text-[#6E5C63] flex items-center justify-center gap-1 cursor-pointer transition"
              >
                {showAllNames ? (
                  <>
                    <ChevronUp className="w-3.5 h-3.5" />
                    {tr('Thu gọn danh sách', 'Show less')}
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-3.5 h-3.5" />
                    {tr(
                      `Xem thêm ${filteredNames.length - 6} tên khác`,
                      `Show ${filteredNames.length - 6} more names`
                    )}
                  </>
                )}
              </button>
            )}
          </section>
        </div>
      )}

      {subTab === 'prenatal' && (
        <div className="space-y-3">
          <div className="bg-gradient-to-r from-[#FDF0F3] via-[#F7F1FA] to-[#EFF7F3] rounded-3xl p-4 border border-[#F3E4E0]">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-[#3D3136] flex items-center gap-1.5">
                  <Music className="w-4 h-4 text-[#E87A90]" />
                  {tr(
                    'Thai giáo khoa học, Kho nhạc & Kho truyện',
                    'Prenatal Bonding, Music & Story Library'
                  )}
                </h3>
                <p className="text-xs text-[#6E5C63] mt-1">
                  {tr(
                    'Nguồn chính thống từ WHO, UNICEF, ACOG, AAP, RCOG, NHS & kho truyện cổ tích Việt Nam - Thế giới chọn lọc cho mẹ đọc cùng bé.',
                    'Official guidance from WHO, UNICEF, ACOG, AAP, RCOG, NHS plus curated Vietnamese & World fairy tales to read to your baby.'
                  )}
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-white text-[#D65D76] text-[10px] font-bold border border-[#F3E4E0] shrink-0">
                {tr(`Tuần ${currentWeek}`, `Week ${currentWeek}`)}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-1.5 mt-3 bg-white/80 p-1 rounded-2xl border border-[#F3E4E0]">
              <button
                type="button"
                onClick={() => setPrenatalView('guides')}
                className={`py-1.5 px-1.5 rounded-xl text-[11px] font-bold cursor-pointer transition ${
                  prenatalView === 'guides'
                    ? 'bg-[#E87A90] text-white shadow-2xs'
                    : 'text-[#6E5C63]'
                }`}
              >
                {tr(
                  `Hướng dẫn (${PRENATAL_EDUCATION_ITEMS.length})`,
                  `Guides (${PRENATAL_EDUCATION_ITEMS.length})`
                )}
              </button>
              <button
                type="button"
                onClick={() => setPrenatalView('music')}
                className={`py-1.5 px-1.5 rounded-xl text-[11px] font-bold cursor-pointer transition flex items-center justify-center gap-1 ${
                  prenatalView === 'music'
                    ? 'bg-[#7BAE9B] text-white shadow-2xs'
                    : 'text-[#6E5C63]'
                }`}
              >
                <Disc3 className={`w-3.5 h-3.5 shrink-0 ${activeTrack ? 'animate-spin' : ''}`} />
                <span className="truncate">
                  {tr(
                    `Kho nhạc (${PRENATAL_MUSIC_TRACKS.length})`,
                    `Music (${PRENATAL_MUSIC_TRACKS.length})`
                  )}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setPrenatalView('stories')}
                className={`py-1.5 px-1.5 rounded-xl text-[11px] font-bold cursor-pointer transition flex items-center justify-center gap-1 ${
                  prenatalView === 'stories'
                    ? 'bg-[#C48B5C] text-white shadow-2xs'
                    : 'text-[#6E5C63]'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">
                  {tr(
                    `Kho truyện (${storiesCatalog.length || PRENATAL_STORIES_TOTAL_COUNT})`,
                    `Stories (${storiesCatalog.length || PRENATAL_STORIES_TOTAL_COUNT})`
                  )}
                </span>
              </button>
            </div>
          </div>

          {/* Active Player Bar: YouTube Embed OR Free Wikimedia MP3 / Offline Audio */}
          <div
            className={`bg-[#EFF7F3] border border-[#CBE5D8] rounded-3xl p-3.5 space-y-2.5 ${
              activeTrack ? 'block' : 'hidden'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0 flex items-center gap-2">
                <Disc3 className="w-4 h-4 text-[#3F7A61] animate-spin shrink-0" />
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-[#2F5F4B] truncate">
                    {tr('Đang phát:', 'Now playing:')}{' '}
                    {activeTrack ? (lang === 'en' ? activeTrack.titleEn : activeTrack.titleVi) : ''}
                  </p>
                  <p className="text-[10px] text-[#4E7A68]">
                    {playerMode === 'youtube'
                      ? tr('YouTube chọn lọc (rút gọn)', 'Curated YouTube')
                      : `${activeTrack?.audioProvider ?? 'Archive.org'} MP3 · ${tr(
                          'Không quảng cáo',
                          'Ad-free'
                        )}`}{' '}
                    ·{' '}
                    {musicTimerMin > 0
                      ? tr(`Tự tắt sau ${musicTimerMin} phút`, `Auto-stop ${musicTimerMin}m`)
                      : tr('Phát liên tục', 'Continuous')}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handleNextTrack}
                  className="px-2 py-1 rounded-xl bg-white border border-[#CBE5D8] text-[#2F5F4B] text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                >
                  <SkipForward className="w-3 h-3" />
                  {tr('Tiếp', 'Next')}
                </button>
                <button
                  type="button"
                  onClick={handleStopMusic}
                  className="px-2.5 py-1 rounded-xl bg-white border border-[#CBE5D8] text-[#2F5F4B] text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                >
                  <Square className="w-3 h-3 fill-current" />
                  {tr('Dừng', 'Stop')}
                </button>
              </div>
            </div>

            {activeTrack && playerMode === 'youtube' && (
              <div className="space-y-2">
                <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black border border-[#CBE5D8]">
                  <iframe
                    key={activeTrack.youtubeId}
                    src={`https://www.youtube-nocookie.com/embed/${activeTrack.youtubeId}?autoplay=1&rel=0&modestbranding=1&iv_load_policy=3&playsinline=1`}
                    title={lang === 'en' ? activeTrack.titleEn : activeTrack.titleVi}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={() => playTrackNow(activeTrack, 'audio')}
                    className="px-2.5 py-1 rounded-xl bg-white border border-[#CBE5D8] text-[#2F5F4B] text-[11px] font-bold cursor-pointer"
                  >
                    {tr('Nghe bản MP3 không quảng cáo', 'Switch to Ad-Free MP3')}
                  </button>
                  <a
                    href={`https://www.youtube.com/watch?v=${activeTrack.youtubeId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#FEECEC] text-[#C4302B] text-[11px] font-bold"
                  >
                    <ExternalLink className="w-3 h-3" />
                    {tr('Mở trên YouTube', 'Open on YouTube')}
                  </a>
                </div>
              </div>
            )}

            <div className={playerMode === 'audio' ? 'space-y-1.5' : 'hidden'}>
              <audio
                ref={audioRef}
                controls
                loop
                preload="auto"
                onError={handleAudioFallbackOrError}
                className="w-full h-9 rounded-xl"
              />
              {activeTrack && (
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => playTrackNow(activeTrack, 'youtube')}
                    className="px-2.5 py-1 rounded-xl bg-[#FEECEC] text-[#C4302B] text-[11px] font-bold cursor-pointer"
                  >
                    {tr('Phát qua YouTube', 'Play via YouTube')}
                  </button>
                  <a
                    href={`https://www.youtube.com/watch?v=${activeTrack.youtubeId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-[#2F5F4B] underline"
                  >
                    <ExternalLink className="w-3 h-3" />
                    {tr('Mở link YouTube', 'YouTube Link')}
                  </a>
                </div>
              )}
            </div>
          </div>

          {prenatalView === 'music' ? (
            <div className="space-y-3">
              {/* Volume & Auto-stop Safety Controls */}
              <section className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#3D3136] flex items-center gap-1.5">
                    <Volume2 className="w-4 h-4 text-[#7BAE9B]" />
                    {tr(
                      'Nguồn thu thật: Archive.org · Incompetech · Wikimedia · YouTube',
                      'Real Recordings: Archive.org · Incompetech · Wikimedia · YouTube'
                    )}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#E8F5EE] text-[#3F7A61] shrink-0">
                    {tr('Vào thẳng nhạc', 'No ads MP3')}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-1.5 bg-[#FAF6F4] p-1 rounded-2xl">
                  <button
                    type="button"
                    onClick={() => {
                      setPlayerMode('audio');
                      if (activeTrack) playTrackNow(activeTrack, 'audio');
                    }}
                    className={`py-1.5 rounded-xl text-[11px] font-bold cursor-pointer transition ${
                      playerMode === 'audio'
                        ? 'bg-[#7BAE9B] text-white shadow-2xs'
                        : 'text-[#6E5C63]'
                    }`}
                  >
                    {tr('MP3 Không quảng cáo', 'Ad-Free Real MP3')}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPlayerMode('youtube');
                      if (activeTrack) playTrackNow(activeTrack, 'youtube');
                    }}
                    className={`py-1.5 rounded-xl text-[11px] font-bold cursor-pointer transition ${
                      playerMode === 'youtube'
                        ? 'bg-[#E87A90] text-white shadow-2xs'
                        : 'text-[#6E5C63]'
                    }`}
                  >
                    {tr('YouTube nhúng (Sạch)', 'Clean YouTube Embed')}
                  </button>
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="text-[11px] text-[#6E5C63] shrink-0">
                    {tr('Âm lượng:', 'Volume:')}
                  </span>
                  <input
                    type="range"
                    min={0.1}
                    max={1}
                    step={0.05}
                    value={musicVolume}
                    onChange={(e) => handleMusicVolumeChange(Number(e.target.value))}
                    className="flex-1 accent-[#7BAE9B] cursor-pointer"
                  />
                  <span className="text-[11px] font-bold text-[#3D3136] w-9 text-right">
                    {Math.round(musicVolume * 100)}%
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-[11px] text-[#6E5C63]">
                    {tr('Hẹn giờ tắt:', 'Sleep timer:')}
                  </span>
                  <div className="flex gap-1.5">
                    {[
                      { min: 5, label: tr('5 phút', '5m') },
                      { min: 10, label: tr('10 phút', '10m') },
                      { min: 15, label: tr('15 phút', '15m') },
                      { min: 0, label: tr('Không hẹn', 'Off') },
                    ].map((opt) => (
                      <button
                        key={opt.min}
                        type="button"
                        onClick={() => setMusicTimerMin(opt.min)}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold cursor-pointer transition ${
                          musicTimerMin === opt.min
                            ? 'bg-[#7BAE9B] text-white'
                            : 'bg-[#FAF6F4] text-[#6E5C63]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <p className="text-[10px] text-[#8A777D] leading-snug">
                  {tr(
                    'Lưu ý y khoa (BV Từ Dũ / AAP): Phát bằng loa ngoài cách bụng 20–30 cm ở mức êm dịu; không áp tai nghe sát bụng mẹ.',
                    'Safety tip (AAP): Play via external speaker 20–30 cm from belly at low volume; avoid headphones directly on skin.'
                  )}
                </p>

                {audioError && (
                  <p className="text-[11px] font-semibold text-[#BA3E3E]">{audioError}</p>
                )}
              </section>

              {/* Music Search & Genre Tabs */}
              <div className="space-y-2">
                <div className="bg-white rounded-2xl p-3.5 border border-[#EFE2D3] space-y-3 shadow-2xs">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div>
                    <h4 className="text-xs font-bold text-[#3D3136] flex items-center gap-1.5">
                      <Volume2 className="w-4 h-4 text-[#E87A90]" />
                      {tr(
                        `Bộ giọng đọc tách riêng (${STORY_VOICE_PROFILES.length} giọng) & Tốc độ`,
                        `Separated Voice Profiles (${STORY_VOICE_PROFILES.length}) & Speed`
                      )}
                    </h4>
                    <p className="text-[10px] text-[#7A686E] mt-0.5">
                      {tr(
                        'Chia rõ giọng vùng miền Bắc · Trung · Nam (Nam/Nữ chuẩn) và giọng theo phong cách Sôi nổi · Trầm ấm · Chừng mực.',
                        'Separated into Regional Vietnamese (North/Central/South Male & Female) and Style/Mood presets.'
                      )}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handlePreviewVoice}
                    className="px-2.5 py-1.5 rounded-xl bg-[#FDF0F3] hover:bg-[#FCE1E8] text-[#D65D76] text-[11px] font-bold cursor-pointer inline-flex items-center gap-1 shrink-0"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    {tr('Đọc thử giọng này', 'Test selected voice')}
                  </button>
                </div>

                <div className="flex gap-1.5 flex-wrap">
                  {(
                    [
                      { id: 'all', label: tr(`Tất cả (${STORY_VOICE_PROFILES.length})`, `All (${STORY_VOICE_PROFILES.length})`) },
                      {
                        id: 'regional',
                        label: tr(
                          `Vùng miền Bắc · Trung · Nam (${REGIONAL_VOICE_PROFILES.length})`,
                          `Regional (${REGIONAL_VOICE_PROFILES.length})`
                        ),
                      },
                      {
                        id: 'style',
                        label: tr(
                          `Phong cách & Cảm xúc (${STYLE_VOICE_PROFILES.length})`,
                          `Style & Mood (${STYLE_VOICE_PROFILES.length})`
                        ),
                      },
                    ] as const
                  ).map((grp) => (
                    <button
                      key={grp.id}
                      type="button"
                      onClick={() => setVoiceGroupTab(grp.id)}
                      className={`px-2.5 py-1 rounded-xl text-[11px] font-bold cursor-pointer transition ${
                        voiceGroupTab === grp.id
                          ? 'bg-[#3D3136] text-white'
                          : 'bg-[#FAF6F4] text-[#6E5C63] border border-[#EFE2D3]'
                      }`}
                    >
                      {grp.label}
                    </button>
                  ))}
                </div>

                {(voiceGroupTab === 'all' || voiceGroupTab === 'regional') && (
                  <div className="space-y-1.5">
                    <p className="text-[11px] font-bold text-[#9D683D]">
                      {tr(
                        '1. Giọng vùng miền tiếng Việt (Nam & Nữ · Bắc, Trung, Nam chuẩn phổ thông)',
                        '1. Regional Vietnamese Voices (North · Central · South, Male & Female)'
                      )}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {REGIONAL_VOICE_PROFILES.map((voice) => {
                        const selected = activeVoiceProfile.id === voice.id;
                        return (
                          <button
                            key={voice.id}
                            type="button"
                            onClick={() => handleSelectStoryVoice(voice.id)}
                            className={`text-left p-2.5 rounded-xl border cursor-pointer transition space-y-1 ${
                              selected
                                ? 'bg-[#FDF0F3] border-[#E87A90] shadow-2xs'
                                : 'bg-[#FAF6F4] border-[#EFE2D3] hover:bg-white'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-1.5">
                              <span
                                className={`text-[11px] font-bold ${
                                  selected ? 'text-[#9E354D]' : 'text-[#3D3136]'
                                }`}
                              >
                                {lang === 'en' ? voice.nameEn : voice.nameVi}
                              </span>
                              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-white text-[#6E5C63] border border-[#EFE2D3] shrink-0">
                                {lang === 'en' ? voice.regionEn : voice.regionVi} ·{' '}
                                {lang === 'en' ? voice.genderLabelEn : voice.genderLabelVi}
                              </span>
                            </div>
                            <p className="text-[10px] font-semibold text-[#C48B5C]">
                              {lang === 'en' ? voice.styleTagEn : voice.styleTagVi} ·{' '}
                              {lang === 'en' ? voice.bestForEn : voice.bestForVi}
                            </p>
                            <p className="text-[10px] text-[#6E5C63] leading-snug">
                              {lang === 'en' ? voice.descEn : voice.descVi}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {(voiceGroupTab === 'all' || voiceGroupTab === 'style') && (
                  <div className="space-y-1.5">
                    <p className="text-[11px] font-bold text-[#4E8570]">
                      {tr(
                        '2. Giọng theo phong cách & cảm xúc (Sôi nổi · Trầm ấm Podcast · Chừng mực · Ru êm)',
                        '2. Style & Emotion Voices (Energetic · Deep Podcast · Measured · Bedtime)'
                      )}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {STYLE_VOICE_PROFILES.map((voice) => {
                        const selected = activeVoiceProfile.id === voice.id;
                        return (
                          <button
                            key={voice.id}
                            type="button"
                            onClick={() => handleSelectStoryVoice(voice.id)}
                            className={`text-left p-2.5 rounded-xl border cursor-pointer transition space-y-1 ${
                              selected
                                ? 'bg-[#EFF7F3] border-[#7BAE9B] shadow-2xs'
                                : 'bg-[#FAF6F4] border-[#EFE2D3] hover:bg-white'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-1.5">
                              <span
                                className={`text-[11px] font-bold ${
                                  selected ? 'text-[#2F5F4B]' : 'text-[#3D3136]'
                                }`}
                              >
                                {lang === 'en' ? voice.nameEn : voice.nameVi}
                              </span>
                              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-white text-[#4E8570] border border-[#CBE5D8] shrink-0">
                                {lang === 'en' ? voice.genderLabelEn : voice.genderLabelVi}
                              </span>
                            </div>
                            <p className="text-[10px] font-semibold text-[#4E8570]">
                              {lang === 'en' ? voice.styleTagEn : voice.styleTagVi} ·{' '}
                              {lang === 'en' ? voice.bestForEn : voice.bestForVi}
                            </p>
                            <p className="text-[10px] text-[#6E5C63] leading-snug">
                              {lang === 'en' ? voice.descEn : voice.descVi}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="bg-[#FFF9F2] rounded-xl px-3 py-2 border border-[#F0DCC5] space-y-0.5">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="text-[11px] font-bold text-[#9D683D]">
                      {tr('Đặc điểm giọng đang chọn:', 'Active Voice Profile:')}{' '}
                      {lang === 'en' ? activeVoiceProfile.nameEn : activeVoiceProfile.nameVi}
                    </span>
                    <span className="text-[10px] font-semibold text-[#7A6355]">
                      {tr(
                        `Cao độ ${activeSpeechParams.pitch.toFixed(2)} · Nhịp ${activeSpeechParams.rate.toFixed(2)}x · Nghỉ đoạn ${activeVoiceProfile.pauseMs}ms`,
                        `Pitch ${activeSpeechParams.pitch.toFixed(2)} · Pace ${activeSpeechParams.rate.toFixed(2)}x · Pause ${activeVoiceProfile.pauseMs}ms`
                      )}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#5D4B52] leading-snug">
                    {lang === 'en' ? activeVoiceProfile.descEn : activeVoiceProfile.descVi}
                  </p>
                </div>

                <div className="space-y-1.5 pt-0.5">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-[#5D4B52]">
                    <span>{tr('Tốc độ đọc:', 'Reading speed:')}</span>
                    <span className="text-[#C48B5C] font-bold">{storySpeechRate.toFixed(2)}x</span>
                  </div>
                  <input
                    type="range"
                    min={0.6}
                    max={1.5}
                    step={0.05}
                    value={storySpeechRate}
                    onChange={(e) => handleChangeStoryRate(Number(e.target.value))}
                    aria-label={tr('Điều chỉnh tốc độ đọc', 'Adjust reading speed')}
                    className="w-full accent-[#E87A90] cursor-pointer"
                  />
                  <div className="flex flex-wrap gap-1">
                    {STORY_SPEED_PRESETS.map((preset) => (
                      <button
                        key={preset.value}
                        type="button"
                        onClick={() => handleChangeStoryRate(preset.value)}
                        className={`px-2 py-0.5 rounded-lg text-[10px] font-bold cursor-pointer transition ${
                          Math.abs(storySpeechRate - preset.value) < 0.03
                            ? 'bg-[#C48B5C] text-white'
                            : 'bg-[#FAF6F4] text-[#6E5C63] border border-[#EFE2D3]'
                        }`}
                      >
                        {lang === 'en' ? preset.labelEn : preset.labelVi}
                      </button>
                    ))}
                  </div>
                </div>

                {availableSystemVoices.length > 0 && (
                  <div className="flex items-center gap-2 pt-0.5">
                    <label className="text-[10px] font-semibold text-[#7A686E] shrink-0">
                      {tr('Giọng thiết bị:', 'Device TTS:')}
                    </label>
                    <select
                      value={manualSystemVoiceUri}
                      onChange={(e) => {
                        const uri = e.target.value;
                        setManualSystemVoiceUri(uri);
                        if (speakingStoryId) {
                          const currentStory = storiesCatalog.find((s) => s.id === speakingStoryId);
                          if (currentStory) {
                            startSpeakingStory(
                              currentStory,
                              speakingParagraphIdx ?? 0,
                              selectedVoiceId,
                              storySpeechRate,
                              uri
                            );
                          }
                        }
                      }}
                      className="flex-1 min-w-0 px-2 py-1 rounded-xl border border-[#EFE2D3] bg-[#FAF6F4] text-[10px] text-[#3D3136]"
                    >
                      <option value="auto">
                        {tr(
                          `Tự động khớp theo ${STORY_VOICE_PROFILES.length} giọng đọc trên`,
                          `Auto match across ${STORY_VOICE_PROFILES.length} separated voices`
                        )}
                      </option>
                      {availableSystemVoices.map((v) => (
                        <option key={v.voiceURI} value={v.voiceURI}>
                          {v.name} ({v.lang})
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <div className="relative">
                  <Search className="w-4 h-4 text-[#9A878E] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={musicSearch}
                    onChange={(e) => setMusicSearch(e.target.value)}
                    placeholder={tr(
                      'Tìm: ru con, Mozart, Violin, Vivaldi, Bach, Quan họ...',
                      'Search: lullaby, Mozart, Violin, Vivaldi, Bach...'
                    )}
                    className="w-full pl-9 pr-4 py-2.5 rounded-2xl border border-[#EFE0DC] bg-white text-xs"
                  />
                </div>

                <div className="flex gap-1.5 overflow-x-auto pb-0.5">
                  {(
                    [
                      { id: 'all', label: tr(`Tất cả (${PRENATAL_MUSIC_TRACKS.length})`, `All (${PRENATAL_MUSIC_TRACKS.length})`) },
                      {
                        id: 'folk',
                        label: tr(
                          `Dân ca Ru con (${PRENATAL_MUSIC_TRACKS.filter((t) => t.genre === 'folk').length})`,
                          `Folk (${PRENATAL_MUSIC_TRACKS.filter((t) => t.genre === 'folk').length})`
                        ),
                      },
                      {
                        id: 'mozart',
                        label: `Mozart (${PRENATAL_MUSIC_TRACKS.filter((t) => t.genre === 'mozart').length})`,
                      },
                      {
                        id: 'violin',
                        label: `Violin (${PRENATAL_MUSIC_TRACKS.filter((t) => t.genre === 'violin').length})`,
                      },
                      {
                        id: 'relax',
                        label: tr(
                          `Thư giãn & Ru (${PRENATAL_MUSIC_TRACKS.filter((t) => t.genre === 'relax').length})`,
                          `Calm & Nature (${PRENATAL_MUSIC_TRACKS.filter((t) => t.genre === 'relax').length})`
                        ),
                      },
                    ] as const
                  ).map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setMusicGenreFilter(g.id)}
                      className={`px-3 py-1.5 rounded-full text-[11px] font-bold whitespace-nowrap cursor-pointer transition ${
                        musicGenreFilter === g.id
                          ? 'bg-[#7BAE9B] text-white'
                          : 'bg-white text-[#6E5C63] border border-[#EFE0DC]'
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Built-in Music Tracks */}
              <div className="space-y-2">
                {filteredMusicTracks.length === 0 ? (
                  <p className="text-xs text-[#8A777D] text-center py-4 bg-white rounded-3xl border border-[#F3E4E0]">
                    {tr('Không tìm thấy bản nhạc phù hợp.', 'No matching tracks found.')}
                  </p>
                ) : (
                  filteredMusicTracks.map((track) => {
                    const isPlaying = playingTrackId === track.id;
                    return (
                      <div
                        key={track.id}
                        className={`rounded-3xl p-3.5 border transition flex items-center justify-between gap-3 ${
                          isPlaying
                            ? 'bg-[#EFF7F3] border-[#7BAE9B] shadow-xs'
                            : 'bg-white border-[#F3E4E0] shadow-xs'
                        }`}
                      >
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FDF0F3] text-[#D65D76]">
                              {lang === 'en' ? track.categoryEn : track.categoryVi}
                            </span>
                            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#EEF5FA] text-[#3A6D8C]">
                              {lang === 'en' ? track.instrumentEn : track.instrumentVi}
                            </span>
                            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#FAF6F4] text-[#6E5C63]">
                              {track.bpmLabel}
                            </span>
                            <span className="text-[10px] text-[#7A686E]">
                              {lang === 'en' ? track.recommendedTimeEn : track.recommendedTimeVi}
                            </span>
                          </div>
                          <h4 className="text-xs font-bold text-[#3D3136]">
                            {lang === 'en' ? track.titleEn : track.titleVi}
                          </h4>
                          <p className="text-[11px] text-[#5D4B52] leading-snug">
                            {lang === 'en' ? track.benefitEn : track.benefitVi}
                          </p>
                          <p className="text-[10px] text-[#8A777D] font-semibold">
                            {tr('Tham khảo:', 'Ref:')} {track.source}
                          </p>
                        </div>
                        <div className="flex flex-col gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleToggleTrack(track, 'youtube')}
                            aria-label={tr('Phát YouTube', 'Play YouTube')}
                            className={`px-2.5 py-1.5 rounded-xl text-[10px] font-bold flex items-center justify-center gap-1 cursor-pointer transition ${
                              isPlaying && playerMode === 'youtube'
                                ? 'bg-[#C4302B] text-white'
                                : 'bg-[#FEECEC] text-[#C4302B] hover:bg-[#FAD4D2]'
                            }`}
                          >
                            {isPlaying && playerMode === 'youtube' ? (
                              <Pause className="w-3 h-3 fill-current" />
                            ) : (
                              <Play className="w-3 h-3 fill-current" />
                            )}
                            YouTube
                          </button>
                          <button
                            type="button"
                            onClick={() => handleToggleTrack(track, 'audio')}
                            aria-label={tr('Phát Audio', 'Play Audio')}
                            className={`px-2.5 py-1.5 rounded-xl text-[10px] font-bold flex items-center justify-center gap-1 cursor-pointer transition ${
                              isPlaying && playerMode === 'audio'
                                ? 'bg-[#3F7A61] text-white'
                                : 'bg-[#EFF7F3] text-[#3F7A61] hover:bg-[#DCEFE6]'
                            }`}
                          >
                            {isPlaying && playerMode === 'audio' ? (
                              <Pause className="w-3 h-3 fill-current" />
                            ) : (
                              <Volume2 className="w-3 h-3" />
                            )}
                            {track.freeMp3Url ? 'MP3' : 'Audio'}
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Curated Classical & Folk Repertoire */}
              <section className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-xs font-bold text-[#3D3136] flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-[#E87A90]" />
                    {tr(
                      `Kho tác phẩm Cổ điển, Violin & Dân ca (${filteredClassicWorks.length})`,
                      `Classical, Violin & Folk Catalog (${filteredClassicWorks.length})`
                    )}
                  </h4>
                </div>
                <div className="divide-y divide-[#F5EAE6]">
                  {filteredClassicWorks.map((work) => (
                    <div key={work.id} className="py-2.5 first:pt-1 last:pb-0 space-y-0.5">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-xs font-bold text-[#3D3136] leading-snug">
                          {work.title}
                        </p>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#FAF6F4] text-[#6E5C63] shrink-0">
                          {lang === 'en' ? work.tempoMoodEn : work.tempoMoodVi}
                        </span>
                      </div>
                      <p className="text-[11px] font-semibold text-[#7BAE9B]">{work.composer}</p>
                      <p className="text-[11px] text-[#6E5C63] leading-snug">
                        {lang === 'en' ? work.noteEn : work.noteVi}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          ) : prenatalView === 'stories' ? (
            <div className="space-y-3">
              <div className="bg-gradient-to-br from-[#FFF9F2] to-[#FFFDF9] rounded-2xl p-3.5 border border-[#EFE2D3] space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="text-xs font-bold text-[#3D3136] flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-[#C48B5C]" />
                      {tr(
                        'Kho truyện cổ tích ngắn & dài cho mẹ bầu',
                        'Curated Short & Long Fairy Tales'
                      )}
                    </h4>
                    <p className="text-[11px] text-[#6E5C63] mt-0.5 leading-snug">
                      {tr(
                        'Đọc chậm bằng giọng ấm áp của bố mẹ giúp bé làm quen nhịp điệu ngôn ngữ và gắn kết cảm xúc mỗi tối.',
                        'Reading aloud slowly in a warm parental voice helps your baby bond with familiar rhythms and soothing emotions.'
                      )}
                    </p>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-white text-[#9D683D] text-[10px] font-bold border border-[#EFE2D3] shrink-0">
                    {tr(
                      `Đã đọc ${readStoryIds.length}/${storiesCatalog.length || PRENATAL_STORIES_TOTAL_COUNT}`,
                      `Read ${readStoryIds.length}/${storiesCatalog.length || PRENATAL_STORIES_TOTAL_COUNT}`
                    )}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {STORY_SOURCES_SUMMARY.map((src) => (
                    <span
                      key={src}
                      className="text-[10px] px-2 py-0.5 rounded-full bg-white/90 text-[#7A6355] border border-[#F0E4D7]"
                    >
                      {src}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl p-3.5 border border-[#EFE2D3] space-y-3 shadow-2xs">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div>
                    <h4 className="text-xs font-bold text-[#3D3136] flex items-center gap-1.5">
                      <Volume2 className="w-4 h-4 text-[#E87A90]" />
                      {tr(
                        `Bộ giọng đọc tách riêng (${STORY_VOICE_PROFILES.length} giọng) & Tốc độ`,
                        `Separated Voice Profiles (${STORY_VOICE_PROFILES.length}) & Speed`
                      )}
                    </h4>
                    <p className="text-[10px] text-[#7A686E] mt-0.5">
                      {tr(
                        'Chia rõ giọng vùng miền Bắc · Trung · Nam (Nam/Nữ chuẩn) và giọng theo phong cách Sôi nổi · Trầm ấm · Chừng mực.',
                        'Separated into Regional Vietnamese (North/Central/South Male & Female) and Style/Mood presets.'
                      )}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handlePreviewVoice}
                    className="px-2.5 py-1.5 rounded-xl bg-[#FDF0F3] hover:bg-[#FCE1E8] text-[#D65D76] text-[11px] font-bold cursor-pointer inline-flex items-center gap-1 shrink-0"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    {tr('Đọc thử giọng này', 'Test selected voice')}
                  </button>
                </div>

                <div className="flex gap-1.5 flex-wrap">
                  {(
                    [
                      { id: 'all', label: tr(`Tất cả (${STORY_VOICE_PROFILES.length})`, `All (${STORY_VOICE_PROFILES.length})`) },
                      {
                        id: 'regional',
                        label: tr(
                          `Vùng miền Bắc · Trung · Nam (${REGIONAL_VOICE_PROFILES.length})`,
                          `Regional (${REGIONAL_VOICE_PROFILES.length})`
                        ),
                      },
                      {
                        id: 'style',
                        label: tr(
                          `Phong cách & Cảm xúc (${STYLE_VOICE_PROFILES.length})`,
                          `Style & Mood (${STYLE_VOICE_PROFILES.length})`
                        ),
                      },
                    ] as const
                  ).map((grp) => (
                    <button
                      key={grp.id}
                      type="button"
                      onClick={() => setVoiceGroupTab(grp.id)}
                      className={`px-2.5 py-1 rounded-xl text-[11px] font-bold cursor-pointer transition ${
                        voiceGroupTab === grp.id
                          ? 'bg-[#3D3136] text-white'
                          : 'bg-[#FAF6F4] text-[#6E5C63] border border-[#EFE2D3]'
                      }`}
                    >
                      {grp.label}
                    </button>
                  ))}
                </div>

                {(voiceGroupTab === 'all' || voiceGroupTab === 'regional') && (
                  <div className="space-y-1.5">
                    <p className="text-[11px] font-bold text-[#9D683D]">
                      {tr(
                        '1. Giọng vùng miền tiếng Việt (Nam & Nữ · Bắc, Trung, Nam chuẩn phổ thông)',
                        '1. Regional Vietnamese Voices (North · Central · South, Male & Female)'
                      )}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {REGIONAL_VOICE_PROFILES.map((voice) => {
                        const selected = activeVoiceProfile.id === voice.id;
                        return (
                          <button
                            key={voice.id}
                            type="button"
                            onClick={() => handleSelectStoryVoice(voice.id)}
                            className={`text-left p-2.5 rounded-xl border cursor-pointer transition space-y-1 ${
                              selected
                                ? 'bg-[#FDF0F3] border-[#E87A90] shadow-2xs'
                                : 'bg-[#FAF6F4] border-[#EFE2D3] hover:bg-white'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-1.5">
                              <span
                                className={`text-[11px] font-bold ${
                                  selected ? 'text-[#9E354D]' : 'text-[#3D3136]'
                                }`}
                              >
                                {lang === 'en' ? voice.nameEn : voice.nameVi}
                              </span>
                              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-white text-[#6E5C63] border border-[#EFE2D3] shrink-0">
                                {lang === 'en' ? voice.regionEn : voice.regionVi} ·{' '}
                                {lang === 'en' ? voice.genderLabelEn : voice.genderLabelVi}
                              </span>
                            </div>
                            <p className="text-[10px] font-semibold text-[#C48B5C]">
                              {lang === 'en' ? voice.styleTagEn : voice.styleTagVi} ·{' '}
                              {lang === 'en' ? voice.bestForEn : voice.bestForVi}
                            </p>
                            <p className="text-[10px] text-[#6E5C63] leading-snug">
                              {lang === 'en' ? voice.descEn : voice.descVi}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {(voiceGroupTab === 'all' || voiceGroupTab === 'style') && (
                  <div className="space-y-1.5">
                    <p className="text-[11px] font-bold text-[#4E8570]">
                      {tr(
                        '2. Giọng theo phong cách & cảm xúc (Sôi nổi · Trầm ấm Podcast · Chừng mực · Ru êm)',
                        '2. Style & Emotion Voices (Energetic · Deep Podcast · Measured · Bedtime)'
                      )}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {STYLE_VOICE_PROFILES.map((voice) => {
                        const selected = activeVoiceProfile.id === voice.id;
                        return (
                          <button
                            key={voice.id}
                            type="button"
                            onClick={() => handleSelectStoryVoice(voice.id)}
                            className={`text-left p-2.5 rounded-xl border cursor-pointer transition space-y-1 ${
                              selected
                                ? 'bg-[#EFF7F3] border-[#7BAE9B] shadow-2xs'
                                : 'bg-[#FAF6F4] border-[#EFE2D3] hover:bg-white'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-1.5">
                              <span
                                className={`text-[11px] font-bold ${
                                  selected ? 'text-[#2F5F4B]' : 'text-[#3D3136]'
                                }`}
                              >
                                {lang === 'en' ? voice.nameEn : voice.nameVi}
                              </span>
                              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-white text-[#4E8570] border border-[#CBE5D8] shrink-0">
                                {lang === 'en' ? voice.genderLabelEn : voice.genderLabelVi}
                              </span>
                            </div>
                            <p className="text-[10px] font-semibold text-[#4E8570]">
                              {lang === 'en' ? voice.styleTagEn : voice.styleTagVi} ·{' '}
                              {lang === 'en' ? voice.bestForEn : voice.bestForVi}
                            </p>
                            <p className="text-[10px] text-[#6E5C63] leading-snug">
                              {lang === 'en' ? voice.descEn : voice.descVi}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="bg-[#FFF9F2] rounded-xl px-3 py-2 border border-[#F0DCC5] space-y-0.5">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="text-[11px] font-bold text-[#9D683D]">
                      {tr('Đặc điểm giọng đang chọn:', 'Active Voice Profile:')}{' '}
                      {lang === 'en' ? activeVoiceProfile.nameEn : activeVoiceProfile.nameVi}
                    </span>
                    <span className="text-[10px] font-semibold text-[#7A6355]">
                      {tr(
                        `Cao độ ${activeSpeechParams.pitch.toFixed(2)} · Nhịp ${activeSpeechParams.rate.toFixed(2)}x · Nghỉ đoạn ${activeVoiceProfile.pauseMs}ms`,
                        `Pitch ${activeSpeechParams.pitch.toFixed(2)} · Pace ${activeSpeechParams.rate.toFixed(2)}x · Pause ${activeVoiceProfile.pauseMs}ms`
                      )}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#5D4B52] leading-snug">
                    {lang === 'en' ? activeVoiceProfile.descEn : activeVoiceProfile.descVi}
                  </p>
                </div>

                <div className="space-y-1.5 pt-0.5">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-[#5D4B52]">
                    <span>{tr('Tốc độ đọc:', 'Reading speed:')}</span>
                    <span className="text-[#C48B5C] font-bold">{storySpeechRate.toFixed(2)}x</span>
                  </div>
                  <input
                    type="range"
                    min={0.6}
                    max={1.5}
                    step={0.05}
                    value={storySpeechRate}
                    onChange={(e) => handleChangeStoryRate(Number(e.target.value))}
                    aria-label={tr('Điều chỉnh tốc độ đọc', 'Adjust reading speed')}
                    className="w-full accent-[#E87A90] cursor-pointer"
                  />
                  <div className="flex flex-wrap gap-1">
                    {STORY_SPEED_PRESETS.map((preset) => (
                      <button
                        key={preset.value}
                        type="button"
                        onClick={() => handleChangeStoryRate(preset.value)}
                        className={`px-2 py-0.5 rounded-lg text-[10px] font-bold cursor-pointer transition ${
                          Math.abs(storySpeechRate - preset.value) < 0.03
                            ? 'bg-[#C48B5C] text-white'
                            : 'bg-[#FAF6F4] text-[#6E5C63] border border-[#EFE2D3]'
                        }`}
                      >
                        {lang === 'en' ? preset.labelEn : preset.labelVi}
                      </button>
                    ))}
                  </div>
                </div>

                {availableSystemVoices.length > 0 && (
                  <div className="flex items-center gap-2 pt-0.5">
                    <label className="text-[10px] font-semibold text-[#7A686E] shrink-0">
                      {tr('Giọng thiết bị:', 'Device TTS:')}
                    </label>
                    <select
                      value={manualSystemVoiceUri}
                      onChange={(e) => {
                        const uri = e.target.value;
                        setManualSystemVoiceUri(uri);
                        if (speakingStoryId) {
                          const currentStory = storiesCatalog.find((s) => s.id === speakingStoryId);
                          if (currentStory) {
                            startSpeakingStory(
                              currentStory,
                              speakingParagraphIdx ?? 0,
                              selectedVoiceId,
                              storySpeechRate,
                              uri
                            );
                          }
                        }
                      }}
                      className="flex-1 min-w-0 px-2 py-1 rounded-xl border border-[#EFE2D3] bg-[#FAF6F4] text-[10px] text-[#3D3136]"
                    >
                      <option value="auto">
                        {tr(
                          `Tự động khớp theo ${STORY_VOICE_PROFILES.length} giọng đọc trên`,
                          `Auto match across ${STORY_VOICE_PROFILES.length} separated voices`
                        )}
                      </option>
                      {availableSystemVoices.map((v) => (
                        <option key={v.voiceURI} value={v.voiceURI}>
                          {v.name} ({v.lang})
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <div className="relative">
                <Search className="w-4 h-4 text-[#A69299] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={storySearch}
                  onChange={(e) => setStorySearch(e.target.value)}
                  placeholder={tr(
                    'Tìm tên truyện, nguồn cổ tích, nhân vật...',
                    'Search story titles, fairy tale collections, themes...'
                  )}
                  className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#EFE2D3] rounded-2xl text-xs text-[#3D3136] placeholder-[#B09FA6] focus:outline-none focus:border-[#C48B5C]"
                />
              </div>

              <div className="flex gap-1.5 flex-wrap">
                {(
                  [
                    {
                      id: 'all',
                      label: tr(
                        `Tất cả (${storiesCatalog.length || PRENATAL_STORIES_TOTAL_COUNT})`,
                        `All (${storiesCatalog.length || PRENATAL_STORIES_TOTAL_COUNT})`
                      ),
                    },
                    { id: 'short', label: tr(`Truyện ngắn (${storyCounts.short})`, `Short (${storyCounts.short})`) },
                    { id: 'long', label: tr(`Truyện dài (${storyCounts.long})`, `Long (${storyCounts.long})`) },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setStoryLengthFilter(item.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition ${
                      storyLengthFilter === item.id
                        ? 'bg-[#C48B5C] text-white'
                        : 'bg-white text-[#6E5C63] border border-[#EFE2D3]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="flex gap-1.5 flex-wrap">
                {(
                  [
                    { id: 'all', label: tr('Mọi nguồn', 'All sources') },
                    {
                      id: 'vietnam',
                      label: tr(
                        `Cổ tích Việt Nam (${storyCounts.vietnam})`,
                        `Vietnamese Tales (${storyCounts.vietnam})`
                      ),
                    },
                    {
                      id: 'world',
                      label: tr(
                        `Andersen · Grimm · Aesop (${storyCounts.world})`,
                        `World Classics (${storyCounts.world})`
                      ),
                    },
                    {
                      id: 'bonding',
                      label: tr(
                        `Thai giáo êm dịu (${storyCounts.bonding})`,
                        `Prenatal Bonding (${storyCounts.bonding})`
                      ),
                    },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setStoryOriginFilter(item.id)}
                    className={`px-2.5 py-1 rounded-xl text-[11px] font-semibold cursor-pointer transition ${
                      storyOriginFilter === item.id
                        ? 'bg-[#3D3136] text-white'
                        : 'bg-[#FAF6F4] text-[#6E5C63] border border-[#EFE2D3]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {storiesLoading && storiesCatalog.length === 0 ? (
                <div className="bg-white rounded-2xl p-6 text-center border border-[#EFE2D3] text-xs text-[#6E5C63]">
                  {tr('Đang tải kho 300 truyện cổ tích đầy đủ...', 'Loading 300 fairy tales catalog...')}
                </div>
              ) : filteredStories.length === 0 ? (
                <div className="bg-white rounded-2xl p-6 text-center border border-[#EFE2D3] text-xs text-[#6E5C63]">
                  {tr(
                    'Không tìm thấy truyện phù hợp. Thử xóa từ khóa hoặc chọn "Tất cả".',
                    'No matching stories found. Try clearing your search or selecting "All".'
                  )}
                </div>
              ) : (
                <div ref={storyListTopRef} className="space-y-2.5 scroll-mt-3">
                  <div className="flex items-center justify-between gap-2 bg-[#FFFDF9] px-3 py-2 rounded-2xl border border-[#EFE2D3] text-[11px]">
                    <span className="font-semibold text-[#5D4B52]">
                      {tr(
                        `Hiển thị truyện ${(safeStoryPage - 1) * STORIES_PER_PAGE + 1}–${Math.min(
                          safeStoryPage * STORIES_PER_PAGE,
                          filteredStories.length
                        )} / ${filteredStories.length} (20 truyện/trang)`,
                        `Showing ${(safeStoryPage - 1) * STORIES_PER_PAGE + 1}–${Math.min(
                          safeStoryPage * STORIES_PER_PAGE,
                          filteredStories.length
                        )} of ${filteredStories.length} (20/page)`
                      )}
                    </span>
                    <span className="font-bold text-[#9D683D] shrink-0">
                      {tr(`Trang ${safeStoryPage}/${totalStoryPages}`, `Page ${safeStoryPage}/${totalStoryPages}`)}
                    </span>
                  </div>

                  {paginatedStories.map((story) => {
                    const isExpanded = expandedStoryId === story.id;
                    const isRead = readStoryIds.includes(story.id);
                    const isSpeaking = speakingStoryId === story.id;
                    const originBadge =
                      story.originGroup === 'vietnam'
                        ? tr('Cổ tích Việt Nam', 'Vietnamese Tale')
                        : story.originGroup === 'world'
                          ? tr('Cổ tích Thế giới', 'World Classic')
                          : tr('Truyện thai giáo', 'Prenatal Story');

                    return (
                      <article
                        key={story.id}
                        className="bg-white rounded-2xl p-3.5 border border-[#EFE2D3] shadow-2xs space-y-2"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                story.originGroup === 'vietnam'
                                  ? 'bg-[#FDF0F3] text-[#D65D76]'
                                  : story.originGroup === 'world'
                                    ? 'bg-[#EEF5FF] text-[#4572A7]'
                                    : 'bg-[#EFF7F3] text-[#4E8570]'
                              }`}
                            >
                              {originBadge}
                            </span>
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                story.lengthType === 'short'
                                  ? 'bg-[#FFF5E8] text-[#B37338]'
                                  : 'bg-[#F4EEFA] text-[#7D5AA6]'
                              }`}
                            >
                              {story.lengthType === 'short'
                                ? tr('Truyện ngắn', 'Short Story')
                                : tr('Truyện dài', 'Long Story')}
                            </span>
                            <span className="text-[10px] text-[#8E7C84] inline-flex items-center gap-0.5">
                              <Clock className="w-3 h-3" />
                              {tr(`${story.readMinutes} phút`, `${story.readMinutes} min`)}
                            </span>
                          </div>
                          {isRead && (
                            <span className="text-[10px] font-bold text-[#4E8570] bg-[#EFF7F3] px-2 py-0.5 rounded-full inline-flex items-center gap-1 shrink-0">
                              <CheckCircle2 className="w-3 h-3" />
                              {tr('Đã đọc', 'Read')}
                            </span>
                          )}
                        </div>

                        <div>
                          <h4 className="text-sm font-bold text-[#3D3136] leading-snug">
                            {lang === 'en' ? story.titleEn : story.titleVi}
                          </h4>
                          <p className="text-[11px] font-medium text-[#9D683D] mt-0.5">
                            {lang === 'en' ? story.sourceLabelEn : story.sourceLabelVi}
                          </p>
                        </div>

                        <p className="text-xs text-[#5E4D54] leading-relaxed">
                          {lang === 'en' ? story.summaryEn : story.summaryVi}
                        </p>

                        <div className="flex items-center justify-between gap-2 pt-0.5">
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedStoryId((prev) => (prev === story.id ? null : story.id))
                            }
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition inline-flex items-center gap-1.5 ${
                              isExpanded
                                ? 'bg-[#3D3136] text-white'
                                : 'bg-[#FFF3E6] text-[#9D683D] border border-[#F0DCC5]'
                            }`}
                          >
                            <BookOpen className="w-3.5 h-3.5" />
                            {isExpanded
                              ? tr('Thu gọn truyện', 'Collapse story')
                              : tr('Đọc truyện ngay', 'Read story')}
                          </button>

                          <button
                            type="button"
                            onClick={() => handleToggleStoryRead(story.id)}
                            className={`px-2.5 py-1.5 rounded-xl text-[11px] font-semibold cursor-pointer transition inline-flex items-center gap-1 ${
                              isRead
                                ? 'bg-[#EFF7F3] text-[#4E8570] border border-[#C8E3D7]'
                                : 'bg-[#FAF6F4] text-[#6E5C63] border border-[#EFE2D3]'
                            }`}
                          >
                            {isRead ? (
                              <CheckCircle2 className="w-3.5 h-3.5" />
                            ) : (
                              <Circle className="w-3.5 h-3.5" />
                            )}
                            {isRead ? tr('Đã đọc', 'Read') : tr('Đánh dấu đã đọc', 'Mark read')}
                          </button>
                        </div>

                        {isExpanded && (
                          <div className="mt-2 bg-[#FFFDF9] rounded-2xl p-3.5 border border-[#EFE2D3] space-y-3">
                            <div className="flex items-center justify-between gap-2 flex-wrap border-b border-[#F3E8DC] pb-2">
                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => setStoryFontLarge((v) => !v)}
                                  className="px-2 py-1 rounded-lg text-[11px] font-bold bg-white border border-[#EFE2D3] text-[#6E5C63] cursor-pointer"
                                >
                                  {storyFontLarge ? tr('Cỡ chữ nhỏ (A-)', 'Smaller (A-)') : tr('Cỡ chữ to (A+)', 'Larger (A+)')}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleToggleSpeakStory(story)}
                                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer inline-flex items-center gap-1 ${
                                    isSpeaking
                                      ? 'bg-[#E87A90] text-white'
                                      : 'bg-white border border-[#EFE2D3] text-[#6E5C63]'
                                  }`}
                                >
                                  {isSpeaking ? (
                                    <>
                                      <Square className="w-3 h-3" />
                                      {tr('Dừng đọc', 'Stop TTS')}
                                    </>
                                  ) : (
                                    <>
                                      <Volume2 className="w-3 h-3" />
                                      {tr('Nghe máy đọc', 'Read aloud')}
                                    </>
                                  )}
                                </button>
                              </div>
                            </div>

                            <div className="space-y-2.5">
                              {(lang === 'en' ? story.paragraphsEn : story.paragraphsVi).map(
                                (paragraph, idx) => {
                                  const isReadingThisPara =
                                    isSpeaking && speakingParagraphIdx === idx;
                                  return (
                                    <p
                                      key={idx}
                                      className={`${
                                        storyFontLarge ? 'text-sm' : 'text-[13px]'
                                      } leading-relaxed transition ${
                                        isReadingThisPara
                                          ? 'bg-[#FFF3E6] text-[#2F2327] px-2.5 py-1.5 rounded-xl border-l-2 border-[#E87A90] font-medium'
                                          : 'text-[#3D3136]'
                                      }`}
                                    >
                                      {paragraph}
                                    </p>
                                  );
                                }
                              )}
                            </div>

                            <div className="bg-[#FDF0F3] rounded-xl p-2.5 border border-[#F3DCE2]">
                              <p className="text-[11px] font-bold text-[#D65D76]">
                                {tr('Lời nhắn dịu dàng gửi bé:', 'Gentle message for baby:')}
                              </p>
                              <p className="text-xs text-[#4A3B40] mt-0.5 leading-snug">
                                {lang === 'en' ? story.moralEn : story.moralVi}
                              </p>
                            </div>
                          </div>
                        )}
                      </article>
                    );
                  })}

                  {totalStoryPages > 1 && (
                    <nav
                      aria-label={tr('Phân trang kho truyện', 'Story pagination')}
                      className="bg-white rounded-2xl p-3 border border-[#EFE2D3] space-y-2 shadow-2xs"
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <button
                          type="button"
                          disabled={safeStoryPage <= 1}
                          onClick={() => handleChangeStoryPage(1)}
                          className="px-2 py-1.5 rounded-xl bg-[#FAF6F4] border border-[#EFE2D3] text-[11px] font-bold text-[#6E5C63] disabled:opacity-40 cursor-pointer"
                        >
                          « {tr('Đầu', 'First')}
                        </button>
                        <button
                          type="button"
                          disabled={safeStoryPage <= 1}
                          onClick={() => handleChangeStoryPage(safeStoryPage - 1)}
                          className="px-2.5 py-1.5 rounded-xl bg-[#FFF3E6] border border-[#F0DCC5] text-[11px] font-bold text-[#9D683D] disabled:opacity-40 cursor-pointer"
                        >
                          ‹ {tr('Trang trước', 'Prev')}
                        </button>
                        <span className="text-xs font-bold text-[#3D3136]">
                          {tr(`Trang ${safeStoryPage} / ${totalStoryPages}`, `Page ${safeStoryPage} / ${totalStoryPages}`)}
                        </span>
                        <button
                          type="button"
                          disabled={safeStoryPage >= totalStoryPages}
                          onClick={() => handleChangeStoryPage(safeStoryPage + 1)}
                          className="px-2.5 py-1.5 rounded-xl bg-[#FFF3E6] border border-[#F0DCC5] text-[11px] font-bold text-[#9D683D] disabled:opacity-40 cursor-pointer"
                        >
                          {tr('Trang sau', 'Next')} ›
                        </button>
                        <button
                          type="button"
                          disabled={safeStoryPage >= totalStoryPages}
                          onClick={() => handleChangeStoryPage(totalStoryPages)}
                          className="px-2 py-1.5 rounded-xl bg-[#FAF6F4] border border-[#EFE2D3] text-[11px] font-bold text-[#6E5C63] disabled:opacity-40 cursor-pointer"
                        >
                          {tr('Cuối', 'Last')} »
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center justify-center gap-1 pt-0.5">
                        {Array.from({ length: totalStoryPages }, (_, idx) => idx + 1).map((pageNum) => (
                          <button
                            key={pageNum}
                            type="button"
                            onClick={() => handleChangeStoryPage(pageNum)}
                            className={`min-w-[28px] h-7 px-1.5 rounded-lg text-[11px] font-bold cursor-pointer transition ${
                              pageNum === safeStoryPage
                                ? 'bg-[#C48B5C] text-white shadow-2xs'
                                : 'bg-[#FAF6F4] text-[#6E5C63] border border-[#EFE2D3] hover:bg-white'
                            }`}
                          >
                            {pageNum}
                          </button>
                        ))}
                      </div>
                    </nav>
                  )}
                </div>
              )}
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex gap-1.5 flex-wrap">
                  {(
                    [
                      { id: 'all', label: tr('Tất cả', 'All') },
                      { id: 'auditory', label: tr('Thính giác', 'Auditory') },
                      { id: 'tactile', label: tr('Xúc giác & Vận động', 'Tactile & Motion') },
                      { id: 'emotional', label: tr('Cảm xúc', 'Emotional') },
                      { id: 'visual_taste', label: tr('Ánh sáng & Vị giác', 'Light & Taste') },
                    ] as const
                  ).map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setPrenatalFilter(cat.id)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer transition ${
                        prenatalFilter === cat.id
                          ? 'bg-[#E87A90] text-white'
                          : 'bg-white text-[#6E5C63] border border-[#EFE0DC]'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setPrenatalWeekMatchOnly((v) => !v)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer transition shrink-0 ${
                    prenatalWeekMatchOnly
                      ? 'bg-[#7BAE9B] text-white'
                      : 'bg-[#EFF7F3] text-[#3F7A61]'
                  }`}
                >
                  {tr(`Phù hợp tuần ${currentWeek}`, `Matches W${currentWeek}`)}
                </button>
              </div>

              <div className="space-y-2.5">
                {filteredPrenatalItems.map((item) => {
                  const matchesNow = currentWeek >= item.minWeek && currentWeek <= item.maxWeek;
                  const categoryMeta =
                    item.category === 'auditory'
                      ? { label: tr('Thính giác', 'Auditory'), cls: 'bg-[#EEF5FA] text-[#3A6D8C]' }
                      : item.category === 'tactile'
                        ? { label: tr('Xúc giác & Vận động', 'Tactile'), cls: 'bg-[#FDF0F3] text-[#D65D76]' }
                        : item.category === 'emotional'
                          ? { label: tr('Cảm xúc', 'Emotional'), cls: 'bg-[#F3EEFA] text-[#6D4C9E]' }
                          : { label: tr('Ánh sáng & Vị giác', 'Light & Taste'), cls: 'bg-[#FFF5E8] text-[#AD6B24]' };

                  return (
                    <div
                      key={item.id}
                      className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${categoryMeta.cls}`}>
                              {categoryMeta.label}
                            </span>
                            <span className="text-[10px] font-semibold text-[#7A686E]">
                              {lang === 'en' ? item.recommendedWeeksEn : item.recommendedWeeksVi}
                            </span>
                            {matchesNow && (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#E8F5EE] text-[#3F7A61]">
                                {tr('Phù hợp tuần này', 'For this week')}
                              </span>
                            )}
                          </div>
                          <h4 className="text-xs font-bold text-[#3D3136] leading-snug">
                            {lang === 'en' ? item.titleEn : item.titleVi}
                          </h4>
                        </div>
                      </div>

                      <p className="text-xs text-[#5D4B52] leading-relaxed">
                        {lang === 'en' ? item.howToEn : item.howToVi}
                      </p>

                      <div className="rounded-2xl bg-[#FFF8F1] border border-[#F5E4CF] px-3 py-2">
                        <p className="text-[11px] text-[#9A5B18] leading-snug">
                          <span className="font-bold">{tr('Lưu ý an toàn:', 'Safety note:')}</span>{' '}
                          {lang === 'en' ? item.cautionEn : item.cautionVi}
                        </p>
                      </div>

                      <p className="text-[10px] text-[#8A777D] font-semibold">
                        {tr('Nguồn chính thống:', 'Official source:')} {item.source}
                      </p>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      )}

      {subTab === 'nutrition' && (
        <div className="space-y-3">
          <div className="bg-gradient-to-r from-[#FDF0F3] to-[#EFF7F3] rounded-2xl px-3.5 py-2.5 border border-[#F3E4E0] space-y-1">
            <h3 className="text-xs font-bold text-[#3D3136]">
              {tr('Thư viện món ăn & thực phẩm mẹ bầu', 'Pregnancy Meals & Nutrition Library')}
            </h3>
            <p className="text-[11px] text-[#6E5C63]">
              {tr(
                `Món ăn · Hoa quả · Rau củ · Nấm · Thịt cá · Sữa & Hạt (${NUTRITION_GUIDE.length} mục)`,
                `Meals & Recipes · Fruits · Veggies · Mushrooms · Meat · Dairy (${NUTRITION_GUIDE.length} items)`
              )}
            </p>
            <p className="text-[10px] text-[#7A686E]">
              {tr('Tổng hợp nguồn:', 'Curated from:')} {NUTRITION_AUTHORITATIVE_SOURCES.join(' · ')}
            </p>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-[#9A878E] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={tr(
                'Tìm hoa quả, rau củ Việt Nam, nấm, thịt cá, chất dinh dưỡng...',
                'Search fruits, veggies, mushrooms, meat, nutrients...'
              )}
              className="w-full pl-9 pr-4 py-2.5 rounded-2xl border border-[#EFE0DC] bg-white text-xs focus:outline-none focus:border-[#E87A90]"
            />
          </div>

          {/* Food group filter */}
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setCategoryFilter('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition ${
                categoryFilter === 'all'
                  ? 'bg-[#7BAE9B] text-white'
                  : 'bg-white text-[#6E5C63] border border-[#EFE0DC]'
              }`}
            >
              {tr('Tất cả nhóm', 'All groups')} ({NUTRITION_GUIDE.length})
            </button>
            {FOOD_CATEGORIES.map((cat) => {
              const count = NUTRITION_GUIDE.filter((n) => n.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition ${
                    categoryFilter === cat
                      ? 'bg-[#7BAE9B] text-white'
                      : 'bg-white text-[#6E5C63] border border-[#EFE0DC]'
                  }`}
                >
                  {localizeFoodCategory(cat, lang)} ({count})
                </button>
              );
            })}
          </div>

          {/* Safety status filter */}
          <div className="flex gap-1.5 flex-wrap">
            {(
              [
                { id: 'all', label: tr('Mọi mức độ', 'All levels') },
                { id: 'recommended', label: tr('Nên ăn', 'Recommended') },
                { id: 'limit', label: tr('Hạn chế', 'Limit') },
                { id: 'avoid', label: tr('Cần tránh', 'Avoid') },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setStatusFilter(f.id)}
                className={`px-3 py-1 rounded-full text-[11px] font-bold cursor-pointer transition ${
                  statusFilter === f.id
                    ? 'bg-[#E87A90] text-white'
                    : 'bg-white text-[#6E5C63] border border-[#EFE0DC]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="space-y-2.5">
            {filteredNutrition.length === 0 ? (
              <div className="bg-white rounded-3xl p-6 text-center border border-[#F3E4E0] text-xs text-[#7A686E]">
                {tr(
                  'Không tìm thấy thực phẩm phù hợp với từ khóa hoặc bộ lọc hiện tại.',
                  'No matching foods found for the current filter.'
                )}
              </div>
            ) : (
              filteredNutrition.map((item) => {
                const badge =
                  item.status === 'recommended'
                    ? { label: tr('Nên ăn', 'Recommended'), cls: 'bg-[#E8F5EE] text-[#3F7A61]' }
                    : item.status === 'limit'
                      ? { label: tr('Hạn chế', 'Limit'), cls: 'bg-[#FFF3E0] text-[#AD6B24]' }
                      : { label: tr('Cần tránh', 'Avoid'), cls: 'bg-[#FDECEC] text-[#BA3E3E]' };

                return (
                  <div
                    key={item.id}
                    className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2.5 min-w-0">
                        <span className="w-10 h-10 rounded-2xl bg-[#FFF6F2] border border-[#F5E4DD] flex items-center justify-center text-xl shrink-0">
                          {item.emoji}
                        </span>
                        <div className="min-w-0">
                          <span className="text-[10px] font-bold text-[#8A777D]">
                            {item.category}
                          </span>
                          <h4 className="text-sm font-bold text-[#3D3136] leading-snug">
                            {item.name}
                          </h4>
                        </div>
                      </div>
                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0 ${badge.cls}`}>
                        {badge.label}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {item.nutrients.map((nut) => (
                        <span
                          key={nut}
                          className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#FAF4F1] text-[#6E5C63]"
                        >
                          {nut}
                        </span>
                      ))}
                    </div>

                    <p className="text-xs font-semibold text-[#5D4B52]">{item.summary}</p>
                    <p className="text-xs text-[#7A686E] leading-relaxed">{item.detail}</p>
                    {item.source && (
                      <p className="text-[10px] text-[#8A777D] font-semibold">
                        {tr('Nguồn tham khảo:', 'Source:')} {item.source}
                      </p>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {subTab === 'benefits' && (
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-[#FDF0F3] via-[#FFF6F1] to-[#EFF7F3] rounded-3xl p-4 border border-[#F3E4E0]">
            <h3 className="text-sm font-bold text-[#3D3136] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#D65D76]" />
              {tr('Quyền lợi bảo hiểm & vắc-xin mẹ bầu', 'Maternity Insurance & Vaccines')}
            </h3>
            <p className="text-xs text-[#6E5C63] mt-1 leading-relaxed">
              {tr(
                'Tổng hợp đầy đủ các loại bảo hiểm cần đóng (BHYT, BHXH cho Mẹ & Bố, BH thai sản thương mại) và lịch tiêm vắc-xin bảo vệ hai mẹ con.',
                'Summary of social & health insurance requirements (Mom & Dad) plus recommended pregnancy vaccines.'
              )}
            </p>
            <button
              type="button"
              onClick={() => setSubTab('hospitals')}
              className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#F2D5DD] text-[#C84E68] text-xs font-bold cursor-pointer hover:bg-[#FDF0F3]"
            >
              <Hospital className="w-3.5 h-3.5" />
              {tr(
                `Xem ${HOSPITAL_MATERNITY_PACKAGES.length} gói thai sản bệnh viện Bắc – Trung – Nam`,
                `Browse ${HOSPITAL_MATERNITY_PACKAGES.length} hospital maternity packages nationwide`
              )}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-[#9A878E] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={benefitsSearch}
              onChange={(e) => setBenefitsSearch(e.target.value)}
              placeholder={tr(
                'Tìm BHYT, BHXH, 270 ngày, Uốn ván, Tdap, RSV, Cúm...',
                'Search BHYT, BHXH, Tetanus, Tdap, RSV, Flu...'
              )}
              className="w-full pl-9 pr-4 py-2.5 rounded-2xl border border-[#EFE0DC] bg-white text-xs focus:outline-none focus:border-[#E87A90]"
            />
          </div>

          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {(
              [
                { id: 'all', label: tr('Tất cả quyền lợi', 'All benefits') },
                { id: 'insurance', label: `${tr('Bảo hiểm', 'Insurance')} (${MATERNITY_INSURANCES.length})` },
                { id: 'vaccine', label: `${tr('Vắc-xin', 'Vaccines')} (${MATERNITY_VACCINES.length})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setBenefitsFilter(tab.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition ${
                  benefitsFilter === tab.id
                    ? 'bg-[#7BAE9B] text-white'
                    : 'bg-white text-[#6E5C63] border border-[#EFE0DC]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* 1. Insurance Section */}
          {(benefitsFilter === 'all' || benefitsFilter === 'insurance') && (
            <section className="space-y-2.5">
              <h4 className="text-xs font-bold text-[#3D3136] flex items-center gap-1.5 px-1">
                <ShieldCheck className="w-4 h-4 text-[#E87A90]" />
                {tr('Các loại bảo hiểm cần đóng & quyền lợi', 'Maternity Insurance & Benefits')} ({filteredInsurances.length})
              </h4>
              {filteredInsurances.length === 0 ? (
                <p className="bg-white rounded-2xl p-4 text-center text-xs text-[#8A777D] border border-[#F3E4E0]">
                  {tr('Không tìm thấy mục bảo hiểm phù hợp.', 'No matching insurance items found.')}
                </p>
              ) : (
                filteredInsurances.map((ins) => {
                  const badgeStyle =
                    ins.badgeTone === 'required'
                      ? 'bg-[#FDF0F3] text-[#C84E68]'
                      : ins.badgeTone === 'timing'
                        ? 'bg-[#FFF3E0] text-[#AD6B24]'
                        : 'bg-[#EFF7F3] text-[#3F7A61]';
                  return (
                    <div
                      key={ins.id}
                      className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h5 className="text-sm font-bold text-[#3D3136] leading-snug">
                          {ins.title}
                        </h5>
                        <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0 ${badgeStyle}`}>
                          {ins.badge}
                        </span>
                      </div>
                      <p className="text-xs text-[#6E5C63]">
                        <span className="font-bold text-[#3D3136]">{tr('Đối tượng:', 'Who needs it:')}</span> {ins.whoNeeds}
                      </p>
                      <div className="bg-[#FFF9F6] rounded-2xl p-2.5 border border-[#F5E7E3] text-xs text-[#5D4B52]">
                        <span className="font-bold text-[#B85C38]">{tr('Điều kiện đóng:', 'Eligibility rule:')}</span>{' '}
                        {ins.contributionRule}
                      </div>
                      <ul className="space-y-1 text-xs text-[#5D4B52]">
                        {ins.benefits.map((b) => (
                          <li key={b} className="flex items-start gap-1.5 leading-relaxed">
                            <span className="text-[#7BAE9B] font-bold mt-0.5">✓</span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="text-[11px] text-[#7A686E] bg-[#FAF6F4] px-3 py-2 rounded-xl">
                        <span className="font-bold text-[#3D3136]">{tr('Lưu ý:', 'Note:')}</span> {ins.importantNote}
                      </p>
                    </div>
                  );
                })
              )}
            </section>
          )}

          {/* 2. Vaccines Section */}
          {(benefitsFilter === 'all' || benefitsFilter === 'vaccine') && (
            <section className="space-y-2.5">
              <h4 className="text-xs font-bold text-[#3D3136] flex items-center gap-1.5 px-1">
                <Syringe className="w-4 h-4 text-[#7BAE9B]" />
                {tr('Các mũi vắc-xin cần tiêm trong thai kỳ', 'Recommended Pregnancy Vaccines')} ({filteredVaccines.length})
              </h4>
              {filteredVaccines.length === 0 ? (
                <p className="bg-white rounded-2xl p-4 text-center text-xs text-[#8A777D] border border-[#F3E4E0]">
                  {tr('Không tìm thấy mục vắc-xin phù hợp.', 'No matching vaccine items found.')}
                </p>
              ) : (
                filteredVaccines.map((vac) => {
                  const statusBadge =
                    vac.status === 'essential'
                      ? { label: tr('Bắt buộc / Chuẩn Bộ Y tế', 'Essential / Guideline'), cls: 'bg-[#FDF0F3] text-[#C84E68]' }
                      : vac.status === 'recommended'
                        ? { label: tr('Khuyến khích tiêm', 'Recommended'), cls: 'bg-[#E8F5EE] text-[#3F7A61]' }
                        : { label: tr('Tránh khi đang bầu', 'Avoid in pregnancy'), cls: 'bg-[#FDECEC] text-[#BA3E3E]' };
                  return (
                    <div
                      key={vac.id}
                      className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <span className="text-[10px] font-bold text-[#7BAE9B] uppercase">
                            {vac.timingLabel}
                          </span>
                          <h5 className="text-sm font-bold text-[#3D3136] leading-snug mt-0.5">
                            {vac.name}
                          </h5>
                        </div>
                        <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0 ${statusBadge.cls}`}>
                          {statusBadge.label}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-[#5D4B52]">{vac.doses}</p>
                      <p className="text-xs text-[#6E5C63] leading-relaxed">{vac.protection}</p>
                      <p className="text-[11px] text-[#7A686E] bg-[#FFF9F6] px-3 py-2 rounded-xl border border-[#F5E7E3]">
                        {vac.notes}
                      </p>
                    </div>
                  );
                })
              )}
            </section>
          )}
        </div>
      )}

      {subTab === 'hospitals' && (
        <div className="space-y-3.5">
          <div className="bg-gradient-to-r from-[#EEF5FA] via-[#FDF0F3] to-[#EFF7F3] rounded-3xl p-4 border border-[#F3E4E0] space-y-2">
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-sm font-bold text-[#3D3136] flex items-center gap-1.5">
                <Hospital className="w-4 h-4 text-[#D65D76] shrink-0" />
                {tr(
                  'Gói thai sản bệnh viện uy tín (Bắc – Trung – Nam)',
                  'Hospital Maternity Packages (North – Central – South)'
                )}
              </h3>
              <button
                type="button"
                onClick={refreshHospitalRates}
                disabled={loadingRates}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white border border-[#E4D6D1] text-[#3F7A61] text-[10px] font-bold shrink-0 cursor-pointer disabled:opacity-60"
              >
                <RefreshCw className={`w-3 h-3 ${loadingRates ? 'animate-spin' : ''}`} />
                {tr('Cập nhật giá', 'Refresh')}
              </button>
            </div>
            <p className="text-xs text-[#6E5C63] leading-relaxed">
              {tr(
                `Chọn Miền → Tỉnh/Thành phố → Bệnh viện để xem bảng giá tham khảo & quyền lợi. Nguồn tổng hợp từ danh mục cơ sở khám chữa bệnh Sở Y tế các tỉnh/thành & Bộ Y tế Việt Nam (${mergedHospitals.length} bệnh viện).`,
                `Filter by Region → Province/City → Hospital for maternity packages & insurance support. Sourced from Vietnam Provincial Health Departments & Ministry of Health (${mergedHospitals.length} hospitals).`
              )}
            </p>
            <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
              <span
                className={`px-2 py-0.5 rounded-full font-bold ${
                  ratesSyncStatus === 'live'
                    ? 'bg-[#E8F5EE] text-[#2F6A52]'
                    : 'bg-white/80 text-[#6E5C63]'
                }`}
              >
                {ratesSyncStatus === 'live' && liveRatesFeed?.syncedAt
                  ? `${tr('Đồng bộ trực tuyến', 'Live sync')} · ${new Date(liveRatesFeed.syncedAt).toLocaleDateString(lang === 'en' ? 'en-US' : 'vi-VN')}`
                  : tr('Nguồn Sở Y tế VN · Giá tham khảo 12/2026', 'Vietnam Health Depts · 12/2026 Ref')}
              </span>
              {liveRatesFeed?.sourceNote && (
                <span className="text-[#7A686E]">{liveRatesFeed.sourceNote}</span>
              )}
            </div>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-[#9A878E] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={hospitalSearch}
              onChange={(e) => setHospitalSearch(e.target.value)}
              placeholder="Tìm Bắc Ninh, Hà Nội, Từ Dũ, Đà Nẵng, Cần Thơ, sinh mổ..."
              className="w-full pl-9 pr-4 py-2.5 rounded-2xl border border-[#EFE0DC] bg-white text-xs focus:outline-none focus:border-[#E87A90]"
            />
          </div>

          {/* Step 1: Region filter */}
          <div className="space-y-1.5">
            <p className="text-[10px] font-bold uppercase text-[#8A777D] px-1">
              {tr('1. Chọn Vùng miền', '1. Select Region')}
            </p>
            <div className="flex gap-1.5 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => {
                  setRegionFilter('all');
                  setProvinceFilter('all');
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition ${
                  regionFilter === 'all'
                    ? 'bg-[#7BAE9B] text-white'
                    : 'bg-white text-[#6E5C63] border border-[#EFE0DC]'
                }`}
              >
                {tr('Tất cả miền', 'All regions')} ({mergedHospitals.length})
              </button>
              {HOSPITAL_REGIONS.map((reg) => {
                const count = mergedHospitals.filter((h) => h.region === reg).length;
                return (
                  <button
                    key={reg}
                    type="button"
                    onClick={() => {
                      setRegionFilter(reg);
                      setProvinceFilter('all');
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition ${
                      regionFilter === reg
                        ? 'bg-[#7BAE9B] text-white'
                        : 'bg-white text-[#6E5C63] border border-[#EFE0DC]'
                    }`}
                  >
                    {localizeHospitalRegion(reg, lang)} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Province sub-tabs within selected region */}
          <div className="space-y-1.5 bg-[#FFF9F6] p-2.5 rounded-2xl border border-[#F5E7E3]">
            <p className="text-[10px] font-bold uppercase text-[#B85C38] px-1">
              {tr('2. Tab nhỏ Tỉnh / Thành phố', '2. Province / City')}{' '}
              {regionFilter !== 'all' ? `(${localizeHospitalRegion(regionFilter, lang)})` : tr('(Cả nước)', '(Nationwide)')}
            </p>
            <div className="flex gap-1.5 overflow-x-auto pb-0.5">
              <button
                type="button"
                onClick={() => setProvinceFilter('all')}
                className={`px-2.5 py-1 rounded-xl text-[11px] font-bold whitespace-nowrap cursor-pointer transition ${
                  provinceFilter === 'all'
                    ? 'bg-[#D65D76] text-white'
                    : 'bg-white text-[#5D4B52] border border-[#EFE0DC]'
                }`}
              >
                {tr('Tất cả tỉnh', 'All provinces')} ({availableProvinces.reduce((s, p) => s + p.count, 0)})
              </button>
              {availableProvinces.map((p) => (
                <button
                  key={p.province}
                  type="button"
                  onClick={() => setProvinceFilter(p.province)}
                  className={`px-2.5 py-1 rounded-xl text-[11px] font-bold whitespace-nowrap cursor-pointer transition ${
                    provinceFilter === p.province
                      ? 'bg-[#D65D76] text-white'
                      : 'bg-white text-[#5D4B52] border border-[#EFE0DC]'
                  }`}
                >
                  {localizeHospitalProvince(p.province, lang)} ({p.count})
                </button>
              ))}
            </div>
          </div>

          {/* Step 3: Tier filter */}
          <div className="flex gap-1.5 flex-wrap">
            <button
              type="button"
              onClick={() => setTierFilter('all')}
              className={`px-3 py-1 rounded-full text-[11px] font-bold cursor-pointer transition ${
                tierFilter === 'all'
                  ? 'bg-[#E87A90] text-white'
                  : 'bg-white text-[#6E5C63] border border-[#EFE0DC]'
              }`}
            >
              {tr('Mọi mô hình', 'All tiers')}
            </button>
            {HOSPITAL_TIERS.map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setTierFilter(tier)}
                className={`px-3 py-1 rounded-full text-[11px] font-bold cursor-pointer transition ${
                  tierFilter === tier
                    ? 'bg-[#E87A90] text-white'
                    : 'bg-white text-[#6E5C63] border border-[#EFE0DC]'
                }`}
              >
                {localizeHospitalTier(tier, lang)}
              </button>
            ))}
          </div>

          {/* Breadcrumb indicator */}
          <p className="text-[11px] text-[#7A686E] px-1">
            {tr('Đang hiển thị:', 'Showing:')}{' '}
            <span className="font-bold text-[#3D3136]">
              {regionFilter === 'all' ? tr('Tất cả miền', 'All regions') : localizeHospitalRegion(regionFilter, lang)}
            </span>
            {' → '}
            <span className="font-bold text-[#D65D76]">
              {provinceFilter === 'all' ? tr('Tất cả tỉnh/TP', 'All provinces') : localizeHospitalProvince(provinceFilter, lang)}
            </span>
            {' · '}
            <span className="font-bold">
              {filteredHospitals.length} {tr('bệnh viện', 'hospitals')}
            </span>
          </p>

          <div className="space-y-3">
            {filteredHospitals.length === 0 ? (
              <div className="bg-white rounded-3xl p-6 text-center border border-[#F3E4E0] text-xs text-[#7A686E]">
                {tr('Không tìm thấy bệnh viện phù hợp với bộ lọc hiện tại.', 'No matching hospitals found.')}
              </div>
            ) : (
              filteredHospitals.map((hosp) => (
                <div
                  key={hosp.id}
                  className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-bold text-[#8A777D]">
                        <span className="inline-flex items-center gap-0.5 text-[#D65D76]">
                          <MapPin className="w-3 h-3" /> {localizeHospitalRegion(hosp.region, lang)} ·{' '}
                          {localizeHospitalProvince(hosp.province, lang)}
                        </span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-1">
                          <Building2 className="w-3 h-3 text-[#7BAE9B]" /> {hosp.city}
                        </span>
                        {hosp.healthAuthority && (
                          <span className="px-2 py-0.5 rounded-full bg-[#E8F5EE] text-[#2F6A52] text-[9px] font-bold">
                            {hosp.healthAuthority}
                          </span>
                        )}
                      </div>
                      <h4 className="text-sm font-bold text-[#3D3136] leading-snug mt-0.5">
                        {hosp.hospitalName}
                      </h4>
                    </div>
                    <span
                      className={`text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0 ${
                        hosp.type === 'Công lập tuyến đầu'
                          ? 'bg-[#EEF5FA] text-[#3A7499]'
                          : hosp.type === 'Bán công / Chuyên khoa'
                            ? 'bg-[#FFF3E0] text-[#AD6B24]'
                            : 'bg-[#FDF0F3] text-[#C84E68]'
                      }`}
                    >
                      {localizeHospitalTier(hosp.type, lang)}
                    </span>
                  </div>

                  {/* Detailed structured reference pricing box */}
                  <div className="bg-[#FFF8F2] border border-[#F5E1D0] rounded-2xl p-3 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold text-[#9E521C]">
                        {tr('Giá tham khảo các gói', 'Estimated Package Prices')}
                      </span>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white text-[#8A6240] border border-[#F1DAC5]">
                        {tr('Cập nhật:', 'Updated:')} {hosp.priceBreakdown.updatedAt}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#5D4B52] space-y-1">
                      <p>
                        <span className="font-bold text-[#3D3136]">• {tr('Sinh thường:', 'Vaginal birth:')}</span>{' '}
                        {hosp.priceBreakdown.normalBirth}
                      </p>
                      <p>
                        <span className="font-bold text-[#3D3136]">• {tr('Sinh mổ:', 'C-section:')}</span>{' '}
                        {hosp.priceBreakdown.cSection}
                      </p>
                      <p>
                        <span className="font-bold text-[#3D3136]">• {tr('Phòng & dịch vụ:', 'Room & services:')}</span>{' '}
                        {hosp.priceBreakdown.extraServices}
                      </p>
                    </div>
                    {hosp.priceBreakdown.promoNote && (
                      <p className="text-[10px] font-semibold text-[#C84E68] bg-[#FDF0F3] px-2.5 py-1 rounded-xl">
                        {tr('Ưu đãi / Lưu ý gói:', 'Promo / Notes:')} {hosp.priceBreakdown.promoNote}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {hosp.packages.map((pkg) => (
                      <span
                        key={pkg}
                        className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-[#FAF4F1] text-[#5D4B52]"
                      >
                        {pkg}
                      </span>
                    ))}
                  </div>

                  <ul className="space-y-1 text-xs text-[#5D4B52]">
                    {hosp.includedItems.map((item) => (
                      <li key={item} className="flex items-start gap-1.5 leading-relaxed">
                        <span className="text-[#E87A90] font-bold mt-0.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="text-[11px] text-[#3F7A61] bg-[#EFF7F3] px-3 py-2 rounded-xl">
                    <span className="font-bold">{tr('Bảo hiểm áp dụng:', 'Insurance:')}</span> {hosp.insuranceSupport}
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-0.5">
                    <p className="text-[11px] text-[#7A686E] italic flex-1">{hosp.highlight}</p>
                    <a
                      href={hosp.priceBreakdown.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#FAF2EE] hover:bg-[#F3E4DE] text-[#D65D76] text-[10px] font-bold"
                    >
                      {tr('Trang gốc', 'Source')} <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))
            )}
          </div>

          <section className="bg-[#FAF6F4] rounded-3xl p-4 border border-[#EFE2DD] space-y-1.5 text-xs text-[#5D4B52]">
            <h4 className="font-bold text-[#3D3136]">
              {tr('Kinh nghiệm đăng ký sinh & làm hồ sơ sinh', 'Delivery Registration Tips')}
            </h4>
            <p className="text-[11px] leading-relaxed">
              •{' '}
              {tr(
                'Thời điểm làm hồ sơ sinh: Nên đến khoa Khám thai của bệnh viện dự kiến sinh từ tuần 32–36 (hoặc đăng ký sớm từ tuần 12–22 cho gói trọn gói).',
                'Best registration window: Visit your planned hospital around Weeks 32–36 (or Weeks 12–22 for full private packages).'
              )}
            </p>
            <p className="text-[11px] text-[#8A777D] leading-relaxed pt-1">
              {tr(
                'Lưu ý: Mức giá hiển thị mang tính tham khảo tổng hợp từ nguồn công khai của Sở Y tế & bệnh viện; chi phí thực tế phụ thuộc thời điểm sinh, thai đơn/đôi, sinh thường/mổ và hạng phòng.',
                'Note: Prices are reference estimates from public Vietnam Health Departments & hospital fee schedules and may vary by room tier and delivery mode.'
              )}
            </p>
          </section>
        </div>
      )}

      {subTab === 'bag' && (
        <div className="space-y-4">
          {/* Birth Plan Checklist (inspired by BabyCenter & What to Expect) */}
          <section className="bg-gradient-to-br from-[#FDF0F3] to-[#EFF7F3] rounded-3xl p-4 border border-[#F3E4E0] space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-[#3D3136] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#D65D76]" />
                {tr('Kế hoạch vượt cạn (Birth Plan)', 'My Birth Plan Preferences')}
              </h3>
              <span className="text-[11px] font-bold text-[#3F7A61]">
                {(state.birthPlanIds ?? []).length}/{BIRTH_PLAN_OPTIONS.length}
              </span>
            </div>
            <p className="text-[11px] text-[#6E5C63]">
              {tr(
                'Tích chọn các mong muốn khi đi sinh để trao đổi trước cùng bác sĩ và người thân đồng hành:',
                'Select your labor & newborn care preferences to review ahead with your OB team and partner:'
              )}
            </p>
            <div className="space-y-1.5">
              {BIRTH_PLAN_OPTIONS.map((opt) => {
                const picked = (state.birthPlanIds ?? []).includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onToggleBirthPlan?.(opt.id)}
                    className={`w-full flex items-center gap-2.5 p-2.5 rounded-2xl border text-left transition cursor-pointer ${
                      picked
                        ? 'bg-white border-[#7BAE9B] shadow-xs'
                        : 'bg-white/70 border-[#EFE0DC]'
                    }`}
                  >
                    {picked ? (
                      <CheckCircle2 className="w-4 h-4 text-[#5D9B84] shrink-0" />
                    ) : (
                      <Circle className="w-4 h-4 text-[#C7B3BA] shrink-0" />
                    )}
                    <span className="text-xs font-medium text-[#3D3136]">
                      {lang === 'en' ? opt.labelEn : opt.labelVi}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="bg-white rounded-3xl p-4 border border-[#F3E4E0]">
            <div className="flex justify-between text-xs font-bold text-[#3D3136] mb-1.5">
              <span>{tr('Tiến độ chuẩn bị giỏ đi sinh', 'Hospital Bag Readiness')}</span>
              <span className="text-[#D65D76]">
                {checkedBagCount}/{state.hospitalChecklist.length} ({bagProgress}%)
              </span>
            </div>
            <div className="h-2.5 bg-[#FAF0EC] rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#E87A90] to-[#7BAE9B] rounded-full transition-all"
                style={{ width: `${bagProgress}%` }}
              />
            </div>

            <form onSubmit={handleAddBagItem} className="flex gap-2 mt-3">
              <input
                type="text"
                value={newItemLabel}
                onChange={(e) => setNewItemLabel(e.target.value)}
                placeholder={tr('Thêm món đồ cần mang...', 'Add item to pack...')}
                className="flex-1 px-3 py-2 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs"
              />
              <select
                value={newItemCat}
                onChange={(e) => setNewItemCat(e.target.value as ChecklistItem['category'])}
                className="px-2 py-2 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs"
              >
                <option value="mom">{tr('Mẹ', 'Mom')}</option>
                <option value="baby">{tr('Bé', 'Baby')}</option>
                <option value="documents">{tr('Giấy tờ', 'Docs')}</option>
                <option value="support">{tr('Người nhà', 'Family')}</option>
              </select>
              <button
                type="submit"
                aria-label={tr('Thêm vào giỏ', 'Add to bag')}
                className="px-3 py-2 rounded-xl bg-[#E87A90] text-white cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </form>
          </section>

          {(['documents', 'mom', 'baby', 'support'] as const).map((cat) => {
            const items = state.hospitalChecklist.filter((c) => c.category === cat);
            if (items.length === 0) return null;
            return (
              <section key={cat} className="bg-white rounded-3xl p-4 border border-[#F3E4E0] space-y-2">
                <h4 className="text-xs font-bold text-[#D65D76] uppercase tracking-wide">
                  {lang === 'en' ? CATEGORY_LABELS[cat].en : CATEGORY_LABELS[cat].vi}
                </h4>
                <div className="space-y-1.5">
                  {items.map((rawItem) => {
                    const item = localizeChecklistItem(rawItem, lang);
                    return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-2 py-1"
                    >
                      <button
                        type="button"
                        onClick={() => onToggleChecklist(item.id)}
                        className="flex items-center gap-2.5 text-left flex-1 cursor-pointer"
                      >
                        {item.checked ? (
                          <CheckCircle2 className="w-4 h-4 text-[#5D9B84] shrink-0" />
                        ) : (
                          <Circle className="w-4 h-4 text-[#C7B3BA] shrink-0" />
                        )}
                        <span
                          className={`text-xs ${
                            item.checked
                              ? 'line-through text-[#8AA096]'
                              : 'text-[#3D3136] font-medium'
                          }`}
                        >
                          {item.label}
                        </span>
                      </button>
                      {item.isCustom && (
                        <button
                          type="button"
                          onClick={() => onDeleteChecklistItem(item.id)}
                          aria-label={tr('Xóa món', 'Remove item')}
                          className="p-1 text-[#B09BA3] hover:text-[#D9534F] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
};
