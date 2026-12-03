import { IngredientGroup, PlacePhoto } from '../types';

/**
 * 主素材グループのメタデータ構造
 */
export interface IngredientGroupMeta {
  group: IngredientGroup;
  label: string;
  shortLabel: string;
}

/**
 * 具体的な素材種別（鮪・鶏肉・山菜など）のフィルタ定義
 */
export interface IngredientOption {
  id: string;
  group: Exclude<IngredientGroup, IngredientGroup.ALL>;
  label: string;
  matcher: (photo: Pick<PlacePhoto, 'title' | 'subCategory' | 'description' | 'tags'>) => boolean;
}

/**
 * 集計済みタグ項目
 */
export interface TagCountItem {
  tag: string;
  count: number;
}

/**
 * 魚介・肉・野菜などの素材種別およびタグ絞り込みを統括するOOPサービス
 * 料理タイトル・サブカテゴリ・タグから正確な素材分類を判定し、
 * 出汁素材等の間接的な言及による誤分類を防ぎながら複合検索を支えます。
 */
export class IngredientFilterService {
  /**
   * 主素材グループの表示順序
   */
  public static readonly GROUP_ORDER: readonly IngredientGroup[] = [
    IngredientGroup.ALL,
    IngredientGroup.SEAFOOD,
    IngredientGroup.MEAT,
    IngredientGroup.VEGETABLE
  ] as const;

  /**
   * 主素材グループの日本語メタデータ
   */
  private static readonly GROUP_META: Record<IngredientGroup, IngredientGroupMeta> = {
    [IngredientGroup.ALL]: {
      group: IngredientGroup.ALL,
      label: 'すべての素材',
      shortLabel: 'すべて'
    },
    [IngredientGroup.SEAFOOD]: {
      group: IngredientGroup.SEAFOOD,
      label: '魚介類',
      shortLabel: '魚介'
    },
    [IngredientGroup.MEAT]: {
      group: IngredientGroup.MEAT,
      label: '肉類',
      shortLabel: '肉'
    },
    [IngredientGroup.VEGETABLE]: {
      group: IngredientGroup.VEGETABLE,
      label: '野菜・山菜',
      shortLabel: '野菜・山菜'
    }
  };

  /**
   * 主素材判定に使う代表テキスト（タイトル＋サブカテゴリ＋タグ）を安全に結合
   */
  private static buildKeyText(
    photo: Pick<PlacePhoto, 'title' | 'subCategory' | 'tags'>
  ): string {
    return [photo.title || '', photo.subCategory || '', ...(photo.tags || [])].join(' ');
  }

  /**
   * 説明文を含めた全文テキストを安全に結合
   */
  private static buildFullText(
    photo: Pick<PlacePhoto, 'title' | 'subCategory' | 'description' | 'tags'>
  ): string {
    return [
      photo.title || '',
      photo.subCategory || '',
      photo.description || '',
      ...(photo.tags || [])
    ].join(' ');
  }

  /**
   * 魚介・肉・野菜それぞれの詳細な素材種別マスター
   */
  public static readonly INGREDIENT_OPTIONS: readonly IngredientOption[] = [
    // --- 魚介の種類 ---
    {
      id: 'seafood-maguro',
      group: IngredientGroup.SEAFOOD,
      label: '鮪・まぐろ',
      matcher: (p) => /鮪|まぐろ|マグロ|カマトロ|葱鮪|ツナ/.test(this.buildKeyText(p))
    },
    {
      id: 'seafood-katsuo',
      group: IngredientGroup.SEAFOOD,
      label: '鰹・かつお',
      matcher: (p) => /鰹(?!節|出汁)|かつお(?!節|出汁)|カツオ/.test(this.buildKeyText(p))
    },
    {
      id: 'seafood-tai',
      group: IngredientGroup.SEAFOOD,
      label: '鯛・甘鯛',
      matcher: (p) => /真鯛|甘鯛|鯛/.test(this.buildKeyText(p))
    },
    {
      id: 'seafood-aozakana',
      group: IngredientGroup.SEAFOOD,
      label: '鯵・鯖・青魚',
      matcher: (p) => /鯵|あじ|鯖|さば|秋刀魚|さんま|鰊|にしん|鰯|いわし/.test(this.buildKeyText(p))
    },
    {
      id: 'seafood-shirako',
      group: IngredientGroup.SEAFOOD,
      label: '白子',
      matcher: (p) => /白子/.test(this.buildKeyText(p))
    },
    {
      id: 'seafood-ankou',
      group: IngredientGroup.SEAFOOD,
      label: 'あんこう',
      matcher: (p) => /鮟鱇|あんこう|あん肝/.test(this.buildKeyText(p))
    },
    {
      id: 'seafood-kaki',
      group: IngredientGroup.SEAFOOD,
      label: '牡蠣',
      matcher: (p) => /牡蠣|生牡蠣|カキ/.test(this.buildKeyText(p))
    },
    {
      id: 'seafood-ebi',
      group: IngredientGroup.SEAFOOD,
      label: '海老',
      matcher: (p) => /海老|えび|エビ/.test(this.buildKeyText(p))
    },
    {
      id: 'seafood-anago-mehikari',
      group: IngredientGroup.SEAFOOD,
      label: '穴子・目光',
      matcher: (p) => /穴子|あなご|目光|めひかり/.test(this.buildKeyText(p))
    },
    {
      id: 'seafood-karei-tara-buri',
      group: IngredientGroup.SEAFOOD,
      label: '鰈・鱈・鰤',
      matcher: (p) => /鰈|かれい|銀鱈|真鱈|たらこ|鰤|ぶり大根/.test(this.buildKeyText(p))
    },
    {
      id: 'seafood-kawa',
      group: IngredientGroup.SEAFOOD,
      label: '鮎・川魚',
      matcher: (p) => /鮎|あゆ|岩魚|いわな|わかさぎ|公魚/.test(this.buildKeyText(p))
    },
    {
      id: 'seafood-other',
      group: IngredientGroup.SEAFOOD,
      label: '貝・烏賊・他魚介',
      matcher: (p) =>
        /鰆|さわら|伊佐木|サーモン|太刀魚|黒そい|黒曹以|ムラソイ|細魚|さより|白魚|しらす|鮮魚|刺身|お造り|海鮮|タタキ|鮑|あわび|ほや|海鞘|烏賊|いか|なまこ|真薯/.test(
          this.buildKeyText(p)
        )
    },

    // --- 肉の種類 ---
    {
      id: 'meat-chicken',
      group: IngredientGroup.MEAT,
      label: '鶏肉・レバー',
      matcher: (p) =>
        /鶏|手羽|レバカツ|レバニラ|レバかつ|レバー|ハツ|もみじ|チキン/.test(this.buildKeyText(p))
    },
    {
      id: 'meat-beef',
      group: IngredientGroup.MEAT,
      label: '牛肉・和牛',
      matcher: (p) => /牛|和牛|ビーフ/.test(this.buildKeyText(p))
    },
    {
      id: 'meat-pork',
      group: IngredientGroup.MEAT,
      label: '豚肉・角煮',
      matcher: (p) => /豚|角煮|かしら|チャーシュー/.test(this.buildKeyText(p))
    },
    {
      id: 'meat-horumon',
      group: IngredientGroup.MEAT,
      label: 'ホルモン・すじ',
      matcher: (p) =>
        /ホルモン|モツ|牛すじ|和牛すじ|豚軟骨|軟骨|レバー|ハツ/.test(this.buildKeyText(p))
    },
    {
      id: 'meat-horse-duck',
      group: IngredientGroup.MEAT,
      label: '馬刺し・鴨',
      matcher: (p) => /馬刺し|馬肉|鴨/.test(this.buildKeyText(p))
    },

    // --- 野菜・山菜・きのこ・果実の種類 ---
    {
      id: 'veg-tomato',
      group: IngredientGroup.VEGETABLE,
      label: 'トマト',
      matcher: (p) => /トマト|とまと/.test(this.buildKeyText(p))
    },
    {
      id: 'veg-sansai-takenoko',
      group: IngredientGroup.VEGETABLE,
      label: '山菜・竹の子',
      matcher: (p) =>
        /山菜|竹の子|筍|たけのこ|蕗の薹|たらの芽|こごみ|行者にんにく|マコモ|真菰|蕾菜/.test(
          this.buildFullText(p)
        )
    },
    {
      id: 'veg-kinoko',
      group: IngredientGroup.VEGETABLE,
      label: 'きのこ',
      matcher: (p) => /きのこ|舞茸|しめじ|エリンギ/.test(this.buildKeyText(p))
    },
    {
      id: 'veg-negi-garlic',
      group: IngredientGroup.VEGETABLE,
      label: '葱・玉葱・大蒜',
      matcher: (p) =>
        /ねぎ|葱|ネギ|玉葱|玉ねぎ|たまねぎ|ニンニク|にんにく|ガーリック|らっきょう|浅葱/.test(
          this.buildKeyText(p)
        )
    },
    {
      id: 'veg-root-seasonal',
      group: IngredientGroup.VEGETABLE,
      label: '大根・根菜・旬野菜',
      matcher: (p) =>
        /大根|ごぼう|れんこん|さつまいも|野菜|とうもろこし|ズッキーニ|水茄子|茄子|なす|アスパラ|かぼちゃ|オクラ|ニラ/.test(
          this.buildKeyText(p)
        )
    },
    {
      id: 'veg-ume-seaweed',
      group: IngredientGroup.VEGETABLE,
      label: '梅・海苔・果実',
      matcher: (p) =>
        /梅|生海苔|アオサ|あおさ|無花果|いちじく|バナナ|果実|蜜柑|レモン|すだち|柚子/.test(
          this.buildKeyText(p)
        )
    }
  ];

  /**
   * グループメタデータの取得
   */
  public static getGroupMeta(group: IngredientGroup): IngredientGroupMeta {
    return this.GROUP_META[group] || this.GROUP_META[IngredientGroup.ALL];
  }

  /**
   * 指定グループに属する具体的な素材種別一覧を取得
   */
  public static getOptionsByGroup(group: IngredientGroup): IngredientOption[] {
    try {
      if (group === IngredientGroup.ALL) return [];
      return this.INGREDIENT_OPTIONS.filter((opt) => opt.group === group);
    } catch (err) {
      console.warn('素材種別一覧の取得に失敗しました:', err);
      return [];
    }
  }

  /**
   * 素材IDから素材定義を取得
   */
  public static getOptionById(ingredientId: string): IngredientOption | undefined {
    try {
      if (!ingredientId || ingredientId === 'ALL') return undefined;
      return this.INGREDIENT_OPTIONS.find((opt) => opt.id === ingredientId);
    } catch (err) {
      console.warn('素材定義の取得に失敗しました:', err);
      return undefined;
    }
  }

  /**
   * 料理が指定の主素材グループに該当するか判定
   */
  public static matchesGroup(
    photo: Pick<PlacePhoto, 'title' | 'subCategory' | 'description' | 'tags'>,
    group: IngredientGroup
  ): boolean {
    try {
      if (group === IngredientGroup.ALL) return true;
      const options = this.getOptionsByGroup(group);
      return options.some((opt) => opt.matcher(photo));
    } catch (err) {
      console.warn('素材グループ判定処理中にエラーが発生しました:', err);
      return true;
    }
  }

  /**
   * 料理が指定の具体的な素材種別に該当するか判定
   */
  public static matchesIngredient(
    photo: Pick<PlacePhoto, 'title' | 'subCategory' | 'description' | 'tags'>,
    ingredientId: string
  ): boolean {
    try {
      if (!ingredientId || ingredientId === 'ALL') return true;
      const option = this.getOptionById(ingredientId);
      if (!option) return true;
      return option.matcher(photo);
    } catch (err) {
      console.warn('素材種別判定処理中にエラーが発生しました:', err);
      return true;
    }
  }

  /**
   * 料理が指定のタグを保持しているか判定
   */
  public static matchesTag(
    photo: Pick<PlacePhoto, 'tags'>,
    tag: string
  ): boolean {
    try {
      const normalized = tag.trim().toLowerCase();
      if (!normalized) return true;
      return (photo.tags || []).some((t) => t.trim().toLowerCase() === normalized);
    } catch (err) {
      console.warn('タグ一致判定処理中にエラーが発生しました:', err);
      return true;
    }
  }

  /**
   * 対象料理リストからタグ出現頻度を集計し、人気順で返却
   */
  public static extractPopularTags(
    photos: readonly Pick<PlacePhoto, 'tags'>[],
    selectedTag: string = ''
  ): TagCountItem[] {
    try {
      const counts = new Map<string, number>();
      for (const photo of photos) {
        const seenInDish = new Set<string>();
        for (const rawTag of photo.tags || []) {
          const clean = rawTag.trim();
          if (!clean || seenInDish.has(clean)) continue;
          seenInDish.add(clean);
          counts.set(clean, (counts.get(clean) || 0) + 1);
        }
      }

      const sorted: TagCountItem[] = Array.from(counts.entries())
        .map(([tag, count]) => ({ tag, count }))
        .sort((a, b) => {
          if (b.count !== a.count) return b.count - a.count;
          return a.tag.localeCompare(b.tag, 'ja');
        });

      // 現在選択中のタグが件数0でもUI上に残し、解除しやすくする
      const trimmedSelected = selectedTag.trim();
      if (
        trimmedSelected &&
        !sorted.some((item) => item.tag.toLowerCase() === trimmedSelected.toLowerCase())
      ) {
        sorted.unshift({ tag: trimmedSelected, count: 0 });
      }

      return sorted;
    } catch (err) {
      console.warn('人気タグの集計処理中にエラーが発生しました:', err);
      return [];
    }
  }
}
