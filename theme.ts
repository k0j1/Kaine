/**
 * グローバルテーマ管理クラス
 * すべての色・フォント・余白・角丸・シャドウ・モーション・アクセシビリティトークンを単一のグローバルテーマとして集中管理します。
 * UI/UX Pro Max（WCAG AAコントラスト・44pxタッチターゲット・一貫したアイコン・視覚階層）および
 * Taste Skill（和モダンエディトリアルの余白設計・過剰装飾排除・単一エレベーション）の原則に基づき設計しています。
 */
export class AppTheme {
  public static readonly colors = {
    // ブランド・ベースカラー（60-30-10 和紙・墨・金茶箔・紺鼠）
    primary: '#181816', // 深い墨色
    primaryHover: '#2a2926',
    accent: '#253545', // 落ち着いた紺鼠（勝色系）
    accentHover: '#1a2633',
    gold: '#c5a059', // 装飾・暗背景用の金茶箔
    goldText: '#7f5f22', // 明背景上でWCAG AA（>5.2:1）を満たす濃い金茶文字色
    goldLight: '#e6c887', // 暗背景上で高い視認性を保つ淡金文字色
    goldDark: '#6b4f1b',
    vermilion: '#9b2c2c', // 控えめな朱色（注意書き・名物強調用）
    background: '#f6f5f0', // 生成り・和紙色（60%キャンバス）
    surface: '#ffffff', // 構造サーフェス（30%）
    surfaceSubtle: '#faf9f5',
    surfaceMuted: '#efede6',

    // テキストカラー（全組み合わせでWCAG AA 4.5:1以上を担保）
    textPrimary: '#181816',
    textSecondary: '#44403c', // stone-700（コントラスト > 9.5:1）
    textMuted: '#57534e', // stone-600（コントラスト > 7.2:1）
    textSubtle: '#6b6560', // 補足メタデータ（コントラスト > 5.4:1）
    textWhite: '#ffffff',
    textOnDark: '#e7e5e4',
    textMutedOnDark: '#b8b2a8',

    // ボーダー・ヘアライン区切り線
    borderLight: '#e7e4dc',
    borderStone: '#e2dfd7',
    borderMuted: '#cfc9bc',
    borderGold: '#c5a059',

    // ステータス・外部サービス
    badgeBg: '#f6f2e8',
    badgeText: '#7f5f22',
    badgeBorder: '#e2d4b7',
    googleBlue: '#253545',
    googleBlueHover: '#181816',
    instagramGradStart: '#833ab4',
    instagramGradEnd: '#fd1d1d'
  } as const;

  public static readonly typography = {
    fontSerif: '"Zen Old Mincho", "Noto Serif JP", serif',
    fontSans: '"Noto Sans JP", "Hiragino Kaku Gothic ProN", sans-serif',

    // タイポグラフィサイズ
    sizeXs: 'text-xs',
    sizeSm: 'text-sm',
    sizeBase: 'text-base',
    sizeLg: 'text-lg',
    sizeXl: 'text-xl',
    size2xl: 'text-2xl',
    size3xl: 'text-3xl',
    size4xl: 'text-4xl',
    size5xl: 'text-5xl',

    // 行間・字間
    trackingWider: 'tracking-wider',
    trackingWidest: 'tracking-widest',
    trackingRelaxed: 'tracking-[0.18em]',
    trackingLoose: 'tracking-[0.42em]',
    leadingLoose: 'leading-loose',
    leadingRelaxed: 'leading-relaxed'
  } as const;

  public static readonly spacing = {
    sectionPadding: 'py-20 md:py-28',
    sectionPaddingCompact: 'py-14 md:py-20',
    containerMax: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
    containerNarrow: 'max-w-4xl mx-auto px-4 sm:px-6',
    gapSm: 'gap-2',
    gapMd: 'gap-4',
    gapLg: 'gap-6',
    gapXl: 'gap-8',
    paddingCard: 'p-5 md:p-6',
    paddingModal: 'p-6 md:p-8'
  } as const;

  public static readonly rounded = {
    none: 'rounded-none',
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    xl: 'rounded-xl',
    full: 'rounded-full'
  } as const;

  public static readonly shadows = {
    none: 'shadow-none',
    sm: 'shadow-[0_1px_3px_rgba(24,24,22,0.06)]',
    md: 'shadow-[0_4px_14px_rgba(24,24,22,0.07)]',
    lg: 'shadow-[0_10px_28px_rgba(24,24,22,0.10)]',
    xl: 'shadow-[0_18px_40px_rgba(24,24,22,0.18)]',
    goldGlow: 'shadow-[0_4px_20px_rgba(197,160,89,0.22)]',
    card: 'shadow-[0_2px_10px_rgba(24,24,22,0.04)]',
    cardHover: 'shadow-[0_10px_24px_rgba(24,24,22,0.10)]'
  } as const;

  public static readonly motion = {
    fast: 'transition-all duration-150 ease-out',
    standard: 'transition-all duration-200 ease-out',
    media: 'transition-transform duration-500 ease-out',
    focusRing: 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c5a059] focus-visible:ring-offset-2 focus-visible:ring-offset-white',
    focusRingDark: 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e6c887] focus-visible:ring-offset-2 focus-visible:ring-offset-[#181816]',
    focusRingInset: 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#c5a059]'
  } as const;

  public static readonly icons = {
    xs: 13,
    sm: 15,
    md: 18,
    lg: 20,
    stroke: 1.75
  } as const;

  /**
   * ボタンの標準バリアントクラスを取得するOOPヘルパー
   * 最小44pxのタッチターゲット高さと明瞭なフォーカスリングを全バリアントに統一適用します。
   */
  public static getButtonClass(variant: 'primary' | 'gold' | 'outline' | 'google' | 'ghost' = 'primary'): string {
    const base = `inline-flex items-center justify-center min-h-[44px] font-serif whitespace-nowrap ${this.motion.standard} ${this.motion.focusRing} active:scale-[0.98]`;
    switch (variant) {
      case 'gold':
        return `${base} bg-[#7f5f22] text-white hover:bg-[#6b4f1b] px-6 py-2.5 ${this.rounded.sm} ${this.shadows.sm}`;
      case 'google':
        return `${base} bg-[#253545] text-white hover:bg-[#181816] px-5 py-2.5 ${this.rounded.sm} ${this.shadows.sm}`;
      case 'outline':
        return `${base} border border-[#253545] text-[#253545] bg-transparent hover:bg-[#253545] hover:text-white px-6 py-2.5 ${this.rounded.sm}`;
      case 'ghost':
        return `${base} text-[#44403c] hover:text-[#181816] hover:bg-[#efede6] px-4 py-2 ${this.rounded.sm}`;
      case 'primary':
      default:
        return `${base} bg-[#181816] text-white hover:bg-[#253545] px-6 py-2.5 ${this.rounded.sm} ${this.shadows.sm}`;
    }
  }

  /**
   * セクションヘッダー用の標準タイポグラフィクラスを取得するOOPヘルパー
   * text-balance により孤立行を防止し、余白とヘアラインで和モダンな見出し階層を構成します。
   */
  public static getSectionHeaderClass(): {
    wrapper: string;
    title: string;
    subtitle: string;
    ornament: string;
    lead: string;
  } {
    return {
      wrapper: 'text-center mb-12 md:mb-16',
      subtitle: 'text-xs font-serif text-[#7f5f22] tracking-[0.22em] text-center font-medium mb-3',
      title: 'text-3xl md:text-4xl font-serif text-[#181816] tracking-[0.14em] text-center mb-4 font-bold text-balance',
      ornament: 'w-12 h-px bg-[#c5a059] mx-auto mb-6',
      lead: 'font-sans text-[#44403c] text-sm md:text-[15px] max-w-2xl mx-auto leading-[1.85]'
    };
  }

  /**
   * ギャラリー用フィルタータブ（ピル型を使わない和モダン矩形タブ・アイコン付き1行表示）のスタイルクラスを返すOOPヘルパー
   */
  public static getFilterTabClass(isActive: boolean): string {
    const base = `inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 ${this.rounded.sm} text-xs md:text-sm font-serif whitespace-nowrap shrink-0 ${this.motion.standard} border ${this.motion.focusRing}`;
    return isActive
      ? `${base} bg-[#181816] text-white border-[#181816] font-bold ${this.shadows.sm}`
      : `${base} bg-[#faf9f5] text-[#44403c] border-[#e2dfd7] hover:border-[#c5a059] hover:text-[#181816] hover:bg-white`;
  }

  /**
   * カテゴリフィルタータブ内アイコン・件数・公式noteクイック選択バー用のスタイルクラスを返すOOPヘルパー
   */
  public static getCategoryFilterClasses(): {
    tabIcon: (isActive: boolean) => string;
    tabCount: (isActive: boolean) => string;
    quickArchiveWrapper: string;
    quickArchiveHeader: string;
    quickArchiveLinks: string;
    quickArchiveButton: string;
    quickArchiveIcon: string;
    cardBadge: string;
    cardBadgeIcon: string;
    modalBadge: string;
    modalBadgeIcon: string;
  } {
    return {
      tabIcon: (isActive: boolean) =>
        `shrink-0 transition-colors ${isActive ? 'text-[#e6c887]' : 'text-[#7f5f22]'}`,
      tabCount: (isActive: boolean) =>
        `text-[11px] tabular-nums ${isActive ? 'text-[#e6c887]' : 'text-[#6b6560]'}`,
      quickArchiveWrapper: `bg-[#faf9f5] border border-[#e2dfd7] ${this.rounded.sm} px-4 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-serif`,
      quickArchiveHeader: 'flex items-center gap-2 text-[#44403c] font-semibold',
      quickArchiveLinks: 'flex flex-wrap items-center gap-x-4 gap-y-2',
      quickArchiveButton: `inline-flex items-center gap-1.5 min-h-[36px] text-[#253545] hover:text-[#7f5f22] font-semibold underline decoration-[#c5a059]/60 underline-offset-4 ${this.motion.fast} whitespace-nowrap ${this.motion.focusRing} ${this.rounded.sm}`,
      quickArchiveIcon: 'text-[#7f5f22] shrink-0',
      cardBadge: `absolute top-3 left-3 bg-[#181816]/82 backdrop-blur-sm text-white text-[11px] px-2.5 py-1 ${this.rounded.sm} flex items-center gap-1.5 border border-white/15 font-serif`,
      cardBadgeIcon: 'text-[#e6c887] shrink-0',
      modalBadge: `absolute bottom-3 left-3 bg-[#181816]/82 backdrop-blur-sm text-white text-xs px-3 py-1.5 ${this.rounded.sm} flex items-center gap-1.5 border border-white/20 font-serif`,
      modalBadgeIcon: 'text-[#e6c887] shrink-0'
    };
  }

  /**
   * サブカテゴリフィルター用のアンダーラインタブクラスを返すOOPヘルパー
   */
  public static getSubFilterTabClass(isActive: boolean): string {
    const base = `min-h-[44px] px-3.5 py-2 text-xs md:text-sm font-serif whitespace-nowrap shrink-0 inline-flex items-center ${this.motion.fast} border-b-2 ${this.motion.focusRing}`;
    return isActive
      ? `${base} text-[#181816] border-[#7f5f22] font-bold`
      : `${base} text-[#57534e] border-transparent hover:text-[#181816] hover:border-[#cfc9bc]`;
  }

  /**
   * 料理カードのコンテナおよびセクションクラスを返すOOPヘルパー
   * 単一エレベーション・明確なヘアライン枠・キーボードフォーカス表示を統一します。
   */
  public static getDishCardClasses(): {
    container: string;
    imageWrapper: string;
    image: string;
    priceBadge: string;
    hoverOverlay: string;
    hoverHint: string;
    hoverDesc: string;
    body: string;
    title: string;
    description: string;
    metaLine: string;
    footer: string;
    author: string;
    detailLink: string;
    fallbackContainer: string;
  } {
    return {
      container: `group relative bg-white ${this.rounded.sm} border border-[#e2dfd7] hover:border-[#c5a059] overflow-hidden cursor-pointer ${this.shadows.card} hover:${this.shadows.cardHover} ${this.motion.standard} flex flex-col text-left ${this.motion.focusRing}`,
      imageWrapper: 'relative aspect-[4/3] w-full overflow-hidden bg-[#efede6]',
      image: `w-full h-full object-cover ${this.motion.media} group-hover:scale-105`,
      priceBadge: `absolute top-3 right-3 bg-[#253545]/92 backdrop-blur-sm text-white text-[11px] px-2.5 py-1 ${this.rounded.sm} font-serif font-bold tabular-nums border border-white/10 whitespace-nowrap`,
      hoverOverlay: 'absolute inset-0 bg-gradient-to-t from-[#181816]/85 via-[#181816]/35 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 flex flex-col justify-end p-4',
      hoverHint: 'text-[#e6c887] text-xs font-serif flex items-center gap-1.5 mb-1 font-semibold',
      hoverDesc: 'text-white/95 text-xs font-sans leading-relaxed line-clamp-2',
      body: 'p-5 flex-1 flex flex-col justify-between bg-white',
      title: 'font-serif font-bold text-base md:text-[17px] text-[#181816] group-hover:text-[#253545] transition-colors mb-2 leading-snug',
      description: 'text-[13px] font-sans text-[#57534e] leading-relaxed mb-4 line-clamp-3',
      metaLine: 'text-xs font-serif text-[#7f5f22] mb-3 truncate',
      footer: 'pt-3.5 border-t border-[#efede6] flex items-center justify-between text-xs font-serif gap-2',
      author: 'text-[#7f5f22] font-medium truncate',
      detailLink: 'group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1 text-[#253545] font-semibold shrink-0',
      fallbackContainer: 'w-full h-full flex flex-col items-center justify-center bg-[#f6f5f0] text-[#57534e] p-6 text-center'
    };
  }

  /**
   * ギャラリーセクション全体のレイアウト・検索・状態表示クラスを返すOOPヘルパー
   */
  public static getGalleryClasses(): {
    section: string;
    toolbar: string;
    toolbarTitleWrap: string;
    toolbarTitle: string;
    toolbarCount: string;
    controlsStack: string;
    categorySearchRow: string;
    categoryTabsScroll: string;
    searchWrap: string;
    searchIcon: string;
    searchInput: string;
    searchClearBtn: string;
    subCategoryRow: string;
    articleBanner: string;
    articleTitle: string;
    articleDesc: string;
    articleLink: string;
    emptyState: string;
    emptyText: string;
    grid: string;
    expandWrap: string;
  } {
    return {
      section: 'py-20 md:py-28 bg-white overflow-hidden scroll-mt-20',
      toolbar: 'flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-[#e2dfd7]',
      toolbarTitleWrap: 'flex flex-wrap items-center gap-2.5',
      toolbarTitle: 'text-sm md:text-base font-serif font-bold text-[#181816] flex items-center gap-2 tracking-wider',
      toolbarCount: 'text-xs font-sans text-[#57534e] tabular-nums',
      controlsStack: 'mb-8 space-y-4',
      categorySearchRow: 'flex flex-col lg:flex-row lg:items-center justify-between gap-3.5',
      categoryTabsScroll: 'flex items-center gap-2 overflow-x-auto pb-1',
      searchWrap: 'relative w-full lg:w-72 shrink-0',
      searchIcon: 'absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6b6560] pointer-events-none',
      searchInput: `w-full min-h-[44px] pl-10 pr-11 py-2 text-sm font-sans bg-[#faf9f5] border border-[#e2dfd7] ${this.rounded.sm} text-[#181816] placeholder-[#6b6560] focus:bg-white focus:outline-none focus:border-[#7f5f22] focus:ring-2 focus:ring-[#c5a059]/30 transition-all`,
      searchClearBtn: `absolute right-1 top-1/2 -translate-y-1/2 min-w-[40px] min-h-[40px] inline-flex items-center justify-center text-[#57534e] hover:text-[#181816] ${this.rounded.sm} ${this.motion.focusRing}`,
      subCategoryRow: 'flex items-center gap-2 overflow-x-auto border-b border-[#efede6] pb-0.5',
      articleBanner: `bg-[#faf9f5] border border-[#e2d4b7] ${this.rounded.sm} p-4 md:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4`,
      articleTitle: 'font-serif text-sm font-bold text-[#181816] flex items-center gap-2',
      articleDesc: 'font-sans text-xs md:text-[13px] text-[#44403c] mt-1.5 leading-relaxed',
      articleLink: `${this.getButtonClass('outline')} text-xs py-2 px-4 shrink-0 gap-1.5`,
      emptyState: `py-16 px-6 text-center bg-[#faf9f5] border border-[#e2dfd7] ${this.rounded.sm} mb-14`,
      emptyText: 'font-serif text-sm text-[#44403c] mb-5',
      grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7 mb-10',
      expandWrap: 'text-center mb-14'
    };
  }

  /**
   * レスポンシブカルーセル（スマホ重なり防止・タッチスワイプ対応）用のスタイルクラスを返すOOPヘルパー
   */
  public static getCarouselClasses(): {
    sectionWrapper: string;
    stageContainer: string;
    viewport: string;
    track: string;
    slideWrapper: string;
    controlBar: string;
    navGroup: string;
    iconButton: string;
    counterText: string;
    progressTrack: string;
    progressFill: string;
    thumbnailRail: string;
    thumbnailButton: (isActive: boolean) => string;
    helperNote: string;
    categoryBadge: string;
    categoryBadgeIcon: string;
    priceBadge: string;
    tagLine: string;
    authorLabel: string;
    detailHint: string;
  } {
    return {
      sectionWrapper: 'my-6 md:my-10',
      stageContainer: `relative bg-[#faf9f5] border border-[#e2dfd7] ${this.rounded.sm} p-3 sm:p-5 md:p-6 ${this.shadows.sm}`,
      viewport: 'overflow-hidden w-full touch-pan-y select-none',
      track: 'flex transition-transform duration-300 ease-out',
      slideWrapper: 'shrink-0 px-1 sm:px-2.5 box-border',
      controlBar: 'mt-5 pt-4 border-t border-[#e2dfd7] flex flex-wrap items-center justify-between gap-3',
      navGroup: 'flex items-center gap-2',
      iconButton: `min-w-[44px] min-h-[44px] inline-flex items-center justify-center bg-white border border-[#cfc9bc] text-[#181816] hover:border-[#7f5f22] hover:text-[#253545] active:scale-95 ${this.motion.fast} ${this.rounded.sm} ${this.motion.focusRing} disabled:opacity-40 disabled:pointer-events-none`,
      counterText: 'text-xs sm:text-sm font-serif font-bold text-[#181816] tabular-nums min-w-[72px] text-center whitespace-nowrap',
      progressTrack: 'flex-1 min-w-[90px] h-1 bg-[#e2dfd7] rounded-full overflow-hidden hidden sm:block',
      progressFill: 'h-full bg-[#7f5f22] transition-all duration-300',
      thumbnailRail: 'mt-4 flex items-center gap-2.5 overflow-x-auto pb-1 snap-x snap-mandatory',
      thumbnailButton: (isActive: boolean) =>
        `relative w-16 h-12 sm:w-20 sm:h-14 shrink-0 snap-start ${this.rounded.sm} overflow-hidden border-2 ${this.motion.fast} ${this.motion.focusRing} ${
          isActive
            ? 'border-[#7f5f22] opacity-100 shadow-sm'
            : 'border-[#e2dfd7] opacity-65 hover:opacity-100'
        }`,
      helperNote: 'mt-3 text-center text-xs font-sans text-[#57534e]',
      categoryBadge: `absolute top-3 left-3 bg-[#181816]/82 backdrop-blur-sm text-white text-[11px] px-2.5 py-1 ${this.rounded.sm} flex items-center gap-1.5 border border-white/15 font-serif max-w-[60%] truncate`,
      categoryBadgeIcon: 'text-[#e6c887] shrink-0',
      priceBadge: `absolute top-3 right-3 bg-[#253545]/92 backdrop-blur-sm text-white text-[11px] px-2.5 py-1 ${this.rounded.sm} font-serif font-bold tabular-nums whitespace-nowrap`,
      tagLine: 'text-xs font-serif text-[#7f5f22] mb-3 truncate',
      authorLabel: 'text-[#7f5f22] font-medium truncate',
      detailHint: 'inline-flex items-center gap-1 text-[#253545] font-semibold shrink-0'
    };
  }

  /**
   * ギャラリー表示形式切替（アイコン専用ボタン・44pxタッチターゲット）用のスタイルクラスを返すOOPヘルパー
   */
  public static getViewToggleClasses(): {
    container: string;
    button: (isActive: boolean) => string;
  } {
    return {
      container: `inline-flex items-center gap-1 bg-[#efede6] p-1 ${this.rounded.sm} border border-[#e2dfd7] self-start sm:self-auto shrink-0`,
      button: (isActive: boolean) =>
        `w-11 h-11 inline-flex items-center justify-center ${this.rounded.sm} ${this.motion.fast} ${this.motion.focusRing} ${
          isActive
            ? `bg-white text-[#181816] ${this.shadows.sm} border border-[#e2dfd7]`
            : 'text-[#57534e] hover:text-[#181816] hover:bg-white/70 border border-transparent'
        }`
    };
  }

  /**
   * アプリ全体シェルのスタイルクラスを返すOOPヘルパー
   * スマートフォン表示時は下部ナビゲーションバーと重ならないよう下余白を確保します。
   */
  public static getAppShellClasses(): {
    root: string;
  } {
    return {
      root: 'min-h-screen bg-[#f6f5f0] font-sans text-[#181816] pb-20 lg:pb-0 selection:bg-[#c5a059]/25 selection:text-[#181816]'
    };
  }

  /**
   * ヒーローセクション（ランダム料理スライドショー対応）用のスタイルクラスを返すOOPヘルパー
   * 料理写真そのものを主役として広く見せつつ、下部の滑らかな墨色グラデーション上にタイトルと操作部をまとめることで、
   * どの色合いの写真でも高い文字可読性と和モダンな開放感を両立します。
   */
  public static getHeroClasses(): {
    section: string;
    bgWrapper: string;
    bgImage: string;
    bgTopScrim: string;
    bgBottomScrim: string;
    photoCaptionAnchor: string;
    photoCaptionBadge: string;
    photoCaptionTitle: string;
    photoCaptionDivider: string;
    photoCaptionCategory: string;
    content: string;
    taglineRow: string;
    taglineRule: string;
    taglineText: string;
    title: string;
    subtitle: string;
    actionsWrap: string;
    primaryCta: string;
    secondaryCta: string;
    controlsRow: string;
    thumbnailStrip: string;
    thumbnailButton: (isActive: boolean) => string;
    thumbnailImage: string;
    shuffleButton: string;
    scrollIndicator: string;
    scrollInner: string;
    scrollLabel: string;
    scrollLine: string;
  } {
    return {
      section: 'relative min-h-[calc(100svh-4rem)] lg:min-h-screen flex flex-col justify-end overflow-hidden pt-20 pb-7 lg:pt-24 lg:pb-10 bg-[#141412]',
      bgWrapper: 'absolute inset-0 z-0',
      bgImage: 'w-full h-full object-cover object-center transition-opacity duration-700',
      bgTopScrim: 'absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#121210]/65 via-[#121210]/25 to-transparent pointer-events-none',
      bgBottomScrim: 'absolute inset-x-0 bottom-0 h-[62%] sm:h-[58%] bg-gradient-to-t from-[#121210] via-[#121210]/85 via-45% to-transparent pointer-events-none',
      photoCaptionAnchor: 'absolute top-[4.25rem] lg:top-24 right-3 sm:right-6 lg:right-8 z-10 max-w-[calc(100%-1.5rem)] sm:max-w-md pointer-events-none',
      photoCaptionBadge: `inline-flex items-center gap-1.5 bg-[#121210]/55 backdrop-blur-sm px-3 py-1.5 ${this.rounded.sm} border border-white/15 text-[11px] sm:text-xs font-serif text-white/95 max-w-full`,
      photoCaptionTitle: 'text-[#f0d494] font-medium truncate',
      photoCaptionDivider: 'text-white/40 shrink-0 hidden sm:inline',
      photoCaptionCategory: 'text-stone-200/90 text-[10px] sm:text-[11px] shrink-0 hidden sm:inline',
      content: 'relative z-10 text-center text-white px-4 sm:px-6 fade-in max-w-3xl w-full mx-auto flex flex-col items-center',
      taglineRow: 'mb-2.5 flex items-center justify-center gap-2.5 sm:gap-3.5 max-w-full',
      taglineRule: 'w-5 sm:w-8 h-px bg-[#e6c887]/75 shrink-0',
      taglineText: 'text-xs sm:text-sm md:text-base font-serif font-medium tracking-[0.2em] sm:tracking-[0.32em] text-[#f5f0e4] whitespace-nowrap [text-shadow:0_2px_10px_rgba(0,0,0,0.85)]',
      title: 'text-3xl sm:text-5xl md:text-6xl font-bold font-serif mb-1.5 sm:mb-2 tracking-[0.16em] text-white whitespace-nowrap [text-shadow:0_2px_16px_rgba(0,0,0,0.9)]',
      subtitle: 'text-[11px] sm:text-xs md:text-sm font-serif tracking-[0.28em] text-[#e7e2d8] mb-5 sm:mb-6 [text-shadow:0_1px_8px_rgba(0,0,0,0.9)]',
      actionsWrap: 'grid grid-cols-2 sm:flex sm:flex-row items-center justify-center gap-2.5 sm:gap-3.5 mb-5 sm:mb-6 w-full max-w-md sm:max-w-none',
      primaryCta: `min-h-[44px] sm:min-h-[48px] inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-[#d4b068] hover:bg-[#c5a059] text-[#141412] px-3 sm:px-7 py-2.5 ${this.rounded.sm} text-xs sm:text-sm font-serif font-bold tracking-wider ${this.motion.standard} ${this.shadows.md} ${this.motion.focusRingDark} active:scale-[0.98] whitespace-nowrap`,
      secondaryCta: `min-h-[44px] sm:min-h-[48px] inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-[#121210]/70 hover:bg-[#121210]/90 border border-white/45 text-white px-3 sm:px-7 py-2.5 ${this.rounded.sm} text-xs sm:text-sm font-serif font-medium tracking-wider ${this.motion.standard} backdrop-blur-sm ${this.motion.focusRingDark} active:scale-[0.98] whitespace-nowrap`,
      controlsRow: 'flex flex-wrap items-center justify-center gap-2 sm:gap-3 w-full',
      thumbnailStrip: 'flex items-center gap-1.5 sm:gap-2 bg-[#121210]/65 backdrop-blur-sm p-1 sm:p-1.5 rounded-sm border border-white/15',
      thumbnailButton: (isActive: boolean) =>
        `relative w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 ${this.rounded.sm} overflow-hidden border-2 ${this.motion.fast} ${this.motion.focusRingDark} ${
          isActive
            ? 'border-[#f0d494] scale-105 shadow-lg opacity-100'
            : 'border-white/35 opacity-75 hover:opacity-100'
        }`,
      thumbnailImage: 'w-full h-full object-cover',
      shuffleButton: `inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 sm:px-3.5 bg-[#121210]/75 hover:bg-[#121210]/95 border border-white/35 hover:border-[#f0d494] text-white hover:text-[#f0d494] ${this.rounded.sm} text-[11px] sm:text-xs font-serif font-medium ${this.motion.fast} backdrop-blur-sm ${this.motion.focusRingDark} whitespace-nowrap shrink-0`,
      scrollIndicator: `hidden lg:inline-flex flex-col items-center mt-5 text-[#e7e2d8] hover:text-white ${this.motion.fast} ${this.motion.focusRingDark} ${this.rounded.sm} px-3 py-1`,
      scrollInner: 'flex flex-col items-center gap-1',
      scrollLabel: 'text-[10px] font-serif tracking-[0.26em] text-[#e7e2d8]',
      scrollLine: 'w-px h-4 bg-gradient-to-b from-[#f0d494] to-transparent'
    };
  }

  /**
   * こだわりセクション（Concept & Commitment）用のスタイルクラスを返すOOPヘルパー
   * 過剰な丸ピル・ぼかし円・左太線・3枚均等カードのテンプレ表現を廃し、和モダンな編集レイアウトへ刷新します。
   */
  public static getConceptClasses(): {
    section: string;
    noteBannerWrap: string;
    noteBannerCard: string;
    noteBannerInner: string;
    noteBannerCopy: string;
    noteBannerKicker: string;
    noteBannerTitle: string;
    noteBannerDesc: string;
    noteBannerCtaWrap: string;
    noteBannerCta: string;
    pillarsWrap: string;
    pillarsGrid: string;
    pillarTab: (isSelected: boolean) => string;
    pillarTabHeader: string;
    pillarTabNumber: (isSelected: boolean) => string;
    pillarTabIcon: (isSelected: boolean) => string;
    pillarTabTitle: (isSelected: boolean) => string;
    detailCard: string;
    detailGrid: string;
    detailMediaCol: string;
    detailImage: string;
    detailImageScrim: string;
    detailImageCaption: string;
    detailImageTag: string;
    detailImageCredit: string;
    detailBodyCol: string;
    detailMetaRow: string;
    detailMetaNumber: string;
    detailMetaDivider: string;
    detailMetaLabel: string;
    detailTitle: string;
    detailSubtitle: string;
    detailSummary: string;
    detailList: string;
    detailListItem: string;
    detailCheckMark: string;
    detailFooter: string;
    detailNoteLink: string;
    detailGalleryBtn: string;
    highlightsStrip: string;
    highlightCol: string;
    highlightIndex: string;
    highlightTitle: string;
    highlightDesc: string;
  } {
    return {
      section: 'py-20 md:py-28 bg-[#f6f5f0] scroll-mt-20',
      noteBannerWrap: 'mb-12 max-w-5xl mx-auto',
      noteBannerCard: `bg-[#181816] text-white p-6 md:p-8 ${this.rounded.sm} border border-[#c5a059]/35 ${this.shadows.md}`,
      noteBannerInner: 'flex flex-col md:flex-row items-start md:items-center justify-between gap-6',
      noteBannerCopy: 'space-y-2.5 flex-1',
      noteBannerKicker: 'inline-flex items-center gap-2 text-xs font-serif text-[#e6c887] tracking-[0.16em]',
      noteBannerTitle: 'text-xl md:text-2xl font-serif font-bold tracking-wider text-white text-balance',
      noteBannerDesc: 'text-[13px] md:text-sm text-[#d6d3d1] font-sans leading-[1.8]',
      noteBannerCtaWrap: 'shrink-0 w-full md:w-auto',
      noteBannerCta: `w-full md:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 bg-[#c5a059] hover:bg-[#b08d47] text-[#181816] px-6 py-3 ${this.rounded.sm} text-sm font-serif font-bold ${this.motion.standard} ${this.motion.focusRingDark} whitespace-nowrap group`,
      pillarsWrap: 'mb-8 max-w-5xl mx-auto',
      pillarsGrid: 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 md:gap-3',
      pillarTab: (isSelected: boolean) =>
        `min-h-[84px] p-3.5 md:p-4 ${this.rounded.sm} text-left ${this.motion.standard} flex flex-col justify-between border ${this.motion.focusRing} ${
          isSelected
            ? `bg-white border-[#7f5f22] ${this.shadows.sm}`
            : 'bg-white/75 border-[#e2dfd7] hover:bg-white hover:border-[#cfc9bc]'
        }`,
      pillarTabHeader: 'flex items-center justify-between mb-2',
      pillarTabNumber: (isSelected: boolean) =>
        `text-xs font-mono font-bold tabular-nums ${isSelected ? 'text-[#7f5f22]' : 'text-[#6b6560]'}`,
      pillarTabIcon: (isSelected: boolean) =>
        isSelected ? 'text-[#7f5f22]' : 'text-[#6b6560]',
      pillarTabTitle: (isSelected: boolean) =>
        `text-xs md:text-sm font-serif font-bold line-clamp-2 leading-snug ${isSelected ? 'text-[#181816]' : 'text-[#44403c]'}`,
      detailCard: `max-w-5xl mx-auto bg-white ${this.rounded.sm} border border-[#e2dfd7] ${this.shadows.card} overflow-hidden`,
      detailGrid: 'grid grid-cols-1 lg:grid-cols-12 items-stretch',
      detailMediaCol: 'lg:col-span-5 relative aspect-[4/3] lg:aspect-auto lg:min-h-[460px] overflow-hidden bg-[#efede6]',
      detailImage: `w-full h-full object-cover ${this.motion.media} hover:scale-[1.03]`,
      detailImageScrim: 'absolute inset-0 bg-gradient-to-t from-[#181816]/80 via-[#181816]/20 to-transparent pointer-events-none',
      detailImageCaption: 'absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 text-xs font-serif text-white',
      detailImageTag: 'text-[#e6c887] font-semibold tracking-wider',
      detailImageCredit: 'text-stone-200/90 text-[11px]',
      detailBodyCol: 'lg:col-span-7 p-6 md:p-10 flex flex-col justify-between',
      detailMetaRow: 'flex items-center gap-2.5 text-xs font-serif text-[#7f5f22] mb-3',
      detailMetaNumber: 'font-mono font-bold tabular-nums',
      detailMetaDivider: 'text-[#cfc9bc]',
      detailMetaLabel: 'text-[#57534e]',
      detailTitle: 'text-2xl md:text-[28px] font-serif font-bold text-[#181816] mb-2 leading-snug text-balance',
      detailSubtitle: 'text-sm font-serif text-[#7f5f22] font-semibold mb-5',
      detailSummary: `text-sm md:text-[15px] font-sans text-[#44403c] leading-[1.85] mb-6 bg-[#faf9f5] border border-[#efede6] p-4 ${this.rounded.sm}`,
      detailList: 'space-y-3 mb-7',
      detailListItem: 'flex items-start gap-3 text-sm font-sans text-[#292524]',
      detailCheckMark: 'text-[#7f5f22] shrink-0 mt-1',
      detailFooter: 'pt-6 border-t border-[#efede6] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3.5',
      detailNoteLink: `min-h-[44px] inline-flex items-center justify-center sm:justify-start gap-2 text-xs md:text-sm font-serif font-semibold text-[#253545] hover:text-[#7f5f22] ${this.motion.fast} ${this.motion.focusRing} ${this.rounded.sm}`,
      detailGalleryBtn: `${this.getButtonClass('outline')} text-xs md:text-sm px-5 py-2.5 gap-2`,
      highlightsStrip: 'mt-14 pt-10 border-t border-[#e2dfd7] max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10',
      highlightCol: 'space-y-2.5',
      highlightIndex: 'text-xs font-mono font-bold text-[#7f5f22] tabular-nums tracking-wider',
      highlightTitle: 'font-serif font-bold text-base md:text-lg text-[#181816]',
      highlightDesc: 'text-sm font-sans text-[#44403c] leading-[1.8]'
    };
  }

  /**
   * お品書きセクション（MenuSection）用のスタイルクラスを返すOOPヘルパー
   * 過剰な点滅ピルを排し、和食店のお品書きらしい整然とした価格整列（tabular-nums）と余白を実現します。
   */
  public static getMenuSectionClasses(): {
    section: string;
    tabsBar: string;
    tabButton: (isActive: boolean) => string;
    lunchNotice: string;
    lunchNoticeTag: string;
    lunchNoticeText: string;
    listContainer: string;
    itemRow: string;
    itemTextWrap: string;
    itemName: string;
    itemDescription: string;
    itemPrice: string;
    footnoteWrap: string;
    footnote: string;
  } {
    return {
      section: 'py-20 md:py-28 bg-white relative scroll-mt-20',
      tabsBar: 'flex items-center justify-start sm:justify-center gap-2 sm:gap-5 overflow-x-auto mb-10 border-b border-[#e2dfd7] pb-0.5',
      tabButton: (isActive: boolean) =>
        `min-h-[44px] px-3 sm:px-4 py-2.5 text-sm md:text-base font-serif whitespace-nowrap shrink-0 border-b-2 ${this.motion.fast} ${this.motion.focusRing} ${
          isActive
            ? 'text-[#181816] border-[#7f5f22] font-bold'
            : 'text-[#57534e] border-transparent hover:text-[#181816] hover:border-[#cfc9bc]'
        }`,
      lunchNotice: `mb-9 px-5 py-3.5 bg-[#faf9f5] border border-[#e2d4b7] ${this.rounded.sm} flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center`,
      lunchNoticeTag: 'font-serif font-bold text-sm text-[#9b2c2c] tracking-widest',
      lunchNoticeText: 'font-sans text-xs md:text-sm text-[#44403c]',
      listContainer: 'divide-y divide-[#efede6] border-t border-b border-[#efede6] fade-in min-h-[360px]',
      itemRow: `flex justify-between items-baseline gap-6 py-5 px-2 sm:px-3 hover:bg-[#faf9f5] ${this.motion.fast}`,
      itemTextWrap: 'flex-1 min-w-0',
      itemName: 'text-base md:text-lg font-serif font-semibold text-[#181816] mb-1 leading-snug',
      itemDescription: 'text-xs md:text-sm font-sans text-[#57534e] leading-relaxed',
      itemPrice: 'text-base md:text-lg font-serif font-bold text-[#7f5f22] tabular-nums whitespace-nowrap shrink-0',
      footnoteWrap: 'text-center mt-10',
      footnote: 'text-xs font-sans text-[#57534e]'
    };
  }

  /**
   * 掲載情報・公式リンクセクション（MediaSection）用のスタイルクラスを返すOOPヘルパー
   * 単一エレベーション・統一されたアイコン配色・ゼロピルのすっきりした情報階層を適用します。
   */
  public static getMediaSectionClasses(): {
    section: string;
    grid: string;
    card: (isNote: boolean) => string;
    mediaWrap: string;
    mediaImage: string;
    mediaScrim: string;
    mediaTitleBar: string;
    mediaIcon: string;
    mediaSiteName: string;
    body: string;
    metaRow: string;
    metaOrigin: string;
    metaDivider: string;
    metaTags: string;
    description: string;
    footer: string;
    ctaLabel: string;
    ctaArrow: string;
    externalIcon: string;
  } {
    return {
      section: 'py-20 md:py-28 bg-[#f6f5f0] scroll-mt-20',
      grid: 'grid grid-cols-1 md:grid-cols-2 gap-7 max-w-5xl mx-auto',
      card: (isNote: boolean) =>
        `flex flex-col bg-white ${this.rounded.sm} ${this.motion.standard} overflow-hidden group border ${this.shadows.card} hover:${this.shadows.cardHover} ${this.motion.focusRing} ${
          isNote
            ? 'border-[#d8c49a] hover:border-[#7f5f22]'
            : 'border-[#e2dfd7] hover:border-[#c5a059]'
        }`,
      mediaWrap: 'h-48 overflow-hidden relative bg-[#efede6]',
      mediaImage: `w-full h-full object-cover ${this.motion.media} group-hover:scale-105`,
      mediaScrim: 'absolute inset-0 bg-gradient-to-t from-[#181816]/65 via-[#181816]/10 to-transparent',
      mediaTitleBar: 'absolute bottom-3 left-4 right-4 flex items-center gap-2 text-white font-serif font-bold text-base drop-shadow-sm',
      mediaIcon: 'w-4 h-4 text-[#e6c887] shrink-0',
      mediaSiteName: 'truncate',
      body: 'p-6 flex-1 flex flex-col justify-between',
      metaRow: 'flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-serif mb-3',
      metaOrigin: 'font-bold text-[#7f5f22]',
      metaDivider: 'text-[#cfc9bc]',
      metaTags: 'text-[#57534e]',
      description: 'text-[#44403c] text-sm leading-[1.8] mb-6 font-sans',
      footer: 'pt-4 border-t border-[#efede6] flex items-center justify-between text-xs font-serif',
      ctaLabel: 'text-[#253545] font-semibold group-hover:text-[#7f5f22] transition-colors inline-flex items-center gap-1.5',
      ctaArrow: 'w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform',
      externalIcon: 'w-3.5 h-3.5 text-[#6b6560] group-hover:text-[#181816] transition-colors'
    };
  }

  /**
   * アクセス・駐車場セクション（AccessSection）用のスタイルクラスを返すOOPヘルパー
   */
  public static getAccessSectionClasses(): {
    section: string;
    grid: string;
    column: string;
    subHeader: string;
    subHeaderIcon: string;
    subHeaderTitle: string;
    mapFrameWrap: string;
    mapIframe: string;
    addressRow: string;
    addressText: string;
    mapExternalLink: string;
    parkingCard: string;
    parkingCapacity: string;
    parkingList: string;
    parkingStrong: string;
    parkingMapTrigger: string;
    parkingMapImage: string;
    parkingMapHint: string;
    parkingNotice: string;
    modalBackdrop: string;
    modalDialog: string;
    modalCloseBtn: string;
    modalImageWrap: string;
    modalImage: string;
    modalCaption: string;
  } {
    return {
      section: 'py-20 md:py-28 bg-white scroll-mt-20',
      grid: 'grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start',
      column: 'space-y-5',
      subHeader: 'flex items-center gap-2.5 border-b border-[#e2dfd7] pb-3',
      subHeaderIcon: 'text-[#7f5f22] shrink-0',
      subHeaderTitle: 'font-bold text-[#181816] text-xl font-serif tracking-wider',
      mapFrameWrap: `w-full h-[380px] sm:h-[420px] bg-[#efede6] ${this.rounded.sm} overflow-hidden border border-[#e2dfd7] ${this.shadows.sm}`,
      mapIframe: 'w-full h-full border-0',
      addressRow: 'flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm font-sans text-[#44403c]',
      addressText: 'leading-relaxed',
      mapExternalLink: `min-h-[44px] inline-flex items-center gap-1.5 font-serif font-semibold text-[#253545] hover:text-[#7f5f22] underline decoration-[#c5a059]/70 underline-offset-4 whitespace-nowrap ${this.motion.fast} ${this.motion.focusRing} ${this.rounded.sm}`,
      parkingCard: `bg-[#faf9f5] p-6 md:p-7 ${this.rounded.sm} border border-[#e2dfd7]`,
      parkingCapacity: 'font-bold text-[#181816] text-lg font-serif tabular-nums mb-4',
      parkingList: 'list-disc list-inside space-y-2.5 pl-1 mb-6 text-sm font-sans text-[#44403c] leading-relaxed',
      parkingStrong: 'font-bold text-[#181816] tabular-nums',
      parkingMapTrigger: `group relative w-full bg-white p-2.5 ${this.rounded.sm} ${this.shadows.sm} border border-[#e2dfd7] hover:border-[#7f5f22] max-w-md mx-auto cursor-pointer overflow-hidden block text-center ${this.motion.standard} ${this.motion.focusRing}`,
      parkingMapImage: `w-full h-auto object-contain ${this.motion.standard} group-hover:scale-[1.01]`,
      parkingMapHint: 'mt-2.5 min-h-[32px] flex items-center justify-center gap-1.5 text-xs font-serif font-semibold text-[#253545] group-hover:text-[#7f5f22] transition-colors',
      parkingNotice: 'text-xs text-[#9b2c2c] mt-5 pt-4 border-t border-[#e2dfd7] leading-relaxed font-sans',
      modalBackdrop: 'fixed inset-0 z-50 flex items-center justify-center bg-[#181816]/85 backdrop-blur-md p-4 fade-in',
      modalDialog: `relative max-w-2xl w-full bg-white ${this.rounded.md} ${this.shadows.xl} p-3 sm:p-5`,
      modalCloseBtn: `absolute top-3 right-3 z-10 min-w-[44px] min-h-[44px] inline-flex items-center justify-center bg-[#181816]/80 text-white hover:bg-[#181816] ${this.rounded.sm} ${this.motion.fast} ${this.motion.focusRingDark}`,
      modalImageWrap: 'max-h-[78vh] overflow-auto flex justify-center bg-[#f6f5f0]',
      modalImage: 'w-full h-auto object-contain',
      modalCaption: 'text-center text-xs font-sans text-[#44403c] mt-3 leading-relaxed'
    };
  }

  /**
   * 店舗情報・フッターセクション（InfoSection）用のスタイルクラスを返すOOPヘルパー
   * 暗背景上のコントラスト（WCAG AA以上）と、1主アクション＋統一副アクションの階層を確立します。
   */
  public static getInfoSectionClasses(): {
    section: string;
    headingSubtitle: string;
    headingTitle: string;
    headingOrnament: string;
    card: string;
    grid: string;
    column: string;
    row: string;
    rowIcon: string;
    rowLabel: string;
    rowValue: string;
    phoneValue: string;
    subNote: string;
    routeLink: string;
    hoursLine: string;
    hoursTag: string;
    actionsRow: string;
    primaryAction: string;
    secondaryAction: string;
    footer: string;
    versionText: string;
  } {
    return {
      section: 'py-20 md:py-24 bg-[#181816] text-[#e7e5e4] scroll-mt-20',
      headingSubtitle: 'text-xs font-serif text-[#e6c887] tracking-[0.22em] text-center mb-3',
      headingTitle: 'text-3xl md:text-4xl font-serif text-white tracking-[0.14em] mb-4 text-center font-bold',
      headingOrnament: 'w-12 h-px bg-[#c5a059] mx-auto mb-12',
      card: `bg-white/[0.04] p-6 sm:p-8 md:p-12 ${this.rounded.sm} border border-white/12`,
      grid: 'grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12',
      column: 'space-y-8',
      row: 'flex items-start gap-4',
      rowIcon: 'mt-1 text-[#e6c887] shrink-0',
      rowLabel: 'font-serif font-bold text-white mb-1.5 tracking-wider text-sm',
      rowValue: 'text-sm md:text-[15px] text-[#e7e5e4] leading-relaxed font-sans',
      phoneValue: 'text-2xl font-serif font-bold text-white tabular-nums tracking-wider',
      subNote: 'text-xs text-[#b8b2a8] mt-1.5 leading-relaxed font-sans',
      routeLink: `inline-flex items-center gap-1.5 min-h-[36px] text-xs text-[#e6c887] hover:text-white underline decoration-[#c5a059]/70 underline-offset-4 mt-2 font-serif ${this.motion.fast} ${this.motion.focusRingDark} ${this.rounded.sm}`,
      hoursLine: 'text-sm text-[#e7e5e4] tabular-nums flex flex-wrap items-center gap-2 mb-1.5 font-sans',
      hoursTag: 'text-[11px] font-serif text-[#e6c887] border border-white/25 px-2 py-0.5 rounded-sm min-w-[60px] text-center',
      actionsRow: 'mt-10 pt-8 border-t border-white/12 flex flex-wrap items-center justify-center gap-3.5',
      primaryAction: `min-h-[48px] inline-flex items-center justify-center gap-2 bg-[#c5a059] hover:bg-[#b08d47] text-[#181816] px-7 py-3 ${this.rounded.sm} text-sm font-serif font-bold ${this.motion.standard} ${this.motion.focusRingDark} whitespace-nowrap`,
      secondaryAction: `min-h-[48px] inline-flex items-center justify-center gap-2 bg-white/[0.06] hover:bg-white/[0.14] text-white border border-white/22 hover:border-[#e6c887]/70 px-5 py-3 ${this.rounded.sm} text-sm font-serif ${this.motion.standard} ${this.motion.focusRingDark} whitespace-nowrap`,
      footer: 'border-t border-white/12 mt-14 pt-8 text-center text-xs text-[#b8b2a8] font-serif space-y-1.5',
      versionText: 'font-mono text-[11px] text-[#e6c887] tabular-nums'
    };
  }

  /**
   * 料理写真拡大・詳細モーダル（PhotoModal）用のスタイルクラスを返すOOPヘルパー
   */
  public static getPhotoModalClasses(): {
    backdrop: string;
    dialog: string;
    closeBtn: string;
    navBtn: (side: 'left' | 'right') => string;
    grid: string;
    mediaCol: string;
    mediaImage: string;
    altAngleBtn: string;
    infoCol: string;
    metaRow: string;
    author: string;
    price: string;
    title: string;
    ornament: string;
    description: string;
    tagsBlock: string;
    tagsLabel: string;
    tagsValue: string;
    actionsWrap: string;
    actionsRow: string;
    mobileNavRow: string;
    mobileNavBtn: string;
    mobileCounter: string;
  } {
    return {
      backdrop: 'fixed inset-0 z-50 flex items-center justify-center bg-[#181816]/85 backdrop-blur-md p-3 sm:p-4 overflow-y-auto fade-in',
      dialog: `relative max-w-4xl w-full bg-white ${this.rounded.md} ${this.shadows.xl} overflow-hidden my-6`,
      closeBtn: `absolute top-3 right-3 z-20 min-w-[44px] min-h-[44px] inline-flex items-center justify-center bg-[#181816]/75 text-white hover:bg-[#181816] ${this.rounded.sm} ${this.motion.fast} ${this.motion.focusRingDark}`,
      navBtn: (side: 'left' | 'right') =>
        `absolute ${side === 'left' ? 'left-3' : 'right-3'} top-1/2 -translate-y-1/2 z-20 min-w-[44px] min-h-[44px] bg-[#181816]/65 text-white hover:bg-[#181816] ${this.rounded.sm} ${this.motion.fast} hidden sm:inline-flex items-center justify-center ${this.motion.focusRingDark}`,
      grid: 'grid grid-cols-1 md:grid-cols-2 items-stretch',
      mediaCol: 'relative bg-[#181816] flex items-center justify-center min-h-[280px] md:min-h-[460px] overflow-hidden',
      mediaImage: 'w-full h-full object-cover max-h-[540px]',
      altAngleBtn: `absolute bottom-3 right-3 min-h-[40px] bg-[#181816]/80 hover:bg-[#7f5f22] text-white text-xs px-3 py-1.5 ${this.rounded.sm} inline-flex items-center gap-1.5 border border-white/25 font-serif ${this.motion.fast} ${this.motion.focusRingDark}`,
      infoCol: 'p-6 md:p-8 flex flex-col justify-between bg-[#faf9f5]',
      metaRow: 'flex items-center justify-between mb-2 gap-3 pr-10 md:pr-0',
      author: 'text-xs font-serif text-[#7f5f22] tracking-wider font-semibold',
      price: 'font-serif font-bold text-sm md:text-base text-[#253545] tabular-nums whitespace-nowrap',
      title: 'text-xl md:text-2xl font-serif font-bold text-[#181816] mb-3 leading-snug text-balance',
      ornament: 'w-10 h-px bg-[#c5a059] mb-4',
      description: 'text-sm font-sans text-[#44403c] leading-[1.8] mb-6',
      tagsBlock: 'mb-6 pt-3.5 border-t border-[#e2dfd7]',
      tagsLabel: 'text-xs font-serif text-[#57534e] mb-1.5',
      tagsValue: 'text-xs md:text-[13px] font-sans text-[#181816] font-medium leading-relaxed',
      actionsWrap: 'pt-4 border-t border-[#e2dfd7] flex flex-col gap-3',
      actionsRow: 'flex flex-col sm:flex-row gap-3',
      mobileNavRow: 'flex sm:hidden justify-between items-center gap-2 pt-2',
      mobileNavBtn: `min-h-[44px] px-4 py-2 bg-white border border-[#cfc9bc] hover:border-[#7f5f22] ${this.rounded.sm} text-xs font-serif font-semibold text-[#181816] ${this.motion.focusRing}`,
      mobileCounter: 'text-xs text-[#57534e] font-serif tabular-nums'
    };
  }

  /**
   * ライトペーパー仕様書モーダル（LightpaperModal）用のスタイルクラスを返すOOPヘルパー
   * 過剰な丸ピル・二重カード構造を整理し、読みやすい和モダン仕様書体裁へ統一します。
   */
  public static getLightpaperModalClasses(): {
    backdrop: string;
    dialog: string;
    closeBtn: string;
    header: string;
    headerKicker: string;
    headerTitle: string;
    headerSubtitle: string;
    sectionsStack: string;
    sectionBlock: string;
    sectionTitle: string;
    sectionSubtitle: string;
    paragraphList: string;
    paragraph: string;
    specsGrid: string;
    specItem: string;
    specLabel: string;
    specValue: string;
    linksStack: string;
    linkRow: string;
    linkTextWrap: string;
    linkTitle: string;
    linkDesc: string;
    linkAction: string;
    footer: string;
  } {
    return {
      backdrop: 'fixed inset-0 z-50 flex items-center justify-center bg-[#181816]/82 backdrop-blur-md p-3 sm:p-4 overflow-y-auto fade-in',
      dialog: `relative max-w-3xl w-full bg-[#faf9f5] ${this.rounded.md} ${this.shadows.xl} border border-[#cfc9bc] p-6 md:p-10 my-6 max-h-[90vh] overflow-y-auto`,
      closeBtn: `absolute top-4 right-4 min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-[#57534e] hover:text-[#181816] ${this.rounded.sm} hover:bg-[#efede6] ${this.motion.fast} ${this.motion.focusRing}`,
      header: 'text-center mb-8 border-b border-[#e2dfd7] pb-6 pr-8 sm:pr-0',
      headerKicker: 'inline-flex items-center gap-2 text-xs font-serif font-semibold text-[#7f5f22] tracking-[0.14em] mb-2.5',
      headerTitle: 'text-2xl md:text-3xl font-serif font-bold text-[#181816] tracking-wider mb-2 text-balance',
      headerSubtitle: 'text-xs text-[#57534e] font-sans tracking-wider',
      sectionsStack: 'divide-y divide-[#e2dfd7]',
      sectionBlock: 'py-7 first:pt-2',
      sectionTitle: 'text-lg md:text-xl font-serif font-bold text-[#181816] mb-1',
      sectionSubtitle: 'text-xs font-serif text-[#7f5f22] mb-4 tracking-wider font-medium',
      paragraphList: 'space-y-3 mb-5',
      paragraph: 'text-sm font-sans text-[#44403c] leading-[1.8]',
      specsGrid: 'mt-5 pt-4 border-t border-[#efede6] grid grid-cols-1 sm:grid-cols-2 gap-3',
      specItem: `bg-white p-3 ${this.rounded.sm} border border-[#e2dfd7] text-xs`,
      specLabel: 'text-[#57534e] font-serif font-medium mb-1 flex items-center gap-1.5',
      specValue: 'text-[#181816] font-sans font-semibold leading-relaxed',
      linksStack: 'mt-6 pt-6 border-t border-[#e2dfd7] space-y-3',
      linkRow: `bg-white border border-[#e2dfd7] p-4 sm:p-5 ${this.rounded.sm} flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4`,
      linkTextWrap: 'space-y-1',
      linkTitle: 'text-sm font-serif font-bold text-[#181816] flex items-center gap-2',
      linkDesc: 'text-xs text-[#57534e] font-sans leading-relaxed',
      linkAction: `${this.getButtonClass('outline')} text-xs px-4 py-2 shrink-0 gap-1.5`,
      footer: 'mt-8 pt-6 border-t border-[#e2dfd7] text-center'
    };
  }

  /**
   * スマートフォン向け画面下部固定ナビゲーションバー＆ボトムシート用のスタイルクラスを返すOOPヘルパー
   * 親指操作領域（Thumb Zone）と44px以上のタップ領域、Safe Area余白に準拠します。
   */
  public static getMobileBottomNavClasses(): {
    bar: string;
    grid: string;
    tabButton: (isActive: boolean) => string;
    activeBar: string;
    tabIcon: (isActive: boolean) => string;
    tabLabel: (isActive: boolean) => string;
    sheetBackdrop: string;
    sheetContainer: string;
    sheetHandleWrap: string;
    sheetHandle: string;
    sheetHeader: string;
    sheetTitle: string;
    sheetSubtitle: string;
    sheetCloseBtn: string;
    sheetBody: string;
    sheetSectionList: string;
    sheetSectionBtn: (isActive: boolean) => string;
    sheetSectionTitle: (isActive: boolean) => string;
    sheetSectionDesc: string;
    sheetSectionArrow: (isActive: boolean) => string;
    sheetActionsHeading: string;
    sheetActionsGrid: string;
    sheetSpecBtn: string;
    sheetPhoneBtn: string;
    sheetMapBtn: string;
    sheetInstagramBtn: string;
  } {
    return {
      bar: 'lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#e2dfd7] shadow-[0_-4px_18px_rgba(24,24,22,0.06)] pb-[env(safe-area-inset-bottom)]',
      grid: 'grid grid-cols-5 items-stretch h-16 max-w-lg mx-auto',
      tabButton: (isActive: boolean) =>
        `relative flex flex-col items-center justify-center min-h-[44px] px-1 ${this.motion.fast} ${this.motion.focusRingInset} active:scale-95 ${
          isActive ? 'text-[#181816]' : 'text-[#57534e] hover:text-[#181816]'
        }`,
      activeBar: 'absolute top-0 left-3 right-3 h-0.5 bg-[#7f5f22]',
      tabIcon: (isActive: boolean) =>
        `transition-colors duration-150 ${isActive ? 'text-[#7f5f22]' : 'text-[#57534e]'}`,
      tabLabel: (isActive: boolean) =>
        `text-[10px] font-serif mt-1 leading-none whitespace-nowrap tracking-tight ${
          isActive ? 'font-bold text-[#181816]' : 'font-medium text-[#57534e]'
        }`,
      sheetBackdrop: 'lg:hidden fixed inset-0 z-50 bg-[#181816]/55 backdrop-blur-sm flex items-end justify-center',
      sheetContainer: `w-full max-w-lg bg-[#faf9f5] border-t border-[#e2dfd7] rounded-t-2xl ${this.shadows.xl} max-h-[82vh] flex flex-col overflow-hidden pb-[env(safe-area-inset-bottom)]`,
      sheetHandleWrap: 'pt-3 pb-1 flex justify-center shrink-0',
      sheetHandle: 'w-10 h-1 bg-[#cfc9bc] rounded-full',
      sheetHeader: 'px-5 py-3 border-b border-[#e2dfd7] flex items-center justify-between shrink-0 bg-white',
      sheetTitle: 'text-base font-serif font-bold text-[#181816] tracking-wider',
      sheetSubtitle: 'text-[11px] font-mono text-[#7f5f22] tabular-nums mt-0.5',
      sheetCloseBtn: `min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-[#57534e] hover:text-[#181816] hover:bg-[#efede6] ${this.rounded.sm} ${this.motion.fast} ${this.motion.focusRing}`,
      sheetBody: 'overflow-y-auto px-5 py-4 space-y-5',
      sheetSectionList: 'space-y-2',
      sheetSectionBtn: (isActive: boolean) =>
        `w-full min-h-[52px] px-4 py-2.5 ${this.rounded.sm} border text-left flex items-center justify-between gap-3 ${this.motion.fast} ${this.motion.focusRing} ${
          isActive
            ? `bg-white border-[#7f5f22] ${this.shadows.sm}`
            : 'bg-white border-[#e2dfd7] hover:border-[#c5a059]'
        }`,
      sheetSectionTitle: (isActive: boolean) =>
        `text-sm font-serif font-bold ${isActive ? 'text-[#7f5f22]' : 'text-[#181816]'}`,
      sheetSectionDesc: 'text-xs font-sans text-[#57534e] mt-0.5',
      sheetSectionArrow: (isActive: boolean) =>
        `shrink-0 ${isActive ? 'text-[#7f5f22]' : 'text-[#6b6560]'}`,
      sheetActionsHeading: 'text-xs font-serif font-bold text-[#57534e] tracking-wider mb-2.5',
      sheetActionsGrid: 'grid grid-cols-2 gap-2.5',
      sheetSpecBtn: `min-h-[44px] px-3 py-2.5 bg-white border border-[#cfc9bc] hover:border-[#7f5f22] text-[#181816] ${this.rounded.sm} text-xs font-serif font-semibold flex items-center justify-center gap-1.5 ${this.motion.fast} ${this.motion.focusRing} whitespace-nowrap`,
      sheetPhoneBtn: `min-h-[44px] px-3 py-2.5 bg-[#7f5f22] hover:bg-[#6b4f1b] text-white ${this.rounded.sm} text-xs font-serif font-bold flex items-center justify-center gap-1.5 ${this.motion.fast} ${this.motion.focusRing} whitespace-nowrap ${this.shadows.sm}`,
      sheetMapBtn: `min-h-[44px] px-3 py-2.5 bg-[#253545] hover:bg-[#181816] text-white ${this.rounded.sm} text-xs font-serif font-semibold flex items-center justify-center gap-1.5 ${this.motion.fast} ${this.motion.focusRing} whitespace-nowrap ${this.shadows.sm}`,
      sheetInstagramBtn: `min-h-[44px] px-3 py-2.5 bg-white border border-[#253545] hover:bg-[#253545] hover:text-white text-[#253545] ${this.rounded.sm} text-xs font-serif font-semibold flex items-center justify-center gap-1.5 ${this.motion.fast} ${this.motion.focusRing} whitespace-nowrap`
    };
  }

  /**
   * 上部ナビゲーションバー（PC1行表示保証・現在地インジケーター・モバイル44px操作保証）用のスタイルクラスを返すOOPヘルパー
   */
  public static getNavbarClasses(): {
    nav: string;
    row: string;
    brandButton: string;
    brandTitle: string;
    versionText: string;
    desktopMenu: string;
    desktopLinksGroup: string;
    desktopLink: (isActive: boolean) => string;
    desktopActionsGroup: string;
    lightpaperButton: string;
    mapButton: string;
    instagramButton: string;
    mobileActionsGroup: string;
    mobileLightpaperButton: string;
  } {
    return {
      nav: 'fixed top-0 w-full z-40 bg-white/95 backdrop-blur-md border-b border-[#e2dfd7] transition-colors duration-200',
      row: 'flex items-center justify-between h-14 lg:h-[72px] gap-3 xl:gap-8',
      brandButton: `inline-flex items-baseline gap-2 cursor-pointer shrink-0 whitespace-nowrap min-h-[44px] ${this.motion.focusRing} ${this.rounded.sm} px-1`,
      brandTitle: 'text-base xl:text-xl font-serif font-bold text-[#181816] tracking-wider whitespace-nowrap shrink-0',
      versionText: 'text-[11px] font-mono text-[#7f5f22] tabular-nums whitespace-nowrap shrink-0',
      desktopMenu: 'hidden lg:flex items-center gap-4 xl:gap-7 shrink-0',
      desktopLinksGroup: 'flex items-center gap-2 xl:gap-5 shrink-0',
      desktopLink: (isActive: boolean) =>
        `relative min-h-[40px] inline-flex items-center px-1.5 py-1 text-xs xl:text-sm font-serif font-medium tracking-wider whitespace-nowrap shrink-0 ${this.motion.fast} ${this.motion.focusRing} ${this.rounded.sm} ${
          isActive
            ? 'text-[#181816] font-bold after:content-[""] after:absolute after:bottom-0 after:left-1.5 after:right-1.5 after:h-0.5 after:bg-[#7f5f22]'
            : 'text-[#44403c] hover:text-[#7f5f22]'
        }`,
      desktopActionsGroup: 'flex items-center gap-2 xl:gap-3 shrink-0',
      lightpaperButton: `inline-flex items-center gap-1.5 min-h-[40px] text-xs font-serif text-[#44403c] hover:text-[#181816] px-2.5 py-1.5 ${this.rounded.sm} hover:bg-[#f6f5f0] ${this.motion.fast} ${this.motion.focusRing} whitespace-nowrap shrink-0`,
      mapButton: `inline-flex items-center gap-1.5 min-h-[40px] bg-[#181816] hover:bg-[#253545] text-white px-3.5 py-1.5 ${this.rounded.sm} text-xs font-serif font-medium ${this.motion.fast} ${this.shadows.sm} ${this.motion.focusRing} whitespace-nowrap shrink-0`,
      instagramButton: `inline-flex items-center gap-1.5 min-h-[40px] border border-[#cfc9bc] hover:border-[#7f5f22] text-[#253545] hover:text-[#7f5f22] px-3 py-1.5 ${this.rounded.sm} text-xs font-serif font-medium ${this.motion.fast} ${this.motion.focusRing} whitespace-nowrap shrink-0`,
      mobileActionsGroup: 'lg:hidden flex items-center gap-2 shrink-0',
      mobileLightpaperButton: `min-h-[44px] px-3 py-2 text-[#44403c] hover:text-[#181816] border border-[#cfc9bc] hover:border-[#7f5f22] ${this.rounded.sm} text-xs font-serif inline-flex items-center gap-1.5 whitespace-nowrap ${this.motion.fast} ${this.motion.focusRing}`
    };
  }

  /**
   * 季節（春夏秋冬・通年）フィルターバーおよび季節ガイドバナー用のスタイルクラスを返すOOPヘルパー
   * 和の伝統色（桜・浅葱・紅葉・勝色・金茶）を控えめに調和させ、WCAG AAコントラストを保証します。
   */
  public static getSeasonFilterClasses(): {
    wrapper: string;
    headerRow: string;
    headingLabel: string;
    headingNote: string;
    tabsScroll: string;
    tabButton: (seasonKey: string, isActive: boolean) => string;
    tabCount: (isActive: boolean) => string;
    guideBanner: string;
    guideMetaRow: string;
    guideTitle: string;
    guideMonths: string;
    guideDescription: string;
    cardSeasonInline: string;
    modalSeasonRow: string;
    modalSeasonLabel: string;
    modalSeasonValue: string;
  } {
    const activeColors: Record<string, string> = {
      ALL: 'bg-[#181816] text-white border-[#181816]',
      SPRING: 'bg-[#8d4350] text-white border-[#8d4350]',
      SUMMER: 'bg-[#1d5663] text-white border-[#1d5663]',
      AUTUMN: 'bg-[#84431e] text-white border-[#84431e]',
      WINTER: 'bg-[#253545] text-white border-[#253545]',
      ALL_SEASON: 'bg-[#7f5f22] text-white border-[#7f5f22]'
    };

    return {
      wrapper: `bg-[#faf9f5] border border-[#e2dfd7] ${this.rounded.sm} p-4 space-y-3`,
      headerRow: 'flex flex-wrap items-baseline justify-between gap-2',
      headingLabel: 'text-xs sm:text-sm font-serif font-bold text-[#181816] tracking-wider flex items-center gap-2',
      headingNote: 'text-xs font-sans text-[#57534e]',
      tabsScroll: 'flex items-center gap-2 overflow-x-auto pb-1',
      tabButton: (seasonKey: string, isActive: boolean) => {
        const base = `min-h-[44px] px-3.5 py-2 ${this.rounded.sm} text-xs sm:text-sm font-serif whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 border ${this.motion.fast} ${this.motion.focusRing}`;
        if (isActive) {
          const palette = activeColors[seasonKey] || activeColors.ALL;
          return `${base} ${palette} font-bold ${this.shadows.sm}`;
        }
        return `${base} bg-white text-[#44403c] border-[#e2dfd7] hover:border-[#c5a059] hover:text-[#181816]`;
      },
      tabCount: (isActive: boolean) =>
        `text-[11px] tabular-nums ${isActive ? 'text-white/90' : 'text-[#6b6560]'}`,
      guideBanner: 'pt-3 border-t border-[#e2dfd7] flex flex-col sm:flex-row sm:items-center justify-between gap-2',
      guideMetaRow: 'flex flex-wrap items-baseline gap-2.5',
      guideTitle: 'text-xs sm:text-sm font-serif font-bold text-[#181816]',
      guideMonths: 'text-xs font-serif text-[#7f5f22] font-semibold',
      guideDescription: 'text-xs md:text-[13px] font-sans text-[#44403c] leading-relaxed mt-1',
      cardSeasonInline: 'text-xs font-serif font-semibold text-[#253545]',
      modalSeasonRow: 'mb-4 pt-3.5 border-t border-[#e2dfd7] flex items-center justify-between gap-2 text-xs font-serif',
      modalSeasonLabel: 'text-[#57534e]',
      modalSeasonValue: 'text-[#181816] font-bold'
    };
  }
}
