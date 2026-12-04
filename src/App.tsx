import { useCallback, useEffect, useRef, useState } from 'react';
import { TabletFrame } from './components/TabletFrame';
import {
  ASSET_IMAGES,
  CARD_COLOR_PALETTE,
  DEFAULT_LAUNCHER_NAME,
  DEFAULT_WIFI_SSID,
  INITIAL_ACCUWEATHER_FORECAST,
  INITIAL_CONTACTS,
  INITIAL_FRIEND_REQUESTS,
  INITIAL_GALLERY_PHOTOS,
  INITIAL_MISSED_CALL,
  INITIAL_NEW_PHOTO,
  INITIAL_YOUTUBE_TOPICS,
  SAMPLE_YOUTUBE_VIDEOS,
  SIZE_CONFIGS,
} from './data/initialData';
import { CameraScreen } from './screens/CameraScreen';
import { CloudPortalModal } from './screens/CloudPortalModal';
import { FamilySettingsScreen } from './screens/FamilySettingsScreen';
import { GalleryScreen } from './screens/GalleryScreen';
import { HomeScreen } from './screens/HomeScreen';
import { PinModal } from './screens/PinModal';
import { StockHomeScreen } from './screens/StockHomeScreen';
import { YouTubeListScreen } from './screens/YouTubeListScreen';
import { YouTubePlayerScreen } from './screens/YouTubePlayerScreen';
import { YouTubeScreen } from './screens/YouTubeScreen';
import { ZaloIncomingCallScreen } from './screens/ZaloIncomingCallScreen';
import { ZaloPhotoScreen } from './screens/ZaloPhotoScreen';
import { ZaloScreen } from './screens/ZaloScreen';
import { ZaloVideoCallScreen } from './screens/ZaloVideoCallScreen';
import {
  ActivityCategory,
  ActivityLogEntry,
  Contact,
  FriendRequest,
  GalleryPhoto,
  MissedCallState,
  NewPhotoMessageState,
  ScreenId,
  SizeLevel,
  YouTubeTopic,
  YouTubeVideo,
} from './types';

function formatNowTime(date: Date): string {
  return date.toLocaleTimeString('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

function formatNowSeconds(date: Date): string {
  return date.toLocaleTimeString('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
}

function formatLogTimestamp(date: Date): string {
  const dd = date.getDate().toString().padStart(2, '0');
  const mm = (date.getMonth() + 1).toString().padStart(2, '0');
  const yyyy = date.getFullYear();
  return `${dd}/${mm}/${yyyy} ${formatNowSeconds(date)}`;
}

function formatAlertTimestamp(date: Date): string {
  const hh = date.getHours().toString().padStart(2, '0');
  const min = date.getMinutes().toString().padStart(2, '0');
  const dd = date.getDate().toString().padStart(2, '0');
  const mm = (date.getMonth() + 1).toString().padStart(2, '0');
  return `${hh}:${min} ${dd}:${mm}`;
}

function formatVietnameseDate(date: Date): string {
  const days = [
    'Chủ Nhật',
    'Thứ Hai',
    'Thứ Ba',
    'Thứ Tư',
    'Thứ Năm',
    'Thứ Sáu',
    'Thứ Bảy',
  ];
  const dayName = days[date.getDay()];
  const dd = date.getDate().toString().padStart(2, '0');
  const mm = (date.getMonth() + 1).toString().padStart(2, '0');
  const yyyy = date.getFullYear();
  return `${dayName}, ${dd}/${mm}/${yyyy}`;
}

export default function App() {
  const [now, setNow] = useState<Date>(() => new Date());
  const [screen, setScreen] = useState<ScreenId>('home');
  const [sizeLevel, setSizeLevel] = useState<SizeLevel>(3);
  const [deviceDisplayName, setDeviceDisplayName] = useState(
    DEFAULT_LAUNCHER_NAME
  );
  const [wifiSsid] = useState(DEFAULT_WIFI_SSID);
  const [pinCode, setPinCode] = useState('1234');
  const [batteryLevel] = useState(86);
  const [isCharging, setIsCharging] = useState(false);
  const [hasSimSignal, setHasSimSignal] = useState(true);

  // Zalo state
  const [contacts, setContacts] = useState<Contact[]>(INITIAL_CONTACTS);
  const [showUnknownContacts, setShowUnknownContacts] = useState(false);
  const [zaloColumns, setZaloColumns] = useState<2 | 3>(2);
  const [friendRequests, setFriendRequests] = useState<FriendRequest[]>(
    INITIAL_FRIEND_REQUESTS
  );
  const [allowElderlyAcceptFriendRequest, setAllowElderlyAcceptFriendRequest] =
    useState(false);
  const [autoSaveFamilyPhotos, setAutoSaveFamilyPhotos] = useState(false);
  const [newPhotoMessage, setNewPhotoMessage] =
    useState<NewPhotoMessageState>(INITIAL_NEW_PHOTO);
  const [missedCall, setMissedCall] =
    useState<MissedCallState>(INITIAL_MISSED_CALL);
  const [activeCallContact, setActiveCallContact] = useState<Contact>(
    INITIAL_CONTACTS[0]
  );
  const [incomingCaller, setIncomingCaller] = useState<Contact>(
    INITIAL_CONTACTS[0]
  );

  // YouTube state
  const [youtubeTopics, setYoutubeTopics] = useState<YouTubeTopic[]>(
    INITIAL_YOUTUBE_TOPICS
  );
  const [selectedTopic, setSelectedTopic] = useState<YouTubeTopic | null>(null);
  const [voiceSearchQuery, setVoiceSearchQuery] = useState<string | null>(null);
  const [activeVideo, setActiveVideo] = useState<YouTubeVideo>(
    SAMPLE_YOUTUBE_VIDEOS[0]
  );

  // Camera & Gallery state
  const [galleryPhotos, setGalleryPhotos] = useState<GalleryPhoto[]>(
    INITIAL_GALLERY_PHOTOS
  );

  // Settings, PIN & Cloud Portal state
  const [pendingPinTarget, setPendingPinTarget] = useState<'settings' | 'cloud' | null>(
    null
  );
  const [showCloudPortal, setShowCloudPortal] = useState(false);
  const [cloudSyncToast, setCloudSyncToast] = useState<string | null>(null);
  const cloudToastTimerRef = useRef<number | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState(() =>
    formatNowSeconds(new Date())
  );

  // Real-time Activity Log
  const [activityLogs, setActivityLogs] = useState<ActivityLogEntry[]>(() => [
    {
      id: 'log-init',
      timestamp: formatLogTimestamp(new Date()),
      category: 'LAUNCHER',
      detail: `Khởi động ${DEFAULT_LAUNCHER_NAME} (Mức chữ 3)`,
    },
  ]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 15000);
    return () => {
      window.clearInterval(timer);
      if (cloudToastTimerRef.current !== null) {
        window.clearTimeout(cloudToastTimerRef.current);
      }
    };
  }, []);

  const addLog = useCallback(
    (category: ActivityCategory, detail: string, holdDurationMs?: number) => {
      setActivityLogs((prev) => [
        {
          id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          timestamp: formatLogTimestamp(new Date()),
          category,
          detail,
          holdDurationMs,
        },
        ...prev,
      ]);
    },
    []
  );

  const triggerCloudToast = (message: string) => {
    setCloudSyncToast(message);
    if (cloudToastTimerRef.current !== null) {
      window.clearTimeout(cloudToastTimerRef.current);
    }
    cloudToastTimerRef.current = window.setTimeout(() => {
      setCloudSyncToast(null);
      cloudToastTimerRef.current = null;
    }, 3500);
  };

  const metrics = SIZE_CONFIGS[sizeLevel];
  const timeText = formatNowTime(now);
  const dateText = formatVietnameseDate(now);

  // Compute Zalo unread alert count for Home badge
  const familyContactIds = new Set(
    contacts.filter((c) => !c.isUnknown).map((c) => c.id)
  );
  const hasFamilyMissedCall =
    missedCall.active && familyContactIds.has(missedCall.contactId);
  const zaloAlertCount =
    (newPhotoMessage.active ? 1 : 0) + (hasFamilyMissedCall ? 1 : 0);

  // Navigation Handlers
  const goHome = (holdMs = 0, source = 'màn hình hiện tại') => {
    addLog('LAUNCHER', `Bấm nút Trang chủ từ ${source}`, holdMs);
    setScreen('home');
  };

  // Friend Request Handlers (shared by Zalo screen & Family Settings)
  const handleAcceptFriendRequest = (req: FriendRequest, holdMs?: number) => {
    const used = new Set(contacts.map((c) => c.cardColor));
    const colorPick =
      CARD_COLOR_PALETTE.find((p) => !used.has(p.bg)) ||
      CARD_COLOR_PALETTE[contacts.length % CARD_COLOR_PALETTE.length];

    const newContact: Contact = {
      id: `c-fr-${Date.now()}`,
      name: req.name,
      relation: '',
      avatar: req.avatar,
      cardColor: colorPick.bg,
      textColor: colorPick.text,
      isUnknown: false,
      cropZoom: 1,
      cropX: 50,
      cropY: 35,
      sampleCaptions: [
        `Chào bác! Tôi là ${req.name} mới kết bạn Zalo với bác đây ạ!`,
        'Bác dạo này có khỏe không ạ?',
      ],
    };

    setContacts((prev) => [...prev, newContact]);
    setFriendRequests((prev) => prev.filter((item) => item.id !== req.id));
    addLog('ZALO', `Chấp nhận lời mời kết bạn từ ${req.name}`, holdMs);
  };

  const handleDeclineFriendRequest = (req: FriendRequest, holdMs?: number) => {
    setFriendRequests((prev) => prev.filter((item) => item.id !== req.id));
    addLog('ZALO', `Từ chối lời mời kết bạn từ ${req.name}`, holdMs);
  };

  const handleSimulateNewFriendRequest = () => {
    const samples = [
      { name: 'Bác Ba Cựu Chiến Binh', avatar: ASSET_IMAGES.sonMinh },
      { name: 'Chú Sáu Tổ Dân Phố', avatar: ASSET_IMAGES.grandsonBo },
      { name: 'Cô Tư Hàng Xóm', avatar: ASSET_IMAGES.daughterLan },
    ];
    const nextSample = samples.find(
      (s) => !friendRequests.some((fr) => fr.name === s.name)
    ) || {
      name: `Người quen mới ${friendRequests.length + 1}`,
      avatar: ASSET_IMAGES.granddaughterBong,
    };
    const nextReq: FriendRequest = {
      id: `fr-${Date.now()}`,
      name: nextSample.name,
      avatar: nextSample.avatar,
      note: 'Gửi lời mời kết bạn qua số điện thoại',
      timeLabel: `Vừa gửi lúc ${formatNowTime(new Date())}`,
    };
    setFriendRequests((prev) => [nextReq, ...prev]);
    addLog('SETTINGS', `Giả lập lời mời kết bạn mới từ ${nextSample.name}`);
  };

  // YouTube videos matched by topic or voice search
  const getYouTubeVideosForView = (): {
    heading: string;
    videos: YouTubeVideo[];
  } => {
    if (voiceSearchQuery) {
      const q = voiceSearchQuery.toLowerCase();
      const matched = SAMPLE_YOUTUBE_VIDEOS.filter(
        (v) =>
          v.title.toLowerCase().includes(q) ||
          v.channel.toLowerCase().includes(q) ||
          q
            .split(' ')
            .some(
              (word) =>
                word.length > 2 && v.title.toLowerCase().includes(word)
            )
      );
      return {
        heading: `Kết quả giọng nói: "${voiceSearchQuery}"`,
        videos:
          matched.length > 0
            ? matched
            : [
                {
                  id: `voice-${Date.now()}`,
                  topicId: 'voice',
                  title: `${voiceSearchQuery} — Tuyển chọn đặc sắc cho Ông`,
                  channel: 'Tìm kiếm Giọng nói YouTube',
                  duration: '36:00',
                  durationSeconds: 2160,
                  accentColor: '#0F4C81',
                  scriptLines: [
                    `Đang phát nội dung tìm kiếm: “${voiceSearchQuery}”...`,
                    'Âm thanh rõ ràng, hình ảnh sắc nét dành riêng cho Ông.',
                  ],
                },
                ...SAMPLE_YOUTUBE_VIDEOS.slice(0, 2),
              ],
      };
    }

    if (selectedTopic) {
      const matched = SAMPLE_YOUTUBE_VIDEOS.filter(
        (v) => v.topicId === selectedTopic.id
      );
      if (matched.length > 0) {
        return { heading: selectedTopic.title, videos: matched };
      }
      return {
        heading: selectedTopic.title,
        videos: [
          {
            id: `custom-1-${selectedTopic.id}`,
            topicId: selectedTopic.id,
            title: `${selectedTopic.title} — Tuyển tập hay nhất (Phần 1)`,
            channel: 'Kênh Gia Đình Chọn Lọc',
            duration: '30:00',
            durationSeconds: 1800,
            accentColor: selectedTopic.color,
            scriptLines: [
              `Đang phát chủ đề: ${selectedTopic.title}`,
              `Từ khóa tìm kiếm: ${selectedTopic.keywords}`,
            ],
          },
          {
            id: `custom-2-${selectedTopic.id}`,
            topicId: selectedTopic.id,
            title: `${selectedTopic.title} — Chương trình dành cho người cao tuổi`,
            channel: 'Sức Khỏe & Giải Trí',
            duration: '22:45',
            durationSeconds: 1365,
            accentColor: selectedTopic.color,
            scriptLines: [
              `Chương trình ${selectedTopic.title} phát sóng rõ nét.`,
              'Chúc Ông có những phút giây thư giãn thật vui khỏe.',
            ],
          },
        ],
      };
    }

    return { heading: 'Danh sách Video', videos: SAMPLE_YOUTUBE_VIDEOS };
  };

  return (
    <>
      <TabletFrame
        timeText={timeText}
        deviceDisplayName={deviceDisplayName}
        wifiSsid={wifiSsid}
        batteryLevel={batteryLevel}
        isCharging={isCharging}
        hasSimSignal={hasSimSignal}
        sizeLevel={sizeLevel}
        pinCode={pinCode}
        cloudSyncToast={cloudSyncToast}
        onToggleCharging={() => {
          const next = !isCharging;
          setIsCharging(next);
          addLog(
            'DEVICE',
            next ? 'Cắm sạc pin máy tính bảng' : 'Rút dây sạc pin máy tính bảng'
          );
        }}
        onToggleSimSignal={() => {
          const next = !hasSimSignal;
          setHasSimSignal(next);
          addLog(
            'DEVICE',
            next
              ? 'Lắp lại SIM — Đã có sóng 4G LTE'
              : 'Giả lập rút SIM / Mất sóng di động 4G'
          );
        }}
        onTriggerNewPhoto={() => {
          const timeLabel = formatAlertTimestamp(new Date());
          const sender = contacts.find((c) => c.name === INITIAL_NEW_PHOTO.senderName);
          const isFamilySender = !sender?.isUnknown;

          if (autoSaveFamilyPhotos && isFamilySender) {
            const savedPhoto: GalleryPhoto = {
              id: `zalo-auto-${Date.now()}`,
              title: `Ảnh Zalo từ ${INITIAL_NEW_PHOTO.senderName}`,
              imageUrl: INITIAL_NEW_PHOTO.imageUrl,
              capturedAt: `Tự động lưu lúc ${formatNowTime(new Date())}`,
              source: 'zalo',
            };
            setGalleryPhotos((prev) => [savedPhoto, ...prev]);
            setNewPhotoMessage({
              ...INITIAL_NEW_PHOTO,
              active: true,
              timeLabel,
            });
            setScreen('zalo-photo');
            addLog(
              'ZALO',
              `Tự động mở và lưu ảnh mới từ người thân ${INITIAL_NEW_PHOTO.senderName} vào Thư viện ảnh`
            );
          } else {
            setNewPhotoMessage({
              ...INITIAL_NEW_PHOTO,
              active: true,
              timeLabel,
            });
            addLog('ZALO', `Giả lập: Nhận tin nhắn chứa ảnh mới từ ${INITIAL_NEW_PHOTO.senderName}`);
          }
        }}
        onTriggerMissedCall={() => {
          const family = contacts.filter((c) => !c.isUnknown);
          const caller = family[1] || family[0];
          if (caller) {
            setMissedCall({
              active: true,
              contactId: caller.id,
              timeLabel: formatAlertTimestamp(new Date()),
              expanded: false,
            });
            addLog('ZALO', `Giả lập: Tạo cuộc gọi nhỡ từ ${caller.name}`);
          }
        }}
        onClearZaloAlerts={() => {
          setNewPhotoMessage((prev) => ({ ...prev, active: false }));
          setMissedCall((prev) => ({ ...prev, active: false, expanded: false }));
          addLog('ZALO', 'Đã xóa thông báo ảnh mới và cuộc gọi nhỡ trên Zalo');
        }}
        onOpenSettingsDirect={() => {
          addLog('SETTINGS', 'Mở khóa nhanh khu vực Cài đặt tại chỗ');
          setScreen('settings');
        }}
        onOpenCloudSimulator={() => {
          addLog('CLOUD', 'Yêu cầu mở Cài đặt từ xa -> Hiện bảng nhập mã PIN');
          setPendingPinTarget('cloud');
        }}
        onResetPrototype={() => {
          setSizeLevel(3);
          setDeviceDisplayName(DEFAULT_LAUNCHER_NAME);
          setPinCode('1234');
          setHasSimSignal(true);
          setContacts(INITIAL_CONTACTS);
          setShowUnknownContacts(false);
          setZaloColumns(2);
          setFriendRequests(INITIAL_FRIEND_REQUESTS);
          setAllowElderlyAcceptFriendRequest(false);
          setAutoSaveFamilyPhotos(false);
          setNewPhotoMessage(INITIAL_NEW_PHOTO);
          setMissedCall(INITIAL_MISSED_CALL);
          setYoutubeTopics(INITIAL_YOUTUBE_TOPICS);
          setGalleryPhotos(INITIAL_GALLERY_PHOTOS);
          setPendingPinTarget(null);
          setShowCloudPortal(false);
          setScreen('home');
          addLog('LAUNCHER', 'Đặt lại toàn bộ dữ liệu nguyên mẫu về mặc định');
        }}
      >
        {screen === 'home' && (
          <HomeScreen
            metrics={metrics}
            timeText={timeText}
            dateText={dateText}
            pinCode={pinCode}
            zaloAlertCount={zaloAlertCount}
            forecast={INITIAL_ACCUWEATHER_FORECAST}
            onOpenZalo={(holdMs) => {
              addLog('ZALO', 'Mở ứng dụng Zalo từ Trang chủ', holdMs);
              setScreen('zalo');
            }}
            onOpenYouTube={(holdMs) => {
              addLog('YOUTUBE', 'Mở ứng dụng YouTube từ Trang chủ', holdMs);
              setScreen('youtube');
            }}
            onOpenCamera={(holdMs) => {
              addLog('CAMERA', 'Mở Chụp ảnh từ Trang chủ', holdMs);
              setScreen('camera');
            }}
            onUnlockSettingsRequest={() => {
              addLog(
                'SETTINGS',
                'Chạm 4 lần biểu tượng cài đặt góc màn hình -> Hiện bảng nhập mã PIN'
              );
              setPendingPinTarget('settings');
            }}
          />
        )}

        {screen === 'zalo' && (
          <ZaloScreen
            metrics={metrics}
            contacts={contacts}
            showUnknownContacts={showUnknownContacts}
            zaloColumns={zaloColumns}
            newPhotoMessage={newPhotoMessage}
            missedCall={missedCall}
            friendRequests={friendRequests}
            allowElderlyAcceptFriendRequest={allowElderlyAcceptFriendRequest}
            onGoHome={(holdMs) => goHome(holdMs, 'Zalo')}
            onViewNewPhoto={(holdMs) => {
              addLog(
                'ZALO',
                `Mở xem toàn màn hình ảnh mới từ ${newPhotoMessage.senderName}`,
                holdMs
              );
              setScreen('zalo-photo');
            }}
            onDismissNewPhoto={(holdMs) => {
              setNewPhotoMessage((prev) => ({ ...prev, active: false }));
              addLog(
                'ZALO',
                `Bấm Bỏ qua thông báo ảnh mới từ ${newPhotoMessage.senderName}`,
                holdMs
              );
            }}
            onDismissMissedCall={(holdMs) => {
              const caller = contacts.find((c) => c.id === missedCall.contactId);
              setMissedCall((prev) => ({
                ...prev,
                active: false,
                expanded: false,
              }));
              addLog(
                'ZALO',
                `Bấm Bỏ qua cuộc gọi nhỡ (${caller?.name || 'Người thân'})`,
                holdMs
              );
            }}
            onCallContact={(contact, holdMs, fromMissedCall) => {
              setActiveCallContact(contact);
              if (fromMissedCall) {
                setMissedCall((prev) => ({
                  ...prev,
                  active: false,
                  expanded: false,
                }));
                addLog(
                  'ZALO',
                  `Bấm Gọi lại từ thông báo gọi nhỡ -> Gọi video cho ${contact.name}`,
                  holdMs
                );
              } else {
                addLog('ZALO', `Gọi video ngay cho ${contact.name}`, holdMs);
              }
              setScreen('zalo-call');
            }}
            onAcceptFriendRequest={handleAcceptFriendRequest}
            onDeclineFriendRequest={handleDeclineFriendRequest}
            onTestIncomingCall={(holdMs) => {
              const family = contacts.filter((c) => !c.isUnknown);
              const caller = family[0] || contacts[0];
              setIncomingCaller(caller);
              addLog(
                'ZALO',
                `Kích hoạt màn hình Test cuộc gọi đến từ ${caller.name}`,
                holdMs
              );
              setScreen('zalo-incoming');
            }}
          />
        )}

        {screen === 'zalo-photo' && (
          <ZaloPhotoScreen
            metrics={metrics}
            photo={newPhotoMessage}
            onGoHome={(holdMs) => {
              setNewPhotoMessage((prev) => ({ ...prev, active: false }));
              goHome(holdMs, 'Xem ảnh mới Zalo');
            }}
            onBackToZalo={(holdMs) => {
              setNewPhotoMessage((prev) => ({ ...prev, active: false }));
              addLog('ZALO', 'Đã xem xong ảnh mới, quay lại Zalo', holdMs);
              setScreen('zalo');
            }}
          />
        )}

        {screen === 'zalo-incoming' && (
          <ZaloIncomingCallScreen
            metrics={metrics}
            caller={incomingCaller}
            onAccept={(holdMs) => {
              setActiveCallContact(incomingCaller);
              addLog(
                'ZALO',
                `Bấm TRẢ LỜI cuộc gọi video từ ${incomingCaller.name}`,
                holdMs
              );
              setScreen('zalo-call');
            }}
            onDecline={(holdMs) => {
              addLog(
                'ZALO',
                `Bấm TỪ CHỐI cuộc gọi đến từ ${incomingCaller.name}`,
                holdMs
              );
              setScreen('zalo');
            }}
          />
        )}

        {screen === 'zalo-call' && (
          <ZaloVideoCallScreen
            metrics={metrics}
            contact={activeCallContact}
            onEndCallToZalo={(holdMs) => {
              addLog(
                'ZALO',
                `Bấm Dập máy kết thúc cuộc gọi với ${activeCallContact.name}`,
                holdMs
              );
              setScreen('zalo');
            }}
            onEndCallToHome={(holdMs) => {
              addLog(
                'ZALO',
                `Xác nhận Có dập máy cuộc gọi với ${activeCallContact.name} và về Trang chủ`,
                holdMs
              );
              setScreen('home');
            }}
            onLogAction={(detail, holdMs) => addLog('ZALO', detail, holdMs)}
          />
        )}

        {screen === 'youtube' && (
          <YouTubeScreen
            metrics={metrics}
            topics={youtubeTopics}
            onGoHome={(holdMs) => goHome(holdMs, 'YouTube')}
            onSelectTopic={(topic, holdMs) => {
              setSelectedTopic(topic);
              setVoiceSearchQuery(null);
              addLog('YOUTUBE', `Chọn chủ đề YouTube: ${topic.title}`, holdMs);
              setScreen('youtube-list');
            }}
            onVoiceSearchMatch={(query, holdMs) => {
              setVoiceSearchQuery(query);
              setSelectedTopic(null);
              addLog('YOUTUBE', `Tìm kiếm giọng nói YouTube: "${query}"`, holdMs);
              setScreen('youtube-list');
            }}
            onLogAction={(detail, holdMs) => addLog('YOUTUBE', detail, holdMs)}
          />
        )}

        {screen === 'youtube-list' && (
          <YouTubeListScreen
            metrics={metrics}
            headingTitle={getYouTubeVideosForView().heading}
            videos={getYouTubeVideosForView().videos}
            onGoHome={(holdMs) => goHome(holdMs, 'Danh sách YouTube')}
            onGoBack={(holdMs) => {
              addLog('YOUTUBE', 'Quay lại màn hình chọn chủ đề YouTube', holdMs);
              setScreen('youtube');
            }}
            onSelectVideo={(video, holdMs) => {
              setActiveVideo(video);
              addLog('YOUTUBE', `Mở phát video: ${video.title}`, holdMs);
              setScreen('youtube-player');
            }}
          />
        )}

        {screen === 'youtube-player' && (
          <YouTubePlayerScreen
            metrics={metrics}
            video={activeVideo}
            onGoHome={(holdMs) => goHome(holdMs, 'Trình phát YouTube')}
            onGoBack={(holdMs) => {
              addLog('YOUTUBE', 'Quay lại danh sách video YouTube', holdMs);
              setScreen('youtube-list');
            }}
            onLogAction={(detail, holdMs) => addLog('YOUTUBE', detail, holdMs)}
          />
        )}

        {screen === 'camera' && (
          <CameraScreen
            metrics={metrics}
            onGoHome={(holdMs) => goHome(holdMs, 'Chụp ảnh')}
            onCapturePhoto={(isFront, holdMs, edgeSource) => {
              const newPhoto: GalleryPhoto = {
                id: `cam-${Date.now()}`,
                title: isFront
                  ? 'Ảnh tự chụp (Camera trước)'
                  : 'Ảnh sân vườn vừa chụp (Camera sau)',
                imageUrl: isFront
                  ? ASSET_IMAGES.sonMinh
                  : ASSET_IMAGES.gardenView,
                capturedAt: `Vừa chụp lúc ${formatNowTime(new Date())}`,
                source: 'camera',
              };
              setGalleryPhotos((prev) => [newPhoto, ...prev]);
              addLog(
                'CAMERA',
                `Chụp ảnh mới bằng ${isFront ? 'Camera trước' : 'Camera sau'}${
                  edgeSource ? ` (nút ${edgeSource})` : ''
                }`,
                holdMs
              );
            }}
            onOpenGallery={(holdMs) => {
              addLog('CAMERA', 'Mở xem ảnh đã chụp', holdMs);
              setScreen('gallery');
            }}
            onLogAction={(detail, holdMs) => addLog('CAMERA', detail, holdMs)}
          />
        )}

        {screen === 'gallery' && (
          <GalleryScreen
            metrics={metrics}
            photos={galleryPhotos}
            onGoHome={(holdMs) => goHome(holdMs, 'Xem ảnh')}
            onGoToCamera={(holdMs) => {
              addLog('CAMERA', 'Bấm Chụp tiếp quay lại màn hình Chụp ảnh', holdMs);
              setScreen('camera');
            }}
            onLogAction={(detail, holdMs) => addLog('CAMERA', detail, holdMs)}
          />
        )}

        {screen === 'settings' && (
          <FamilySettingsScreen
            sizeLevel={sizeLevel}
            deviceDisplayName={deviceDisplayName}
            lastSyncedAt={lastSyncedAt}
            showUnknownContacts={showUnknownContacts}
            zaloColumns={zaloColumns}
            allowElderlyAcceptFriendRequest={allowElderlyAcceptFriendRequest}
            autoSaveFamilyPhotos={autoSaveFamilyPhotos}
            friendRequests={friendRequests}
            contacts={contacts}
            youtubeTopics={youtubeTopics}
            activityLogs={activityLogs}
            onChangeSizeLevel={(lvl) => {
              setSizeLevel(lvl);
              addLog(
                'SETTINGS',
                `Thay đổi kích thước nút bấm & chữ sang Mức ${lvl}`
              );
            }}
            onChangeDeviceDisplayName={(name) => {
              setDeviceDisplayName(name);
              addLog(
                'SETTINGS',
                name.trim()
                  ? `Đổi tên thanh trạng thái thành "${name.trim()}"`
                  : 'Ẩn tên hiển thị trên thanh trạng thái phía trên'
              );
            }}
            onChangePinCode={(nextPin) => {
              setPinCode(nextPin);
              addLog('SETTINGS', 'Đã thay đổi mã PIN bảo vệ Cài đặt');
            }}
            onTestPinModal={() => {
              addLog('SETTINGS', 'Mở kiểm thử bảng nhập mã PIN');
              setPendingPinTarget('settings');
            }}
            onSyncCloud={() => {
              const ts = formatNowSeconds(new Date());
              setLastSyncedAt(ts);
              addLog('CLOUD', 'Đồng bộ cấu hình gia đình lên Cloud thành công');
            }}
            onOpenCloudSimulator={() => {
              addLog('CLOUD', 'Yêu cầu mở Cài đặt từ xa -> Hiện bảng nhập mã PIN');
              setPendingPinTarget('cloud');
            }}
            onExitToStockHome={() => {
              addLog('LAUNCHER', `Thoát "${DEFAULT_LAUNCHER_NAME}" về Home Android gốc`);
              setScreen('stock-home');
            }}
            onBackToElderlyHome={() => {
              addLog('SETTINGS', 'Đóng Cài đặt tại chỗ, về màn hình của Ông');
              setScreen('home');
            }}
            onToggleUnknownContacts={(val) => {
              setShowUnknownContacts(val);
              addLog(
                'SETTINGS',
                val
                  ? 'Bật hiển thị contact lạ trong Zalo'
                  : 'Tắt hiển thị contact lạ trong Zalo'
              );
            }}
            onChangeZaloColumns={(cols) => {
              setZaloColumns(cols);
              addLog('SETTINGS', `Chuyển bố cục danh sách Zalo sang ${cols} cột`);
            }}
            onToggleAllowElderlyFriendAccept={(val) => {
              setAllowElderlyAcceptFriendRequest(val);
              addLog(
                'SETTINGS',
                val
                  ? 'Bật cho phép cụ tự chấp nhận kết bạn trên Zalo'
                  : 'Tắt tự chấp nhận kết bạn trên màn hình Ông'
              );
            }}
            onToggleAutoSaveFamilyPhotos={(val) => {
              setAutoSaveFamilyPhotos(val);
              addLog(
                'SETTINGS',
                val
                  ? 'Bật Tự động lưu ảnh từ người thân trên Zalo'
                  : 'Tắt Tự động lưu ảnh từ người thân trên Zalo'
              );
            }}
            onSimulateNewFriendRequest={handleSimulateNewFriendRequest}
            onAcceptFriendRequest={(req) => handleAcceptFriendRequest(req)}
            onDeclineFriendRequest={(req) => handleDeclineFriendRequest(req)}
            onSaveContact={(contact) => {
              setContacts((prev) => {
                const exists = prev.some((c) => c.id === contact.id);
                return exists
                  ? prev.map((c) => (c.id === contact.id ? contact : c))
                  : [...prev, contact];
              });
              addLog('SETTINGS', `Lưu thông tin Contact Zalo: ${contact.name}`);
            }}
            onDeleteContact={(id) => {
              const target = contacts.find((c) => c.id === id);
              setContacts((prev) => prev.filter((c) => c.id !== id));
              addLog('SETTINGS', `Xóa Contact Zalo: ${target?.name || id}`);
            }}
            onResetContactColors={() => {
              setContacts((prev) =>
                prev.map((c, idx) => {
                  const pick =
                    CARD_COLOR_PALETTE[idx % CARD_COLOR_PALETTE.length];
                  return {
                    ...c,
                    cardColor: pick.bg,
                    textColor: pick.text,
                  };
                })
              );
              addLog(
                'SETTINGS',
                'Đặt lại màu mặc định không trùng nhau cho toàn bộ Contact Zalo'
              );
            }}
            onSaveTopic={(topic) => {
              setYoutubeTopics((prev) => {
                const exists = prev.some((t) => t.id === topic.id);
                return exists
                  ? prev.map((t) => (t.id === topic.id ? topic : t))
                  : [...prev, topic];
              });
              addLog('SETTINGS', `Lưu chủ đề YouTube: ${topic.title}`);
            }}
            onDeleteTopic={(id) => {
              const target = youtubeTopics.find((t) => t.id === id);
              setYoutubeTopics((prev) => prev.filter((t) => t.id !== id));
              addLog('SETTINGS', `Xóa chủ đề YouTube: ${target?.title || id}`);
            }}
            onResetTopicColors={() => {
              setYoutubeTopics((prev) =>
                prev.map((t, idx) => {
                  const pick =
                    CARD_COLOR_PALETTE[idx % CARD_COLOR_PALETTE.length];
                  return {
                    ...t,
                    color: pick.bg,
                    textColor: pick.text,
                  };
                })
              );
              addLog(
                'SETTINGS',
                'Đặt lại màu mặc định không trùng nhau cho các chủ đề YouTube'
              );
            }}
            onClearLogs={() => {
              setActivityLogs([
                {
                  id: `log-clear-${Date.now()}`,
                  timestamp: formatLogTimestamp(new Date()),
                  category: 'SETTINGS',
                  detail: 'Đã xóa nhật ký cũ',
                },
              ]);
            }}
          />
        )}

        {screen === 'stock-home' && (
          <StockHomeScreen
            onReturnToElderlyLauncher={() => {
              addLog('LAUNCHER', `Kích hoạt lại "${DEFAULT_LAUNCHER_NAME}" từ Home Android gốc`);
              setScreen('home');
            }}
          />
        )}

        {/* Shared Admin PIN Modal for both Local Settings and Remote Settings */}
        {pendingPinTarget !== null && (
          <PinModal
            expectedPin={pinCode}
            title={
              pendingPinTarget === 'cloud'
                ? 'Xác thực vào Cài đặt từ xa'
                : 'Cài đặt Giao diện Các cụ'
            }
            onSuccess={() => {
              const target = pendingPinTarget;
              setPendingPinTarget(null);
              if (target === 'cloud') {
                addLog('CLOUD', 'Nhập đúng mã PIN -> Mở Cài đặt từ xa "Giao diện Các cụ"');
                setShowCloudPortal(true);
              } else {
                addLog('SETTINGS', 'Nhập đúng mã PIN -> Vào CÀI ĐẶT TẠI CHỖ');
                setScreen('settings');
              }
            }}
            onCancel={() => {
              const target = pendingPinTarget;
              setPendingPinTarget(null);
              addLog(
                target === 'cloud' ? 'CLOUD' : 'SETTINGS',
                target === 'cloud'
                  ? 'Hủy nhập mã PIN vào Cài đặt từ xa'
                  : 'Đóng bảng nhập mã PIN'
              );
            }}
          />
        )}
      </TabletFrame>

      {/* Simulated Cloud Remote Configuration Website */}
      {showCloudPortal && (
        <CloudPortalModal
          currentSizeLevel={sizeLevel}
          currentDisplayName={deviceDisplayName}
          currentShowUnknown={showUnknownContacts}
          currentZaloColumns={zaloColumns}
          allowElderlyAcceptFriendRequest={allowElderlyAcceptFriendRequest}
          autoSaveFamilyPhotos={autoSaveFamilyPhotos}
          friendRequests={friendRequests}
          currentScreen={screen}
          currentContacts={contacts}
          currentTopics={youtubeTopics}
          activityLogs={activityLogs}
          onChangePinCode={(nextPin) => {
            setPinCode(nextPin);
            addLog('CLOUD', 'Đã thay đổi mã PIN bảo vệ Cài đặt từ xa');
          }}
          onToggleAllowElderlyFriendAccept={(val) => {
            setAllowElderlyAcceptFriendRequest(val);
            addLog(
              'CLOUD',
              val
                ? 'Bật cho phép cụ tự chấp nhận kết bạn từ Cài đặt từ xa'
                : 'Tắt tự chấp nhận kết bạn từ Cài đặt từ xa'
            );
          }}
          onSimulateNewFriendRequest={handleSimulateNewFriendRequest}
          onAcceptFriendRequest={(req) => handleAcceptFriendRequest(req)}
          onDeclineFriendRequest={(req) => handleDeclineFriendRequest(req)}
          onPushToTablet={(payload) => {
            setSizeLevel(payload.sizeLevel);
            setDeviceDisplayName(payload.deviceDisplayName);
            setShowUnknownContacts(payload.showUnknownContacts);
            setZaloColumns(payload.zaloColumns);
            setAutoSaveFamilyPhotos(payload.autoSaveFamilyPhotos);
            setContacts(payload.contacts);
            setYoutubeTopics(payload.youtubeTopics);
            const ts = formatNowSeconds(new Date());
            setLastSyncedAt(ts);
            addLog(
              'CLOUD',
              `Update máy các cụ từ Cài đặt từ xa (Mức ${payload.sizeLevel}, ${payload.zaloColumns} cột, ${payload.contacts.length} contact, ${payload.youtubeTopics.length} chủ đề)`
            );
            triggerCloudToast('Đã cập nhật cấu hình mới từ Cài đặt từ xa');
          }}
          onRemoteSwitchLauncher={(target) => {
            setScreen(target);
            addLog(
              'CLOUD',
              target === 'stock-home'
                ? 'Chuyển máy sang Home Android mặc định từ Cổng hỗ trợ từ xa'
                : `Bật lại "${DEFAULT_LAUNCHER_NAME}" từ Cổng hỗ trợ từ xa`
            );
            triggerCloudToast(
              target === 'stock-home'
                ? 'Đã chuyển sang Android Home mặc định'
                : `Đã bật lại ${DEFAULT_LAUNCHER_NAME}`
            );
          }}
          onClearLogs={() => {
            setActivityLogs([
              {
                id: `log-clear-${Date.now()}`,
                timestamp: formatLogTimestamp(new Date()),
                category: 'CLOUD',
                detail: 'Đã xóa nhật ký từ Cổng hỗ trợ từ xa',
              },
            ]);
          }}
          onClose={() => setShowCloudPortal(false)}
        />
      )}
    </>
  );
}
