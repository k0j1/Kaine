import React, { useState, useMemo } from 'react';
import {
  LayoutGrid,
  Maximize2,
  Search,
  X,
  BookOpen,
  ExternalLink,
  ChevronDown,
  Layers
} from 'lucide-react';
import { GalleryService, PhotoItemModel } from '../services/galleryService';
import { DishSeason, PlacePhotoCategory } from '../types';
import {
  NOTE_LUNCH_ARTICLE_URL,
  NOTE_MEAT_ARTICLE_URL,
  NOTE_NOODLE_ARTICLE_URL,
  NOTE_SASHIMI_ARTICLE_URL,
  NOTE_GRILLED_FISH_ARTICLE_URL,
  NOTE_SIMMERED_ARTICLE_URL,
  NOTE_TEMPURA_ARTICLE_URL,
  NOTE_SHIRAKO_ARTICLE_URL,
  NOTE_ANKOU_ARTICLE_URL,
  NOTE_EGG_ARTICLE_URL,
  NOTE_TOMATO_ARTICLE_URL,
  GOOGLE_MAPS_LOCATION_URL
} from '../constants';
import { PhotoModal } from './PhotoModal';
import { GalleryCarousel } from './GalleryCarousel';
import { SeasonFilterBar } from './SeasonFilterBar';
import { CategoryIcon } from './CategoryIcon';
import { ResilientImage } from './ResilientImage';
import { ImageAltService } from '../services/imageAltService';
import { AppTheme } from '../theme';

interface GalleryProps {
  apiImages?: string[];
  initialViewMode?: 'grid' | 'carousel3d';
}

const INITIAL_ALL_LIMIT = 10;

/**
 * 料理と空間ギャラリーコンポーネント
 * 添付された割烹食堂かいねの実際のお料理写真および公式note（定番ランチ・低温火入の肉料理・麺料理）の料理群を展示し、
 * 「一覧グリッド」「和モダンカルーセル」の表示形式で閲覧可能にします。
 * （※Googleマップからの写真掲載の記載および3D 360°動画ビューアー機能は全て削除）
 */
const Gallery: React.FC<GalleryProps> = ({ apiImages, initialViewMode = 'grid' }) => {
  // 表示形式（グリッドまたはカルーセル）
  const [viewMode, setViewMode] = useState<'grid' | 'carousel3d'>(initialViewMode);
  // カテゴリ・サブカテゴリ・季節・検索フィルターステート
  const [selectedCategory, setSelectedCategory] = useState<PlacePhotoCategory>(PlacePhotoCategory.ALL);
  const [selectedSubCategory, setSelectedSubCategory] = useState<string>('ALL');
  const [selectedSeason, setSelectedSeason] = useState<DishSeason>(DishSeason.ALL);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showAllInDefault, setShowAllInDefault] = useState<boolean>(false);

  // 拡大表示用モーダルステート
  const [activePhoto, setActivePhoto] = useState<PhotoItemModel | null>(null);

  // ギャラリーサービス（OOP Singleton）
  const galleryService = useMemo(() => GalleryService.getInstance(), []);

  // 利用可能なカテゴリ・サブカテゴリ一覧
  const availableCategories = useMemo(() => galleryService.getAvailableCategories(), [galleryService]);
  const subCategories = useMemo(
    () => galleryService.getSubCategories(selectedCategory),
    [galleryService, selectedCategory]
  );

  // フィルタリング済みのお料理写真リスト
  const filteredPhotos = useMemo(() => {
    return galleryService.filterPhotos(
      selectedCategory,
      searchQuery,
      selectedSubCategory,
      selectedSeason
    );
  }, [galleryService, selectedCategory, searchQuery, selectedSubCategory, selectedSeason]);

  // 一覧グリッド表示用スライス（「すべて」無検索時は初期10品を表示し、任意で全品展開可能）
  const isFilteredView =
    selectedCategory !== PlacePhotoCategory.ALL ||
    selectedSubCategory !== 'ALL' ||
    selectedSeason !== DishSeason.ALL ||
    searchQuery.trim().length > 0;

  const visiblePhotos = useMemo(() => {
    if (isFilteredView || showAllInDefault) {
      return filteredPhotos;
    }
    return filteredPhotos.slice(0, INITIAL_ALL_LIMIT);
  }, [filteredPhotos, isFilteredView, showAllInDefault]);

  // カテゴリ変更時にサブカテゴリをリセット
  const handleSelectCategory = (category: PlacePhotoCategory) => {
    try {
      setSelectedCategory(category);
      setSelectedSubCategory('ALL');
    } catch (err) {
      console.error('カテゴリ切替中にエラーが発生しました:', err);
    }
  };

  // すべての絞り込み条件をリセット
  const handleResetFilters = () => {
    try {
      setSelectedCategory(PlacePhotoCategory.ALL);
      setSelectedSubCategory('ALL');
      setSelectedSeason(DishSeason.ALL);
      setSearchQuery('');
    } catch (err) {
      console.error('絞り込みリセット中にエラーが発生しました:', err);
    }
  };

  // カルーセル表示用のPhotoItemModel配列（スマホでも重なりなく全品閲覧可能）
  const carouselPhotos = useMemo<PhotoItemModel[]>(() => {
    if (apiImages && apiImages.length > 0) {
      const customModels: PhotoItemModel[] = [];
      apiImages.forEach((src, index) => {
        try {
          customModels.push(
            new PhotoItemModel({
              id: `api-${index}`,
              title: '割烹食堂かいね お料理',
              category: PlacePhotoCategory.SIGNATURE,
              imageUrl: src,
              thumbnailUrl: src,
              description: '割烹食堂かいねの季節のお料理写真です。',
              googleMapsUrl: GOOGLE_MAPS_LOCATION_URL,
              authorName: '割烹食堂かいね',
              tags: ['割烹食堂かいね']
            })
          );
        } catch (err) {
          console.warn('API画像のモデル生成をスキップしました:', err);
        }
      });
      return customModels;
    }
    return filteredPhotos;
  }, [apiImages, filteredPhotos]);

  const headerClass = AppTheme.getSectionHeaderClass();
  const galleryClasses = AppTheme.getGalleryClasses();
  const cardClasses = AppTheme.getDishCardClasses();
  const viewToggleClasses = AppTheme.getViewToggleClasses();
  const seasonClasses = AppTheme.getSeasonFilterClasses();
  const categoryFilterClasses = AppTheme.getCategoryFilterClasses();

  // 公式note特集クイック切替対象カテゴリ一覧
  const noteArchiveCategories = useMemo(
    () => [
      { category: PlacePhotoCategory.SIGNATURE, count: 5 },
      { category: PlacePhotoCategory.SEAFOOD, count: 24 },
      { category: PlacePhotoCategory.GRILLED_FISH, count: 4 },
      { category: PlacePhotoCategory.SIMMERED, count: 11 },
      { category: PlacePhotoCategory.TEMPURA_FRY, count: 38 },
      { category: PlacePhotoCategory.SHIRAKO, count: 8 },
      { category: PlacePhotoCategory.ANKOU, count: 3 },
      { category: PlacePhotoCategory.EGG, count: 6 },
      { category: PlacePhotoCategory.TOMATO, count: 4 },
      { category: PlacePhotoCategory.MEAT_LOWTEMP, count: 21 },
      { category: PlacePhotoCategory.NOODLES, count: 11 }
    ],
    []
  );

  // アクティブカテゴリに応じた公式note記事案内情報
  const activeArticleMeta = useMemo(() => {
    if (selectedCategory === PlacePhotoCategory.SIGNATURE) {
      return {
        title: '公式note特集「【割烹食堂かいね】定番ランチメニュー」より（全5品）',
        description: '低温火入の「鶏かつ（150g）」「鶏かつW（300g）」、とろける「レバカツ定食」、旬鮮魚「お刺身定食」、特製寿司酢「海鮮バラちらし」を掲載。',
        url: NOTE_LUNCH_ARTICLE_URL
      };
    }
    if (selectedCategory === PlacePhotoCategory.SEAFOOD) {
      return {
        title: '公式note特集「【割烹食堂かいね】お刺身」より（海の幸・山の幸 掲載）',
        description: 'お刺身盛り合わせ、本鮪カマトロ、活伊佐木焼霜造り、藁焼き鰹、低温火入サーモン、活鮑、ミルク牡蠣、生桜海老・白海老、会津産馬刺しなどを網羅。',
        url: NOTE_SASHIMI_ARTICLE_URL
      };
    }
    if (selectedCategory === PlacePhotoCategory.GRILLED_FISH) {
      return {
        title: '公式note特集「【割烹食堂かいね】焼き魚」より（全4品）',
        description: '紀州産「鮎の塩焼き」、高知県産真鯵を使った「鯵の塩焼き」、特製塩糀ダシ漬け「生鰊塩糀漬け焼き」、青森県産「ムラソイ姿焼き」を掲載。',
        url: NOTE_GRILLED_FISH_ARTICLE_URL
      };
    }
    if (selectedCategory === PlacePhotoCategory.SIMMERED) {
      return {
        title: '公式note特集「【割烹食堂かいね】煮付け／煮込み料理」より（全11品）',
        description: '無水仕立ての「銀鱈煮付け」「鮪の目玉煮付け」、30時間火入れの「鰤大根」から、塩ホルモン煮込み・和牛すじどて煮・2日炊き豚バラ軟骨角煮・豚すね肉・鶏手羽とろガーリックトマト煮まで網羅。',
        url: NOTE_SIMMERED_ARTICLE_URL
      };
    }
    if (selectedCategory === PlacePhotoCategory.TEMPURA_FRY) {
      return {
        title: '公式note特集「【割烹食堂かいね】天ぷら／フライ」より（全38品）',
        description: '瀬戸内・広島産牡蠣フライ＆特製半熟タルタル、白子、真鯛鱗揚げ、穴子・目光天丼、鰈唐揚げ、天然鮎＆岩魚唐揚げ、四季の野菜・山菜・きのこ天ぷら、甘味天ぷらまで網羅。',
        url: NOTE_TEMPURA_ARTICLE_URL
      };
    }
    if (selectedCategory === PlacePhotoCategory.SHIRAKO) {
      return {
        title: '公式note特集「【割烹食堂かいね】白子料理」より（全8品）',
        description: 'ぷりぷりでとろりと濃厚な旨味が溢れる白子料理。定番の白子ぽん酢・松前焼き・天ぷら・酒蒸し・みぞれ鍋から、白子と牡蠣のクリームグラタン、白子香味フライ、鰆の白子まで網羅。',
        url: NOTE_SHIRAKO_ARTICLE_URL
      };
    }
    if (selectedCategory === PlacePhotoCategory.ANKOU) {
      return {
        title: '公式note特集「【割烹食堂かいね】鮟鱇(あんこう)料理」より（全3品）',
        description: '今は亡き親方より受け継ぎ進化させてきた「鮟鱇鍋 〜辛味噌仕立て〜」、玉酒に漬けじっくり蒸し上げた「あん肝」、アラ辛味噌煮・西京焼き・肝の塩辛・胃袋チャンジャの4点盛り「鮟鱇三昧定食」を掲載。',
        url: NOTE_ANKOU_ARTICLE_URL
      };
    }
    if (selectedCategory === PlacePhotoCategory.EGG) {
      return {
        title: '公式note特集「【割烹食堂かいね】玉子／卵料理」より（全6品）',
        description: '明太チーズだし巻き玉子、しらすとツナ 梅銀餡オムライス、特製ツナと玉子ピリ辛餡掛け米麺、白子チーズクリームと生海苔オムライス、真鱈親子丼、公魚（わかさぎ）の柳川鍋を掲載。',
        url: NOTE_EGG_ARTICLE_URL
      };
    }
    if (selectedCategory === PlacePhotoCategory.TOMATO) {
      return {
        title: '公式note特集「【割烹食堂かいね】とまと料理」より（全4品）',
        description: '昆布と梅干しの旨味が凝縮された「とまとのおひたし」、外はサクサク中はとろーり「トマトチーズ挟み揚げ」、冷製「梅そうめん～トマト出汁～」、特製「トマトぽん酢」を掲載。',
        url: NOTE_TOMATO_ARTICLE_URL
      };
    }
    if (selectedCategory === PlacePhotoCategory.MEAT_LOWTEMP) {
      return {
        title: '公式note特集「【割烹食堂かいね】低温火入の肉料理」より（全21品）',
        description: '看板の鶏かつから鶏レバニラ、福島牛・仙台牛ステーキ、豚かしら、ロースト3種まで低温調理の技を網羅。',
        url: NOTE_MEAT_ARTICLE_URL
      };
    }
    if (selectedCategory === PlacePhotoCategory.NOODLES) {
      return {
        title: '公式note特集「【割烹食堂かいね】麺料理」より（全11品）',
        description: '三色素麺、鯛出汁塩だれラーメン、本鮪の目玉出汁カレーうどん、鴨葱・葱鮪蕎麦、鮪の肉味噌冷麺、塩出汁米麺まで。',
        url: NOTE_NOODLE_ARTICLE_URL
      };
    }
    return null;
  }, [selectedCategory]);

  return (
    <section id="gallery" className={galleryClasses.section}>
      <div className={AppTheme.spacing.containerMax}>
        {/* セクション見出し */}
        <div className={headerClass.wrapper}>
          <p className={headerClass.subtitle}>Cuisine & Atmosphere Gallery</p>
          <h2 className={headerClass.title}>お料理と空間のギャラリー</h2>
          <div className={headerClass.ornament}></div>
        </div>

        {/* コントロールバー：表示形式切り替え */}
        <div className={galleryClasses.toolbar}>
          <div className={galleryClasses.toolbarTitleWrap}>
            <span className={galleryClasses.toolbarTitle}>
              <CategoryIcon category={selectedCategory} size={AppTheme.icons.sm} className={categoryFilterClasses.quickArchiveIcon} />
              <span>割烹食堂かいね お料理ギャラリー</span>
            </span>
            <span className={galleryClasses.toolbarCount} aria-live="polite">
              {filteredPhotos.length}品を表示中
            </span>
          </div>

          {/* 表示モード切り替えボタン（アイコンのみ表示・44pxタップ保証） */}
          <div className={viewToggleClasses.container} role="group" aria-label="表示形式の切り替え">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={viewToggleClasses.button(viewMode === 'grid')}
              title="一覧グリッド表示"
              aria-label="一覧グリッド表示"
              aria-pressed={viewMode === 'grid'}
            >
              <LayoutGrid size={AppTheme.icons.md} strokeWidth={AppTheme.icons.stroke} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('carousel3d')}
              className={viewToggleClasses.button(viewMode === 'carousel3d')}
              title="カルーセル表示"
              aria-label="カルーセル表示"
              aria-pressed={viewMode === 'carousel3d'}
            >
              <Layers size={AppTheme.icons.md} strokeWidth={AppTheme.icons.stroke} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 季節（春夏秋冬・通年）フィルター＆カテゴリフィルター・検索バー */}
        <div className={galleryClasses.controlsStack}>
          <SeasonFilterBar
            selectedSeason={selectedSeason}
            onSelectSeason={setSelectedSeason}
            getSeasonCount={(season) => galleryService.getSeasonCount(season, selectedCategory)}
          />

          <div className={galleryClasses.categorySearchRow}>
            {/* カテゴリタブ（4文字以内の簡潔な名称＋専用アイコン） */}
            <div className={galleryClasses.categoryTabsScroll} role="tablist" aria-label="お料理カテゴリー">
              {availableCategories.map((cat) => {
                const isActive = selectedCategory === cat;
                const count = galleryService.getCategoryCount(cat);
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectCategory(cat)}
                    className={AppTheme.getFilterTabClass(isActive)}
                  >
                    <CategoryIcon
                      category={cat}
                      size={AppTheme.icons.sm}
                      className={categoryFilterClasses.tabIcon(isActive)}
                    />
                    <span>{GalleryService.getCategoryLabel(cat)}</span>
                    <span className={categoryFilterClasses.tabCount(isActive)}>
                      ({count})
                    </span>
                  </button>
                );
              })}
            </div>

            {/* キーワード検索（44px以上の入力欄・クリアボタン） */}
            <div className={galleryClasses.searchWrap}>
              <Search size={AppTheme.icons.sm} strokeWidth={AppTheme.icons.stroke} className={galleryClasses.searchIcon} aria-hidden="true" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="料理名・食材で検索..."
                aria-label="料理名・食材で検索"
                className={galleryClasses.searchInput}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className={galleryClasses.searchClearBtn}
                  aria-label="検索をクリア"
                >
                  <X size={AppTheme.icons.sm} strokeWidth={AppTheme.icons.stroke} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* サブカテゴリフィルター（低温火入の肉料理 / 麺料理 / 煮込み 等選択時） */}
          {subCategories.length > 0 && (
            <div className={galleryClasses.subCategoryRow} role="tablist" aria-label="サブカテゴリー">
              <button
                type="button"
                role="tab"
                aria-selected={selectedSubCategory === 'ALL'}
                onClick={() => setSelectedSubCategory('ALL')}
                className={AppTheme.getSubFilterTabClass(selectedSubCategory === 'ALL')}
              >
                すべて表示
              </button>
              {subCategories.map((sub) => (
                <button
                  key={sub}
                  type="button"
                  role="tab"
                  aria-selected={selectedSubCategory === sub}
                  onClick={() => setSelectedSubCategory(sub)}
                  className={AppTheme.getSubFilterTabClass(selectedSubCategory === sub)}
                >
                  {sub}
                </button>
              ))}
            </div>
          )}

          {/* 公式note特集ガイドバナー */}
          {activeArticleMeta ? (
            <div className={galleryClasses.articleBanner}>
              <div>
                <p className={galleryClasses.articleTitle}>
                  <BookOpen size={AppTheme.icons.sm} strokeWidth={AppTheme.icons.stroke} className={categoryFilterClasses.quickArchiveIcon} aria-hidden="true" />
                  <span>{activeArticleMeta.title}</span>
                </p>
                <p className={galleryClasses.articleDesc}>
                  {activeArticleMeta.description}
                </p>
              </div>
              <a
                href={activeArticleMeta.url}
                target="_blank"
                rel="noopener noreferrer"
                className={galleryClasses.articleLink}
              >
                <span>公式noteで全文を見る</span>
                <ExternalLink size={AppTheme.icons.xs} strokeWidth={AppTheme.icons.stroke} aria-hidden="true" />
              </a>
            </div>
          ) : (
            <div className={categoryFilterClasses.quickArchiveWrapper}>
              <div className={categoryFilterClasses.quickArchiveHeader}>
                <BookOpen size={AppTheme.icons.sm} strokeWidth={AppTheme.icons.stroke} className={categoryFilterClasses.quickArchiveIcon} aria-hidden="true" />
                <span>公式note料理特集：</span>
              </div>
              <div className={categoryFilterClasses.quickArchiveLinks}>
                {noteArchiveCategories.map(({ category, count }) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleSelectCategory(category)}
                    className={categoryFilterClasses.quickArchiveButton}
                  >
                    <CategoryIcon
                      category={category}
                      size={AppTheme.icons.xs}
                      className={categoryFilterClasses.quickArchiveIcon}
                    />
                    <span className="tabular-nums">{GalleryService.getCategoryLabel(category)}（{count}品）</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 1. 一覧グリッド表示 */}
        {viewMode === 'grid' && (
          <>
            {visiblePhotos.length === 0 ? (
              <div className={galleryClasses.emptyState}>
                <p className={galleryClasses.emptyText}>
                  該当するお料理が見つかりませんでした。
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className={AppTheme.getButtonClass('outline')}
                >
                  絞り込みをリセットする
                </button>
              </div>
            ) : (
              <div className={galleryClasses.grid}>
                {visiblePhotos.map((photo) => (
                  <article
                    key={photo.id}
                    onClick={() => setActivePhoto(photo)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActivePhoto(photo);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`${photo.title}の詳細を表示`}
                    className={cardClasses.container}
                  >
                    {/* 料理写真 */}
                    <div className={cardClasses.imageWrapper}>
                      <ResilientImage
                        src={photo.imageUrl}
                        alt={ImageAltService.buildDishAlt(photo, 'gallery')}
                        fallbackLabel={photo.title}
                        className={cardClasses.image}
                      />

                      {/* 特選・カテゴリラベル */}
                      <div className={categoryFilterClasses.cardBadge}>
                        <CategoryIcon category={photo.category} size={12} className={categoryFilterClasses.cardBadgeIcon} />
                        <span>{photo.subCategory || GalleryService.getCategoryLabel(photo.category)}</span>
                      </div>

                      {/* 価格・区分 */}
                      {photo.price && (
                        <div className={cardClasses.priceBadge}>
                          {photo.price}
                        </div>
                      )}

                      {/* ホバー・フォーカスオーバーレイ */}
                      <div className={cardClasses.hoverOverlay}>
                        <span className={cardClasses.hoverHint}>
                          <Maximize2 size={AppTheme.icons.xs} strokeWidth={AppTheme.icons.stroke} aria-hidden="true" />
                          <span>拡大して詳細を見る</span>
                        </span>
                        <p className={cardClasses.hoverDesc}>
                          {photo.description}
                        </p>
                      </div>
                    </div>

                    {/* 料理情報 */}
                    <div className={cardClasses.body}>
                      <div>
                        <h3 className={cardClasses.title}>
                          {photo.title}
                        </h3>
                        <p className={cardClasses.description}>
                          {photo.description}
                        </p>
                        {/* ゼロピル原則に基づくインライン季節・素材メタデータ */}
                        <p className={cardClasses.metaLine}>
                          <span className={seasonClasses.cardSeasonInline}>旬：{photo.seasonLabel}</span>
                          {photo.tags.length > 0 && ` · ${photo.tags.slice(0, 3).join(' · ')}`}
                        </p>
                      </div>

                      <div className={cardClasses.footer}>
                        <span className={cardClasses.author}>
                          {photo.authorName}
                        </span>
                        <span className={cardClasses.detailLink}>
                          詳細 →
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* もっと見る展開ボタン（「すべて」表示かつ初期上限を超えている場合） */}
            {!isFilteredView && !showAllInDefault && filteredPhotos.length > INITIAL_ALL_LIMIT && (
              <div className={galleryClasses.expandWrap}>
                <button
                  type="button"
                  onClick={() => setShowAllInDefault(true)}
                  className={`${AppTheme.getButtonClass('outline')} gap-2 text-xs md:text-sm`}
                >
                  <span className="tabular-nums">すべてのお料理を見る（残り{filteredPhotos.length - INITIAL_ALL_LIMIT}品）</span>
                  <ChevronDown size={AppTheme.icons.sm} strokeWidth={AppTheme.icons.stroke} aria-hidden="true" />
                </button>
              </div>
            )}
          </>
        )}

        {/* 2. 和モダンカルーセル表示（スマホ重なり解消・タッチスワイプ対応） */}
        {viewMode === 'carousel3d' && (
          carouselPhotos.length === 0 ? (
            <div className={galleryClasses.emptyState}>
              <p className={galleryClasses.emptyText}>
                該当するお料理が見つかりませんでした。
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className={AppTheme.getButtonClass('outline')}
              >
                絞り込みをリセットする
              </button>
            </div>
          ) : (
            <GalleryCarousel
              photos={carouselPhotos}
              onSelectPhoto={(p) => setActivePhoto(p)}
              isPausedExternal={Boolean(activePhoto)}
            />
          )
        )}
      </div>

      {/* 料理写真拡大・詳細モーダル */}
      <PhotoModal
        photo={activePhoto}
        allPhotos={carouselPhotos.length > 0 ? carouselPhotos : filteredPhotos}
        onClose={() => setActivePhoto(null)}
        onSelectPhoto={(p) => setActivePhoto(p)}
      />
    </section>
  );
};

export default Gallery;
