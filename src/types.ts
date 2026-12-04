export type SizeLevel = 1 | 2 | 3 | 4 | 5;

export type ScreenId =
  | 'home'
  | 'zalo'
  | 'zalo-photo'
  | 'zalo-incoming'
  | 'zalo-call'
  | 'youtube'
  | 'youtube-list'
  | 'youtube-player'
  | 'camera'
  | 'gallery'
  | 'settings'
  | 'stock-home';

export interface SizeMetrics {
  level: SizeLevel;
  label: string;
  description: string;
  homeTitlePx: number;
  homeSubPx: number;
  homeIconPx: number;
  headingPx: number;
  buttonTextPx: number;
  buttonSubPx: number;
  buttonIconPx: number;
  captionPx: number;
  avatarPx: number;
  navButtonHeightPx: number;
  cardPaddingPx: number;
  gridGapPx: number;
}

export interface Contact {
  id: string;
  name: string;
  relation: string;
  avatar: string;
  cardColor: string;
  textColor: string;
  isUnknown?: boolean;
  cropZoom?: number;
  cropX?: number;
  cropY?: number;
  sampleCaptions: string[];
}

export interface FriendRequest {
  id: string;
  name: string;
  avatar: string;
  note: string;
  timeLabel: string;
}

export interface MissedCallState {
  active: boolean;
  contactId: string;
  timeLabel: string;
  expanded: boolean;
}

export interface NewPhotoMessageState {
  active: boolean;
  senderName: string;
  caption: string;
  imageUrl: string;
  timeLabel: string;
}

export type TopicIconType = 'music' | 'radio' | 'tv' | 'book' | 'heart' | 'film';

export interface YouTubeTopic {
  id: string;
  title: string;
  keywords: string;
  color: string;
  textColor?: string;
  icon: TopicIconType;
}

export interface YouTubeVideo {
  id: string;
  topicId: string;
  title: string;
  channel: string;
  duration: string;
  durationSeconds: number;
  accentColor: string;
  thumbnailUrl?: string;
  scriptLines: string[];
}

export interface GalleryPhoto {
  id: string;
  title: string;
  imageUrl: string;
  capturedAt: string;
  source: 'camera' | 'zalo' | 'sample';
}

export type ActivityCategory =
  | 'LAUNCHER'
  | 'ZALO'
  | 'YOUTUBE'
  | 'CAMERA'
  | 'SETTINGS'
  | 'DEVICE'
  | 'CLOUD';

export interface ActivityLogEntry {
  id: string;
  timestamp: string;
  category: ActivityCategory;
  detail: string;
  holdDurationMs?: number;
}

export interface AccuWeatherSlot {
  label: string;
  tempC: number;
  condition: 'rain' | 'cloudy' | 'sun' | 'moon';
  summary: string;
}
