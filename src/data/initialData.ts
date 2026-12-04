import {
  AccuWeatherSlot,
  Contact,
  FriendRequest,
  GalleryPhoto,
  MissedCallState,
  NewPhotoMessageState,
  SizeLevel,
  SizeMetrics,
  YouTubeTopic,
  YouTubeVideo,
} from '../types';

export const DEFAULT_LAUNCHER_NAME = 'Giao diện Các cụ';
export const DEFAULT_WIFI_SSID = '402NK';

export const ASSET_IMAGES = {
  sonMinh: '/src/assets/images/avatar_son_minh_1796303065015.jpg',
  daughterLan: '/src/assets/images/avatar_daughter_lan_1796303066104.jpg',
  grandsonBo: '/src/assets/images/avatar_grandson_bo_1796303066410.jpg',
  granddaughterBong: '/src/assets/images/avatar_granddaughter_bong_1796303066165.jpg',
  familyPhoto: '/src/assets/images/zalo_family_photo_1796303066839.jpg',
  gardenView: '/src/assets/images/camera_garden_view_1796303066229.jpg',
};

export const SIZE_CONFIGS: Record<SizeLevel, SizeMetrics> = {
  1: {
    level: 1,
    label: 'Mức 1 — Tiêu chuẩn',
    description: 'Chữ & nút rõ ràng vừa phải',
    homeTitlePx: 28,
    homeSubPx: 16,
    homeIconPx: 48,
    headingPx: 22,
    buttonTextPx: 18,
    buttonSubPx: 14,
    buttonIconPx: 26,
    captionPx: 20,
    avatarPx: 76,
    navButtonHeightPx: 54,
    cardPaddingPx: 14,
    gridGapPx: 14,
  },
  2: {
    level: 2,
    label: 'Mức 2 — Lớn',
    description: 'Dễ đọc hơn cho người lớn tuổi',
    homeTitlePx: 34,
    homeSubPx: 18,
    homeIconPx: 56,
    headingPx: 26,
    buttonTextPx: 21,
    buttonSubPx: 15,
    buttonIconPx: 32,
    captionPx: 24,
    avatarPx: 88,
    navButtonHeightPx: 62,
    cardPaddingPx: 16,
    gridGapPx: 16,
  },
  3: {
    level: 3,
    label: 'Mức 3 — Rất lớn (Khuyên dùng)',
    description: 'Tối ưu cho mắt kém & ngón tay run',
    homeTitlePx: 40,
    homeSubPx: 21,
    homeIconPx: 66,
    headingPx: 30,
    buttonTextPx: 24,
    buttonSubPx: 17,
    buttonIconPx: 38,
    captionPx: 28,
    avatarPx: 100,
    navButtonHeightPx: 70,
    cardPaddingPx: 18,
    gridGapPx: 18,
  },
  4: {
    level: 4,
    label: 'Mức 4 — Siêu lớn',
    description: 'Chữ đại, nút cực to, dễ bấm tối đa',
    homeTitlePx: 46,
    homeSubPx: 23,
    homeIconPx: 76,
    headingPx: 34,
    buttonTextPx: 28,
    buttonSubPx: 19,
    buttonIconPx: 44,
    captionPx: 32,
    avatarPx: 112,
    navButtonHeightPx: 78,
    cardPaddingPx: 20,
    gridGapPx: 20,
  },
  5: {
    level: 5,
    label: 'Mức 5 — Cực đại (90+)',
    description: 'Cỡ chữ & biểu tượng lớn nhất toàn màn hình',
    homeTitlePx: 52,
    homeSubPx: 25,
    homeIconPx: 84,
    headingPx: 38,
    buttonTextPx: 31,
    buttonSubPx: 21,
    buttonIconPx: 50,
    captionPx: 36,
    avatarPx: 124,
    navButtonHeightPx: 86,
    cardPaddingPx: 22,
    gridGapPx: 22,
  },
};

// 20 High-Contrast Basic Colors: 10 rich/dark (white text) + 10 bright/vivid (dark ink text)
export const CARD_COLOR_PALETTE = [
  // 10 Rich / Dark colors
  { name: 'Xanh Dương Đậm', bg: '#0F4C81', text: '#FFFFFF' },
  { name: 'Xanh Ngọc Đậm', bg: '#0F766E', text: '#FFFFFF' },
  { name: 'Tím Mận', bg: '#6D28D9', text: '#FFFFFF' },
  { name: 'Nâu Vàng Ấm', bg: '#92400E', text: '#FFFFFF' },
  { name: 'Đỏ Đô', bg: '#991B1B', text: '#FFFFFF' },
  { name: 'Xanh Lá Đậm', bg: '#166534', text: '#FFFFFF' },
  { name: 'Chàm Sẫm', bg: '#312E81', text: '#FFFFFF' },
  { name: 'Hồng Mận', bg: '#9D174D', text: '#FFFFFF' },
  { name: 'Xanh Cổ Vịt', bg: '#155E75', text: '#FFFFFF' },
  { name: 'Xám Chì Đậm', bg: '#334155', text: '#FFFFFF' },
  // 10 Bright / Vivid colors
  { name: 'Xanh Trời Sáng', bg: '#38BDF8', text: '#0F172A' },
  { name: 'Xanh Bạc Hà Sáng', bg: '#2DD4BF', text: '#0F172A' },
  { name: 'Xanh Lá Tươi', bg: '#4ADE80', text: '#0F172A' },
  { name: 'Vàng Chanh Tươi', bg: '#FACC15', text: '#0F172A' },
  { name: 'Cam Tươi', bg: '#FB923C', text: '#0F172A' },
  { name: 'Hồng San Hô Sáng', bg: '#FB7185', text: '#0F172A' },
  { name: 'Tím Oải Hương Sáng', bg: '#C084FC', text: '#0F172A' },
  { name: 'Vàng Mơ Sáng', bg: '#FDE047', text: '#0F172A' },
  { name: 'Xanh Cốm Tươi', bg: '#A3E635', text: '#0F172A' },
  { name: 'Hồng Phấn Sáng', bg: '#F472B6', text: '#0F172A' },
];

export function getContrastTextColor(bgHex: string): string {
  const match = CARD_COLOR_PALETTE.find(
    (c) => c.bg.toLowerCase() === bgHex.toLowerCase()
  );
  if (match) return match.text;
  const hex = bgHex.replace('#', '');
  if (hex.length !== 6) return '#FFFFFF';
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.58 ? '#0F172A' : '#FFFFFF';
}

export const INITIAL_ACCUWEATHER_FORECAST: {
  tonight: AccuWeatherSlot;
  tomorrowMorning: AccuWeatherSlot;
} = {
  tonight: {
    label: 'Tối nay',
    tempC: 19,
    condition: 'rain',
    summary: 'Có mưa rào nhẹ',
  },
  tomorrowMorning: {
    label: 'Sáng mai',
    tempC: 21,
    condition: 'cloudy',
    summary: 'Nhiều mây, trời mát',
  },
};

export const INITIAL_CONTACTS: Contact[] = [
  {
    id: 'c-lan',
    name: 'Con gái Lan',
    relation: '',
    avatar: ASSET_IMAGES.daughterLan,
    cardColor: '#0F766E',
    textColor: '#FFFFFF',
    isUnknown: false,
    cropZoom: 1,
    cropX: 50,
    cropY: 35,
    sampleCaptions: [
      'Bố ơi! Hôm nay bố ăn sáng chưa? Con Lan đây ạ!',
      'Trời ngoài này hơi se lạnh, bố nhớ mặc thêm áo len nha bố.',
      'Chiều nay con đi làm về sớm sẽ mua cháo nóng qua biếu bố.',
      'Bố có thấy chữ trên màn hình rõ không bố? Bố cứ bấm từ từ thôi nhé!',
    ],
  },
  {
    id: 'c-minh',
    name: 'Con trai Minh',
    relation: '',
    avatar: ASSET_IMAGES.sonMinh,
    cardColor: '#0F4C81',
    textColor: '#FFFFFF',
    isUnknown: false,
    cropZoom: 1,
    cropX: 50,
    cropY: 35,
    sampleCaptions: [
      'Con chào bố ạ! Dạo này chân bố còn nhức khi trở trời không bố?',
      'Cuối tuần này cả nhà con bay ra thăm bố với các cháu đấy!',
      'Bố nhớ uống thuốc huyết áp buổi sáng đầy đủ nhé bố.',
      'Con vừa gửi ảnh cả nhà ăn cơm lên Zalo cho bố xem rồi đó!',
    ],
  },
  {
    id: 'c-bo',
    name: 'Cháu nội Bo',
    relation: '',
    avatar: ASSET_IMAGES.grandsonBo,
    cardColor: '#6D28D9',
    textColor: '#FFFFFF',
    isUnknown: false,
    cropZoom: 1,
    cropX: 50,
    cropY: 35,
    sampleCaptions: [
      'Ông nội ơi! Cháu Bo mới thi xong môn cuối rồi ông ạ!',
      'Chủ nhật này cháu sang dọn vườn và uống trà với ông nhé!',
      'Ông nhìn cháu xem hôm nay cháu cắt tóc gọn gàng chưa nè ông!',
    ],
  },
  {
    id: 'c-bong',
    name: 'Cháu ngoại Bống',
    relation: '',
    avatar: ASSET_IMAGES.granddaughterBong,
    cardColor: '#92400E',
    textColor: '#FFFFFF',
    isUnknown: false,
    cropZoom: 1,
    cropX: 50,
    cropY: 35,
    sampleCaptions: [
      'Ông ơi ông! Hôm nay cháu Bống được cô giáo khen điểm 10 Toán đấy!',
      'Cháu hát cho ông nghe bài cháu mới tập ở trường nhé!',
      'Ông giữ gìn sức khỏe, thứ Bảy cháu sang ăn cơm với ông ạ!',
    ],
  },
  {
    id: 'c-doctor',
    name: 'Bác sĩ Hùng',
    relation: 'Phòng khám Lão khoa',
    avatar: '',
    cardColor: '#334155',
    textColor: '#FFFFFF',
    isUnknown: true,
    cropZoom: 1,
    cropX: 50,
    cropY: 50,
    sampleCaptions: [
      'Chào bác! Bác nhớ đo huyết áp buổi sáng và uống đủ nước ấm nhé.',
      'Thứ Năm tuần sau mời bác tái khám định kỳ lúc 9 giờ sáng ạ.',
    ],
  },
  {
    id: 'c-stranger',
    name: 'Số lạ 0903 812 456',
    relation: 'Liên hệ ngoài danh bạ',
    avatar: '',
    cardColor: '#475569',
    textColor: '#FFFFFF',
    isUnknown: true,
    cropZoom: 1,
    cropX: 50,
    cropY: 50,
    sampleCaptions: ['Alo, xin lỗi có phải số máy nhà bác không ạ?'],
  },
];

export const INITIAL_FRIEND_REQUESTS: FriendRequest[] = [
  {
    id: 'fr-1',
    name: 'Cô Tư Hàng Xóm',
    avatar: ASSET_IMAGES.daughterLan,
    note: 'Gửi lời mời kết bạn qua số điện thoại',
    timeLabel: 'Vừa gửi lúc 09:15',
  },
];

export const INITIAL_NEW_PHOTO: NewPhotoMessageState = {
  active: true,
  senderName: 'Con gái Lan',
  caption: 'Cả nhà sum họp cuối tuần chúc Ông luôn mạnh khỏe!',
  imageUrl: ASSET_IMAGES.familyPhoto,
  timeLabel: 'Vừa gửi lúc 08:25',
};

export const INITIAL_MISSED_CALL: MissedCallState = {
  active: true,
  contactId: 'c-minh',
  timeLabel: 'Gọi nhỡ lúc 08:10 sáng nay',
  expanded: false,
};

export const INITIAL_YOUTUBE_TOPICS: YouTubeTopic[] = [
  {
    id: 't-cailuong',
    title: 'Cải lương xưa',
    keywords: 'cải lương cổ nhạc hồ quảng lan và điệp',
    color: '#991B1B',
    icon: 'music',
  },
  {
    id: 't-bolero',
    title: 'Nhạc Bolero',
    keywords: 'nhạc vàng bolero trữ tình xưa',
    color: '#0F4C81',
    icon: 'radio',
  },
  {
    id: 't-thoisu',
    title: 'Thời sự VTV',
    keywords: 'thời sự vtv1 tin tức hôm nay dự báo thời tiết',
    color: '#166534',
    icon: 'tv',
  },
  {
    id: 't-lichsu',
    title: 'Kể chuyện lịch sử',
    keywords: 'kể chuyện lịch sử việt nam danh nhân',
    color: '#92400E',
    icon: 'book',
  },
  {
    id: 't-giadinh',
    title: 'Video gia đình',
    keywords: 'gia đình cháu ngoại sinh nhật kỷ niệm',
    color: '#6D28D9',
    icon: 'heart',
  },
];

export const SAMPLE_YOUTUBE_VIDEOS: YouTubeVideo[] = [
  {
    id: 'v-1',
    topicId: 't-cailuong',
    title: 'Chuyện Tình Lan Và Điệp (Tuồng Cải Lương Kinh Điển)',
    channel: 'Sân Khấu Cổ Nhạc Nam Bộ',
    duration: '45:20',
    durationSeconds: 2720,
    accentColor: '#991B1B',
    scriptLines: [
      '♪ Tiếng đờn kìm réo rắt mở màn tuồng cổ...',
      '“Lan ơi! Dù sông cạn đá mòn, nghĩa tình xưa vẫn vẹn nguyên...”',
      '♪ Vọng cổ câu 1 — Nghệ sĩ ưu tú trình bày đầy truyền cảm...',
    ],
  },
  {
    id: 'v-2',
    topicId: 't-cailuong',
    title: 'Trích Đoạn Bên Cầu Dệt Lụa — Bản Thu Âm 1978',
    channel: 'Kho Tàng Cải Lương Xưa',
    duration: '32:15',
    durationSeconds: 1935,
    accentColor: '#7F1D1D',
    scriptLines: [
      '♪ Nhạc dạo cổ phong êm dịu vang lên...',
      '“Trần Minh thuở hàn vi nơi quê nghèo dệt lụa...”',
      '♪ Khán giả vỗ tay tán thưởng câu vọng cổ ngân dài...',
    ],
  },
  {
    id: 'v-3',
    topicId: 't-bolero',
    title: 'Liên Khúc Nhạc Vàng Bolero Bất Hủ Trước 1975',
    channel: 'Kỷ Niệm Xưa Bolero',
    duration: '58:10',
    durationSeconds: 3490,
    accentColor: '#0F4C81',
    scriptLines: [
      '♪ Duyên Phận — Giọng ca ngọt ngào sâu lắng...',
      '♪ Thành Phố Buồn — Tiếng guitar thùng mộc mạc...',
      '♪ Về Đâu Mái Tóc Người Thương — Giai điệu êm ái dễ ngủ...',
    ],
  },
  {
    id: 'v-4',
    topicId: 't-bolero',
    title: 'Tuyển Tập Nhạc Trịnh & Bolero Nhẹ Nhàng Buổi Chiều',
    channel: 'Âm Nhạc Cho Người Lớn Tuổi',
    duration: '40:00',
    durationSeconds: 2400,
    accentColor: '#1E3A8A',
    scriptLines: [
      '♪ Diễm Xưa — Mưa vẫn mưa bay trên tầng tháp cổ...',
      '♪ Hạ Trắng — Nắng thủy tinh dịu nhẹ qua hiên nhà...',
    ],
  },
  {
    id: 'v-5',
    topicId: 't-thoisu',
    title: 'Bản Tin Thời Sự Sáng & Dự Báo Thời Tiết Toàn Quốc',
    channel: 'Đài Truyền Hình VTV1',
    duration: '24:30',
    durationSeconds: 1470,
    accentColor: '#166534',
    scriptLines: [
      'Phát thanh viên: Kính chào quý khán giả đang theo dõi bản tin sáng.',
      'Thời tiết miền Bắc hôm nay trời nắng nhẹ, tối có mưa nhỏ 19 độ C.',
      'Lời khuyên sức khỏe: Người cao tuổi nên giữ ấm cổ và uống nước ấm.',
    ],
  },
  {
    id: 'v-6',
    topicId: 't-lichsu',
    title: 'Hào Khí Đông A — Ba Lần Kháng Chiến Chống Nguyên Mông',
    channel: 'Lịch Sử Việt Nam Kể Chuyện',
    duration: '28:45',
    durationSeconds: 1725,
    accentColor: '#92400E',
    scriptLines: [
      'Người kể chuyện: Năm 1284, Hội nghị Diên Hồng vang vọng lời thề quyết thắng...',
      'Hưng Đạo Đại Vương Trần Quốc Tuấn soạn Hịch Tướng Sĩ khích lệ ba quân...',
      'Chiến thắng Bạch Đằng năm 1288 mãi ghi dấu son chói lọi trong sử vàng.',
    ],
  },
  {
    id: 'v-7',
    topicId: 't-giadinh',
    title: 'Kỷ Niệm Mừng Thọ Ông 90 Tuổi & Các Cháu Hát Tặng',
    channel: 'Kho Lưu Trữ Gia Đình',
    duration: '12:18',
    durationSeconds: 738,
    accentColor: '#6D28D9',
    thumbnailUrl: ASSET_IMAGES.familyPhoto,
    scriptLines: [
      'Cháu Bống & Cháu Bo: “Chúc Ông sống lâu trăm tuổi, vui khỏe bên con cháu!”',
      'Con gái Lan: Cả nhà cùng thổi nến và chụp ảnh kỷ niệm bên mâm cơm sum vầy.',
    ],
  },
];

export const INITIAL_GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'g-1',
    title: 'Ảnh cả nhà sum họp cuối tuần (Zalo gửi)',
    imageUrl: ASSET_IMAGES.familyPhoto,
    capturedAt: 'Hôm nay · 08:25',
    source: 'zalo',
  },
  {
    id: 'g-2',
    title: 'Góc sân vườn & bàn trà sáng nay',
    imageUrl: ASSET_IMAGES.gardenView,
    capturedAt: 'Hôm qua · 07:40',
    source: 'sample',
  },
  {
    id: 'g-3',
    title: 'Cháu ngoại Bống cười tươi',
    imageUrl: ASSET_IMAGES.granddaughterBong,
    capturedAt: 'Tuần trước',
    source: 'sample',
  },
];
