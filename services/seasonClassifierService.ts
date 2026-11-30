import { DishSeason, PlacePhoto } from '../types';

/**
 * 季節メタデータの構造定義
 */
export interface SeasonMetadata {
  season: DishSeason;
  label: string;
  shortLabel: string;
  months: string;
  tagline: string;
  description: string;
}

/**
 * 料理の季節（春夏秋冬・通年）分類・メタデータ管理クラス (OOP)
 * 割烹食堂かいねの全料理を和食の旬に基づき「春・夏・秋・冬・通年」へ分類し、
 * 季節別フィルター・件数集計・日本語表示ラベルを一元管理します。
 */
export class SeasonClassifierService {
  /**
   * 季節タブの表示順序
   */
  public static readonly SEASON_ORDER: readonly DishSeason[] = [
    DishSeason.ALL,
    DishSeason.SPRING,
    DishSeason.SUMMER,
    DishSeason.AUTUMN,
    DishSeason.WINTER,
    DishSeason.ALL_SEASON
  ] as const;

  /**
   * 各季節の日本語メタデータ定義
   */
  private static readonly SEASON_META: Record<DishSeason, SeasonMetadata> = {
    [DishSeason.ALL]: {
      season: DishSeason.ALL,
      label: 'すべての季節',
      shortLabel: 'すべて',
      months: '四季折々',
      tagline: '一年を通じて味わう割烹食堂かいねの全お料理',
      description: '春・夏・秋・冬の旬料理から、季節を問わず愛される定番の名物定食まで全品をご覧いただけます。'
    },
    [DishSeason.SPRING]: {
      season: DishSeason.SPRING,
      label: '春のお料理',
      shortLabel: '春',
      months: '3月〜5月',
      tagline: '芽吹きと山菜・初鰹・春告魚の恵み',
      description: '山菜・朝獲れ竹の子・蛍烏賊・鰆・細魚・生にしん・生桜海老・桜生麩・桜うどんなど、春の息吹を感じる一皿。'
    },
    [DishSeason.SUMMER]: {
      season: DishSeason.SUMMER,
      label: '夏のお料理',
      shortLabel: '夏',
      months: '6月〜8月',
      tagline: '清涼な冷製と夏野菜・川魚・貝の旨味',
      description: '特製とまと料理・冷製素麺＆冷麺・天然鮎・ほや・夏野菜・とうもろこし・活伊佐木・活鮑・鯵など、夏ならではの味覚。'
    },
    [DishSeason.AUTUMN]: {
      season: DishSeason.AUTUMN,
      label: '秋のお料理',
      shortLabel: '秋',
      months: '9月〜11月',
      tagline: '実りの秋野菜・きのこと戻り鰹・秋刀魚',
      description: '北海道産秋刀魚・戻り鰹・秋野菜・旬きのこ天ぷら・マコモダケ・生いちじく・秋鯖など、滋味深い秋のご馳走。'
    },
    [DishSeason.WINTER]: {
      season: DishSeason.WINTER,
      label: '冬のお料理',
      shortLabel: '冬',
      months: '12月〜2月',
      tagline: 'とろける白子・あんこう・無水煮付け・熱々の鍋と出汁',
      description: '鮟鱇鍋＆あん肝・銀鱈無水煮付け＆鰤大根・白子料理・牡蠣フライ＆ミルク牡蠣・真鱈親子丼・わかさぎ柳川鍋・鴨葱蕎麦など、心温まる冬の味覚。'
    },
    [DishSeason.ALL_SEASON]: {
      season: DishSeason.ALL_SEASON,
      label: '通年・定番',
      shortLabel: '通年',
      months: '一年を通して',
      tagline: '割烹食堂かいねの看板定食・低温火入の肉料理',
      description: '名物の鶏かつ・レバかつ・海鮮バラちらし・低温火入の肉料理・お刺身盛り合わせ・だし巻き玉子など、通年お楽しみいただける定番料理。'
    }
  };

  /**
   * 各料理IDに対する和食の旬マッピング（複数季節にまたがる旬食材にも対応）
   */
  private static readonly EXPLICIT_SEASON_MAP: Readonly<Record<string, readonly DishSeason[]>> = {
    // --- 実写特選 (4品) ---
    k1: [DishSeason.ALL_SEASON],
    k2: [DishSeason.ALL_SEASON],
    k3: [DishSeason.SPRING, DishSeason.WINTER],
    k4: [DishSeason.SPRING],

    // --- 低温火入の肉料理 (21品) ---
    'note-meat-1': [DishSeason.ALL_SEASON],
    'note-meat-2': [DishSeason.ALL_SEASON],
    'note-meat-3': [DishSeason.ALL_SEASON],
    'note-meat-4': [DishSeason.ALL_SEASON],
    'note-meat-5': [DishSeason.WINTER, DishSeason.ALL_SEASON],
    'note-meat-6': [DishSeason.ALL_SEASON],
    'note-meat-7': [DishSeason.SUMMER, DishSeason.ALL_SEASON],
    'note-meat-8': [DishSeason.SPRING, DishSeason.ALL_SEASON], // 行者にんにく
    'note-meat-9': [DishSeason.ALL_SEASON],
    'note-meat-10': [DishSeason.ALL_SEASON],
    'note-meat-11': [DishSeason.ALL_SEASON],
    'note-meat-12': [DishSeason.ALL_SEASON],
    'note-meat-13': [DishSeason.ALL_SEASON],
    'note-meat-14': [DishSeason.ALL_SEASON],
    'note-meat-15': [DishSeason.ALL_SEASON],
    'note-meat-16': [DishSeason.ALL_SEASON],
    'note-meat-17': [DishSeason.ALL_SEASON],
    'note-meat-18': [DishSeason.ALL_SEASON],
    'note-meat-19': [DishSeason.ALL_SEASON],
    'note-meat-20': [DishSeason.ALL_SEASON],
    'note-meat-21': [DishSeason.ALL_SEASON],

    // --- 特製 麺料理 (11品) ---
    'note-noodle-1': [DishSeason.SUMMER],
    'note-noodle-2': [DishSeason.SUMMER],
    'note-noodle-3': [DishSeason.ALL_SEASON],
    'note-noodle-4': [DishSeason.WINTER],
    'note-noodle-5': [DishSeason.WINTER],
    'note-noodle-6': [DishSeason.SPRING],
    'note-noodle-7': [DishSeason.WINTER],
    'note-noodle-8': [DishSeason.WINTER],
    'note-noodle-9': [DishSeason.SUMMER],
    'note-noodle-10': [DishSeason.SUMMER],
    'note-noodle-11': [DishSeason.ALL_SEASON],

    // --- 定番ランチメニュー (5品) ---
    'note-lunch-1': [DishSeason.ALL_SEASON],
    'note-lunch-2': [DishSeason.ALL_SEASON],
    'note-lunch-3': [DishSeason.ALL_SEASON],
    'note-lunch-4': [DishSeason.ALL_SEASON],
    'note-lunch-5': [DishSeason.ALL_SEASON],

    // --- お刺身・海の幸・山の幸 (24品) ---
    'note-sashimi-1': [DishSeason.ALL_SEASON],
    'note-sashimi-2': [DishSeason.SPRING],
    'note-sashimi-3': [DishSeason.ALL_SEASON],
    'note-sashimi-4': [DishSeason.SPRING],
    'note-sashimi-5': [DishSeason.SUMMER],
    'note-sashimi-6': [DishSeason.SPRING, DishSeason.AUTUMN],
    'note-sashimi-7': [DishSeason.AUTUMN],
    'note-sashimi-8': [DishSeason.SUMMER],
    'note-sashimi-9': [DishSeason.AUTUMN],
    'note-sashimi-10': [DishSeason.AUTUMN, DishSeason.WINTER],
    'note-sashimi-11': [DishSeason.SPRING],
    'note-sashimi-12': [DishSeason.ALL_SEASON],
    'note-sashimi-13': [DishSeason.WINTER],
    'note-sashimi-14': [DishSeason.SUMMER],
    'note-sashimi-15': [DishSeason.WINTER],
    'note-sashimi-16': [DishSeason.SUMMER],
    'note-sashimi-17': [DishSeason.WINTER],
    'note-sashimi-18': [DishSeason.SPRING, DishSeason.AUTUMN],
    'note-sashimi-19': [DishSeason.SPRING, DishSeason.SUMMER],
    'note-sashimi-20': [DishSeason.SUMMER],
    'note-sashimi-21': [DishSeason.SPRING],
    'note-sashimi-22': [DishSeason.AUTUMN],
    'note-sashimi-23': [DishSeason.ALL_SEASON],
    'note-sashimi-24': [DishSeason.ALL_SEASON],

    // --- 旬の焼き魚 (4品) ---
    'note-grilled-1': [DishSeason.SUMMER],
    'note-grilled-2': [DishSeason.SUMMER],
    'note-grilled-3': [DishSeason.SPRING],
    'note-grilled-4': [DishSeason.WINTER],

    // --- とまと料理 (4品) ---
    'note-tomato-1': [DishSeason.SUMMER],
    'note-tomato-2': [DishSeason.SUMMER],
    'note-tomato-3': [DishSeason.SUMMER],
    'note-tomato-4': [DishSeason.SUMMER],

    // --- 天ぷら／フライ (38品) ---
    'note-tempura-1': [DishSeason.WINTER],
    'note-tempura-2': [DishSeason.WINTER],
    'note-tempura-3': [DishSeason.WINTER],
    'note-tempura-4': [DishSeason.WINTER],
    'note-tempura-5': [DishSeason.SUMMER, DishSeason.ALL_SEASON],
    'note-tempura-6': [DishSeason.SUMMER],
    'note-tempura-7': [DishSeason.WINTER],
    'note-tempura-8': [DishSeason.AUTUMN, DishSeason.WINTER],
    'note-tempura-9': [DishSeason.SUMMER],
    'note-tempura-10': [DishSeason.SPRING],
    'note-tempura-11': [DishSeason.AUTUMN, DishSeason.WINTER],
    'note-tempura-12': [DishSeason.WINTER],
    'note-tempura-13': [DishSeason.AUTUMN, DishSeason.WINTER],
    'note-tempura-14': [DishSeason.SPRING],
    'note-tempura-15': [DishSeason.SPRING],
    'note-tempura-16': [DishSeason.SUMMER, DishSeason.AUTUMN],
    'note-tempura-17': [DishSeason.WINTER],
    'note-tempura-18': [DishSeason.WINTER],
    'note-tempura-19': [DishSeason.SUMMER],
    'note-tempura-20': [DishSeason.SUMMER, DishSeason.ALL_SEASON],
    'note-tempura-21': [DishSeason.SPRING],
    'note-tempura-22': [DishSeason.SPRING, DishSeason.WINTER],
    'note-tempura-23': [DishSeason.SPRING, DishSeason.SUMMER],
    'note-tempura-24': [DishSeason.SPRING, DishSeason.AUTUMN],
    'note-tempura-25': [DishSeason.SUMMER],
    'note-tempura-26': [DishSeason.ALL_SEASON],
    'note-tempura-27': [DishSeason.SPRING],
    'note-tempura-28': [DishSeason.SPRING],
    'note-tempura-29': [DishSeason.SUMMER],
    'note-tempura-30': [DishSeason.AUTUMN],
    'note-tempura-31': [DishSeason.AUTUMN],
    'note-tempura-32': [DishSeason.SPRING],
    'note-tempura-33': [DishSeason.AUTUMN],
    'note-tempura-34': [DishSeason.SPRING, DishSeason.SUMMER],
    'note-tempura-35': [DishSeason.SUMMER],
    'note-tempura-36': [DishSeason.ALL_SEASON],
    'note-tempura-37': [DishSeason.ALL_SEASON],
    'note-tempura-38': [DishSeason.AUTUMN],

    // --- 白子料理 (8品) ---
    'note-shirako-1': [DishSeason.WINTER],
    'note-shirako-2': [DishSeason.WINTER],
    'note-shirako-3': [DishSeason.WINTER],
    'note-shirako-4': [DishSeason.WINTER],
    'note-shirako-5': [DishSeason.WINTER],
    'note-shirako-6': [DishSeason.WINTER],
    'note-shirako-7': [DishSeason.WINTER],
    'note-shirako-8': [DishSeason.SPRING, DishSeason.WINTER],

    // --- 玉子／卵料理 (6品) ---
    'note-egg-1': [DishSeason.ALL_SEASON],
    'note-egg-2': [DishSeason.SPRING, DishSeason.SUMMER],
    'note-egg-3': [DishSeason.AUTUMN, DishSeason.WINTER],
    'note-egg-4': [DishSeason.WINTER],
    'note-egg-5': [DishSeason.WINTER],
    'note-egg-6': [DishSeason.WINTER],

    // --- 鮟鱇(あんこう)料理 (3品) ---
    'note-ankou-1': [DishSeason.WINTER],
    'note-ankou-2': [DishSeason.WINTER],
    'note-ankou-3': [DishSeason.WINTER],

    // --- 煮付け／煮込み料理 (11品) ---
    'note-simmered-1': [DishSeason.WINTER],
    'note-simmered-2': [DishSeason.ALL_SEASON],
    'note-simmered-3': [DishSeason.WINTER],
    'note-simmered-4': [DishSeason.WINTER, DishSeason.ALL_SEASON],
    'note-simmered-5': [DishSeason.SPRING, DishSeason.ALL_SEASON],
    'note-simmered-6': [DishSeason.ALL_SEASON],
    'note-simmered-7': [DishSeason.WINTER, DishSeason.ALL_SEASON],
    'note-simmered-8': [DishSeason.ALL_SEASON],
    'note-simmered-9': [DishSeason.AUTUMN, DishSeason.WINTER],
    'note-simmered-10': [DishSeason.WINTER, DishSeason.ALL_SEASON],
    'note-simmered-11': [DishSeason.SUMMER, DishSeason.AUTUMN]
  };

  /**
   * 季節メタデータの取得
   */
  public static getSeasonMeta(season: DishSeason): SeasonMetadata {
    return this.SEASON_META[season] || this.SEASON_META[DishSeason.ALL];
  }

  /**
   * 料理データから該当する季節リストを解決
   */
  public static resolveSeasons(photo: Pick<PlacePhoto, 'id' | 'title' | 'description' | 'tags' | 'seasons'>): DishSeason[] {
    try {
      if (photo.seasons && photo.seasons.length > 0) {
        return [...photo.seasons];
      }

      const mapped = this.EXPLICIT_SEASON_MAP[photo.id];
      if (mapped && mapped.length > 0) {
        return [...mapped];
      }

      // 未知・新規料理向けのキーワード自動推定フォールバック
      const text = `${photo.title} ${photo.description} ${(photo.tags || []).join(' ')}`;
      const inferred: DishSeason[] = [];

      if (/春|桜|山菜|竹の子|筍|蛍烏賊|ほたるいか|鰆|さわら|細魚|さより|白魚|蕗の薹|たらの芽|こごみ|蕾菜|浅葱|生にしん|生鰊/.test(text)) {
        inferred.push(DishSeason.SPRING);
      }
      if (/夏|鮎|あゆ|ほや|海鞘|トマト|とまと|素麺|そうめん|冷麺|冷製|とうもろこし|ズッキーニ|水茄子|伊佐木|鮑|あわび|鯵|あじ/.test(text)) {
        inferred.push(DishSeason.SUMMER);
      }
      if (/秋|秋刀魚|さんま|きのこ|舞茸|しめじ|マコモ|真菰|いちじく|無花果|戻り鰹|れんこん|さつまいも/.test(text)) {
        inferred.push(DishSeason.AUTUMN);
      }
      if (/冬|鮟鱇|あんこう|あん肝|銀鱈|銀たら|鰤|ぶり大根|どて煮|白子|牡蠣|真鱈|たらこ|わかさぎ|公魚|なまこ|鍋|鴨葱|葱鮪|黒そい|黒曹以|カレーうどん/.test(text)) {
        inferred.push(DishSeason.WINTER);
      }

      return inferred.length > 0 ? inferred : [DishSeason.ALL_SEASON];
    } catch (err) {
      console.warn('料理の季節分類解決中にエラーが発生しました:', err);
      return [DishSeason.ALL_SEASON];
    }
  }

  /**
   * 料理の季節リストを自然な和名表記へ整形（例: "春・冬" / "夏" / "通年"）
   */
  public static formatSeasonSummary(seasons: readonly DishSeason[]): string {
    try {
      if (!seasons || seasons.length === 0) {
        return '通年';
      }
      return seasons
        .filter((s) => s !== DishSeason.ALL)
        .map((s) => this.getSeasonMeta(s).shortLabel)
        .join('・');
    } catch (err) {
      console.warn('季節ラベル整形中にエラーが発生しました:', err);
      return '通年';
    }
  }
}
