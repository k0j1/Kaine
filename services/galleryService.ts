import { DishSeason, IngredientGroup, PlacePhoto, PlacePhotoCategory } from '../types';
import { PLACE_PHOTOS, GOOGLE_MAPS_LOCATION_URL } from '../constants';
import { SeasonClassifierService } from './seasonClassifierService';
import { IngredientFilterService, TagCountItem } from './ingredientFilterService';

/**
 * 料理写真ドメインモデルクラス (OOP)
 * 1枚の写真エンティティに関する情報と振る舞いをカプセル化します。
 */
export class PhotoItemModel {
  private readonly _data: PlacePhoto;

  constructor(data: PlacePhoto) {
    if (!data.id || !data.title || !data.imageUrl) {
      throw new Error(`無効な写真データが検出されました: ID=${data.id}, Title=${data.title}`);
    }
    this._data = { ...data };
  }

  public get id(): string {
    return this._data.id;
  }

  public get title(): string {
    return this._data.title;
  }

  public get category(): PlacePhotoCategory {
    return this._data.category;
  }

  public get subCategory(): string | undefined {
    return this._data.subCategory;
  }

  public get imageUrl(): string {
    return this._data.imageUrl;
  }

  public get altImageUrl(): string | undefined {
    return this._data.altImageUrl;
  }

  public get thumbnailUrl(): string {
    return this._data.thumbnailUrl || this._data.imageUrl;
  }

  public get description(): string {
    return this._data.description;
  }

  public get price(): string | undefined {
    return this._data.price;
  }

  public get googleMapsUrl(): string {
    return this._data.googleMapsUrl || GOOGLE_MAPS_LOCATION_URL;
  }

  public get authorName(): string {
    return this._data.authorName || '割烹食堂かいね 実際のお料理';
  }

  public get sourceArticleUrl(): string | undefined {
    return this._data.sourceArticleUrl;
  }

  public get sourceArticleTitle(): string | undefined {
    return this._data.sourceArticleTitle;
  }

  public get rating(): number {
    return this._data.rating || 5;
  }

  public get featured(): boolean {
    return Boolean(this._data.featured);
  }

  public get tags(): string[] {
    return [...this._data.tags];
  }

  public get seasons(): DishSeason[] {
    return SeasonClassifierService.resolveSeasons(this._data);
  }

  public get seasonLabel(): string {
    return SeasonClassifierService.formatSeasonSummary(this.seasons);
  }

  /**
   * 指定された季節区分に合致するかどうか判定するビジネスメソッド
   */
  public matchesSeason(season: DishSeason): boolean {
    if (season === DishSeason.ALL) return true;
    return this.seasons.includes(season);
  }

  /**
   * 指定された主素材グループ（魚介・肉・野菜/山菜）に合致するか判定するビジネスメソッド
   */
  public matchesIngredientGroup(group: IngredientGroup): boolean {
    return IngredientFilterService.matchesGroup(this._data, group);
  }

  /**
   * 指定された具体的な素材種別（鮪・鶏肉・トマトなど）に合致するか判定するビジネスメソッド
   */
  public matchesIngredient(ingredientId: string): boolean {
    return IngredientFilterService.matchesIngredient(this._data, ingredientId);
  }

  /**
   * 指定されたタグを保持しているか判定するビジネスメソッド
   */
  public matchesTag(tag: string): boolean {
    return IngredientFilterService.matchesTag(this._data, tag);
  }

  /**
   * 検索クエリに合致するかどうか判定するビジネスメソッド
   */
  public matchesQuery(query: string): boolean {
    if (!query.trim()) return true;
    const lower = query.toLowerCase();
    return (
      this._data.title.toLowerCase().includes(lower) ||
      this._data.description.toLowerCase().includes(lower) ||
      (this._data.subCategory ? this._data.subCategory.toLowerCase().includes(lower) : false) ||
      (this._data.sourceArticleTitle ? this._data.sourceArticleTitle.toLowerCase().includes(lower) : false) ||
      this._data.tags.some(tag => tag.toLowerCase().includes(lower))
    );
  }
}

/**
 * 料理写真ギャラリー管理サービスクラス (OOP Singleton)
 * 写真の取得、フィルタリング、安全なエラーハンドリングを提供します。
 */
export class GalleryService {
  private static instance: GalleryService | null = null;
  private photos: PhotoItemModel[] = [];

  private constructor() {
    this.initializePhotos();
  }

  public static getInstance(): GalleryService {
    if (!GalleryService.instance) {
      GalleryService.instance = new GalleryService();
    }
    return GalleryService.instance;
  }

  /**
   * 初期写真コレクションの安全なロードとバリデーション
   */
  private initializePhotos(): void {
    try {
      const validPhotos: PhotoItemModel[] = [];
      for (const item of PLACE_PHOTOS) {
        try {
          validPhotos.push(new PhotoItemModel(item));
        } catch (itemErr) {
          console.warn('不正な写真データをスキップしました:', itemErr);
        }
      }
      this.photos = validPhotos;
    } catch (err) {
      console.error('ギャラリー写真の初期化中にエラーが発生しました:', err);
      // エラー発生時もクラッシュさせず、最低限のフォールバックモデルを保持
      this.photos = [];
    }
  }

  /**
   * 全写真の取得
   */
  public getAllPhotos(): PhotoItemModel[] {
    return [...this.photos];
  }

  /**
   * カテゴリ・サブカテゴリ・季節（春夏秋冬）・素材グループ・素材種別・タグ・検索クエリによる複合フィルタリング
   */
  public filterPhotos(
    category: PlacePhotoCategory,
    query: string = '',
    subCategory: string = 'ALL',
    season: DishSeason = DishSeason.ALL,
    ingredientGroup: IngredientGroup = IngredientGroup.ALL,
    ingredientId: string = 'ALL',
    selectedTag: string = ''
  ): PhotoItemModel[] {
    try {
      return this.photos.filter(photo => {
        const matchesCategory = category === PlacePhotoCategory.ALL || photo.category === category;
        const matchesSub = subCategory === 'ALL' || photo.subCategory === subCategory;
        const matchesSeason = photo.matchesSeason(season);
        const matchesGroup = photo.matchesIngredientGroup(ingredientGroup);
        const matchesIngredient = photo.matchesIngredient(ingredientId);
        const matchesTag = photo.matchesTag(selectedTag);
        const matchesSearch = photo.matchesQuery(query);
        return (
          matchesCategory &&
          matchesSub &&
          matchesSeason &&
          matchesGroup &&
          matchesIngredient &&
          matchesTag &&
          matchesSearch
        );
      });
    } catch (err) {
      console.error('写真フィルタリング処理中にエラーが発生しました:', err);
      return [...this.photos];
    }
  }

  /**
   * 季節（春夏秋冬・通年）ごとの該当料理件数を取得（選択中のカテゴリ・サブカテゴリ・検索条件に連動）
   */
  public getSeasonCount(
    season: DishSeason,
    category: PlacePhotoCategory = PlacePhotoCategory.ALL,
    ingredientGroup: IngredientGroup = IngredientGroup.ALL,
    ingredientId: string = 'ALL',
    selectedTag: string = '',
    subCategory: string = 'ALL',
    query: string = ''
  ): number {
    try {
      return this.photos.filter(photo => {
        const matchesCategory = category === PlacePhotoCategory.ALL || photo.category === category;
        const matchesSub = subCategory === 'ALL' || photo.subCategory === subCategory;
        const matchesSeason = photo.matchesSeason(season);
        const matchesGroup = photo.matchesIngredientGroup(ingredientGroup);
        const matchesIngredient = photo.matchesIngredient(ingredientId);
        const matchesTag = photo.matchesTag(selectedTag);
        const matchesSearch = photo.matchesQuery(query);
        return (
          matchesCategory &&
          matchesSub &&
          matchesSeason &&
          matchesGroup &&
          matchesIngredient &&
          matchesTag &&
          matchesSearch
        );
      }).length;
    } catch (err) {
      console.error('季節別料理件数の取得に失敗しました:', err);
      return 0;
    }
  }

  /**
   * 主素材グループ（魚介・肉・野菜/山菜）ごとの該当料理件数を取得
   */
  public getIngredientGroupCount(
    group: IngredientGroup,
    category: PlacePhotoCategory = PlacePhotoCategory.ALL,
    subCategory: string = 'ALL',
    season: DishSeason = DishSeason.ALL,
    query: string = ''
  ): number {
    try {
      return this.filterPhotos(
        category,
        query,
        subCategory,
        season,
        group,
        'ALL',
        ''
      ).length;
    } catch (err) {
      console.error('素材グループ件数の取得に失敗しました:', err);
      return 0;
    }
  }

  /**
   * 具体的な素材種別（鮪・鶏肉・トマトなど）ごとの該当料理件数を取得
   */
  public getIngredientOptionCount(
    ingredientId: string,
    category: PlacePhotoCategory = PlacePhotoCategory.ALL,
    subCategory: string = 'ALL',
    season: DishSeason = DishSeason.ALL,
    query: string = ''
  ): number {
    try {
      return this.filterPhotos(
        category,
        query,
        subCategory,
        season,
        IngredientGroup.ALL,
        ingredientId,
        ''
      ).length;
    } catch (err) {
      console.error('素材種別件数の取得に失敗しました:', err);
      return 0;
    }
  }

  /**
   * 現在の絞り込み条件に該当する料理群から利用可能なタグ一覧を人気順で取得
   */
  public getAvailableTags(
    category: PlacePhotoCategory = PlacePhotoCategory.ALL,
    subCategory: string = 'ALL',
    season: DishSeason = DishSeason.ALL,
    ingredientGroup: IngredientGroup = IngredientGroup.ALL,
    ingredientId: string = 'ALL',
    query: string = '',
    selectedTag: string = ''
  ): TagCountItem[] {
    try {
      const scopedPhotos = this.filterPhotos(
        category,
        query,
        subCategory,
        season,
        ingredientGroup,
        ingredientId,
        ''
      );
      return IngredientFilterService.extractPopularTags(scopedPhotos, selectedTag);
    } catch (err) {
      console.error('利用可能タグ一覧の取得に失敗しました:', err);
      return [];
    }
  }

  /**
   * 実際に写真が存在するカテゴリ一覧の取得
   */
  public getAvailableCategories(): PlacePhotoCategory[] {
    try {
      const present = new Set<PlacePhotoCategory>();
      this.photos.forEach(p => present.add(p.category));
      const ordered = [
        PlacePhotoCategory.ALL,
        PlacePhotoCategory.SIGNATURE,
        PlacePhotoCategory.MEAT_LOWTEMP,
        PlacePhotoCategory.NOODLES,
        PlacePhotoCategory.SEAFOOD,
        PlacePhotoCategory.GRILLED_FISH,
        PlacePhotoCategory.SIMMERED,
        PlacePhotoCategory.TEMPURA_FRY,
        PlacePhotoCategory.SHIRAKO,
        PlacePhotoCategory.ANKOU,
        PlacePhotoCategory.EGG,
        PlacePhotoCategory.TOMATO,
        PlacePhotoCategory.SEASONAL,
        PlacePhotoCategory.ALACARTE,
        PlacePhotoCategory.SAKE,
        PlacePhotoCategory.INTERIOR
      ];
      return ordered.filter(cat => cat === PlacePhotoCategory.ALL || present.has(cat));
    } catch (err) {
      console.error('利用可能カテゴリの取得に失敗しました:', err);
      return [PlacePhotoCategory.ALL];
    }
  }

  /**
   * 指定カテゴリ内のサブカテゴリ一覧を取得
   */
  public getSubCategories(category: PlacePhotoCategory): string[] {
    try {
      if (category === PlacePhotoCategory.ALL) return [];
      const set = new Set<string>();
      this.photos.forEach(p => {
        if (p.category === category && p.subCategory) {
          set.add(p.subCategory);
        }
      });
      return Array.from(set);
    } catch (err) {
      console.error('サブカテゴリ一覧の取得に失敗しました:', err);
      return [];
    }
  }

  /**
   * カテゴリごとの件数取得
   */
  public getCategoryCount(category: PlacePhotoCategory): number {
    try {
      if (category === PlacePhotoCategory.ALL) return this.photos.length;
      return this.photos.filter(p => p.category === category).length;
    } catch (err) {
      console.error('カテゴリ件数の取得に失敗しました:', err);
      return 0;
    }
  }

  /**
   * 注目の料理写真（Featured）の取得
   */
  public getFeaturedPhotos(): PhotoItemModel[] {
    return this.photos.filter(p => p.featured);
  }

  /**
   * カテゴリ表示名の多言語・和名マップ（全カテゴリ4文字以内で簡潔に表現）
   */
  public static getCategoryLabel(category: PlacePhotoCategory): string {
    switch (category) {
      case PlacePhotoCategory.ALL:
        return 'すべて';
      case PlacePhotoCategory.SIGNATURE:
        return '定番定食';
      case PlacePhotoCategory.SEAFOOD:
        return 'お刺身';
      case PlacePhotoCategory.GRILLED_FISH:
        return '焼き魚';
      case PlacePhotoCategory.SIMMERED:
        return '煮込み';
      case PlacePhotoCategory.TEMPURA_FRY:
        return '揚げ物';
      case PlacePhotoCategory.SHIRAKO:
        return '白子料理';
      case PlacePhotoCategory.ANKOU:
        return 'あんこう';
      case PlacePhotoCategory.EGG:
        return '玉子料理';
      case PlacePhotoCategory.TOMATO:
        return 'とまと';
      case PlacePhotoCategory.SEASONAL:
        return '季節椀物';
      case PlacePhotoCategory.MEAT_LOWTEMP:
        return '肉料理';
      case PlacePhotoCategory.NOODLES:
        return '麺料理';
      case PlacePhotoCategory.ALACARTE:
        return '一品料理';
      case PlacePhotoCategory.SAKE:
        return '厳選地酒';
      case PlacePhotoCategory.INTERIOR:
        return '店内空間';
      default:
        return 'その他';
    }
  }
}

/**
 * カルーセルのレスポンシブ表示制御・インデックス計算を担うOOPクラス
 * スマホ表示での写真重なりを防ぐため、画面幅に応じた安全な表示枚数と移動範囲を計算します。
 */
export class CarouselNavigator {
  /**
   * 画面幅に応じた1画面あたりのスライド表示枚数を返却
   */
  public static getItemsPerView(viewportWidth: number): number {
    try {
      if (!Number.isFinite(viewportWidth) || viewportWidth < 640) {
        return 1; // スマホ（<640px）は1枚ずつ表示し重なりを完全に防止
      }
      if (viewportWidth < 1024) {
        return 2; // タブレット（640px〜1023px）は2枚並べて表示
      }
      return 3; // デスクトップ（>=1024px）は3枚並べて表示
    } catch (err) {
      console.warn('カルーセル表示枚数の算出に失敗しました:', err);
      return 1;
    }
  }

  /**
   * 開始インデックスの安全な最大値を計算
   */
  public static getMaxStartIndex(totalItems: number, itemsPerView: number): number {
    if (totalItems <= 0 || itemsPerView <= 0) return 0;
    return Math.max(0, totalItems - itemsPerView);
  }

  /**
   * 現在のインデックスを安全な範囲 [0, maxStartIndex] に丸める
   */
  public static clampIndex(index: number, totalItems: number, itemsPerView: number): number {
    const maxStart = this.getMaxStartIndex(totalItems, itemsPerView);
    if (!Number.isFinite(index) || index < 0) return 0;
    return Math.min(index, maxStart);
  }

  /**
   * 次のスライドインデックスを計算（末尾到達時は先頭へループ）
   */
  public static getNextIndex(currentIndex: number, totalItems: number, itemsPerView: number): number {
    const maxStart = this.getMaxStartIndex(totalItems, itemsPerView);
    if (maxStart === 0) return 0;
    return currentIndex >= maxStart ? 0 : currentIndex + 1;
  }

  /**
   * 前のスライドインデックスを計算（先頭時は末尾へループ）
   */
  public static getPrevIndex(currentIndex: number, totalItems: number, itemsPerView: number): number {
    const maxStart = this.getMaxStartIndex(totalItems, itemsPerView);
    if (maxStart === 0) return 0;
    return currentIndex <= 0 ? maxStart : currentIndex - 1;
  }

  /**
   * 現在の進捗率（0〜100%）を計算
   */
  public static getProgressPercent(currentIndex: number, totalItems: number, itemsPerView: number): number {
    if (totalItems <= 0) return 0;
    const maxStart = this.getMaxStartIndex(totalItems, itemsPerView);
    if (maxStart === 0) return 100;
    return Math.min(100, Math.max(0, ((currentIndex + itemsPerView) / totalItems) * 100));
  }
}
