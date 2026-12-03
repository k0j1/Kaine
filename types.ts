
export enum MenuCategory {
  LUNCH = 'Lunch',
  SIDES = 'Lunch Sides',
  DINNER = 'Dinner Course',
  ALACARTE = 'A La Carte',
  DRINKS = 'Drinks'
}

export interface MenuItem {
  id: string;
  name: string;
  price: string;
  description?: string;
  image?: string; // Optional image URL
}

export interface MenuSectionData {
  category: MenuCategory;
  items: MenuItem[];
}

export interface InstagramPost {
  id: string;
  imageUrl: string;
  caption: string;
  likes: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
}

export interface MediaLink {
  id: string;
  siteName: string;
  description: string;
  url: string;
  image: string;
  tags: string[];
}

/**
 * 割烹食堂かいね 料理の旬・季節分類（春夏秋冬・通年）
 */
export enum DishSeason {
  ALL = 'ALL',               // すべての季節
  SPRING = 'SPRING',         // 春（3月〜5月）
  SUMMER = 'SUMMER',         // 夏（6月〜8月）
  AUTUMN = 'AUTUMN',         // 秋（9月〜11月）
  WINTER = 'WINTER',         // 冬（12月〜2月）
  ALL_SEASON = 'ALL_SEASON'  // 通年・定番
}

/**
 * 割烹食堂かいね 料理の主素材グループ分類（魚介・肉・野菜/山菜）
 */
export enum IngredientGroup {
  ALL = 'ALL',               // すべての素材
  SEAFOOD = 'SEAFOOD',       // 魚介類
  MEAT = 'MEAT',             // 肉類
  VEGETABLE = 'VEGETABLE'    // 野菜・山菜・きのこ・果実
}

/**
 * 割烹食堂かいね 料理写真のカテゴリ分類
 */
export enum PlacePhotoCategory {
  ALL = 'ALL',
  SIGNATURE = 'SIGNATURE',   // 名物定食（鶏かつ・レバかつ等）
  SEAFOOD = 'SEAFOOD',       // 鮮魚・お造り・海鮮丼
  GRILLED_FISH = 'GRILLED_FISH', // 旬の焼き魚（公式note連載）
  SIMMERED = 'SIMMERED',         // 煮付け・煮込み料理（公式note連載）
  TEMPURA_FRY = 'TEMPURA_FRY',   // 天ぷら・フライ・揚げ物（公式note連載）
  SHIRAKO = 'SHIRAKO',           // 白子料理（公式note連載）
  ANKOU = 'ANKOU',               // 鮟鱇(あんこう)料理（公式note連載）
  EGG = 'EGG',                   // 玉子・卵料理（公式note連載）
  TOMATO = 'TOMATO',         // とまと料理（公式note連載）
  SEASONAL = 'SEASONAL',     // 季節の土鍋ご飯・旬の一皿・椀物
  MEAT_LOWTEMP = 'MEAT_LOWTEMP', // 低温火入の肉料理（公式note連載）
  NOODLES = 'NOODLES',       // 特製 麺料理（公式note連載）
  ALACARTE = 'ALACARTE',     // 割烹一品・酒菜・おつまみ
  SAKE = 'SAKE',             // 厳選地酒・日本酒
  INTERIOR = 'INTERIOR'      // 店舗空間・カウンター・雰囲気
}

/**
 * 割烹食堂かいね 料理写真のデータ構造
 */
export interface PlacePhoto {
  id: string;
  title: string;
  category: PlacePhotoCategory;
  subCategory?: string;
  seasons?: DishSeason[];
  imageUrl: string;
  altImageUrl?: string;
  thumbnailUrl?: string;
  description: string;
  price?: string;
  googleMapsUrl: string;
  authorName?: string;
  sourceArticleUrl?: string;
  sourceArticleTitle?: string;
  rating?: number;
  featured?: boolean;
  tags: string[];
}

/**
 * ライトペーパー（仕様書・料理技術解説書）のセクションデータ
 */
export interface LightpaperSection {
  id: string;
  title: string;
  subtitle: string;
  content: string[];
  specs?: { label: string; value: string }[];
}

/**
 * 割烹食堂かいね「こだわり」記事の柱データ構造（note公式記事準拠）
 */
export interface CommitmentPillar {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  summary: string;
  details: string[];
  image: string;
  tag: string;
}

