import React from 'react';
import { Calendar, Flower2, Sun, Leaf, Snowflake, Sparkles } from 'lucide-react';
import { DishSeason } from '../types';
import { SeasonClassifierService } from '../services/seasonClassifierService';
import { AppTheme } from '../theme';

interface SeasonFilterBarProps {
  selectedSeason: DishSeason;
  onSelectSeason: (season: DishSeason) => void;
  getSeasonCount: (season: DishSeason) => number;
}

/**
 * 季節（春夏秋冬・通年）別お料理フィルターバーコンポーネント
 * 割烹食堂かいねの全お料理を「春・夏・秋・冬・通年」の旬ごとに切り替え、
 * 各季節の見どころ案内とともに直感的に閲覧できるようにします。
 */
export const SeasonFilterBar: React.FC<SeasonFilterBarProps> = ({
  selectedSeason,
  onSelectSeason,
  getSeasonCount
}) => {
  const styles = AppTheme.getSeasonFilterClasses();
  const activeMeta = SeasonClassifierService.getSeasonMeta(selectedSeason);

  const renderSeasonIcon = (season: DishSeason) => {
    switch (season) {
      case DishSeason.SPRING:
        return <Flower2 size={14} aria-hidden="true" />;
      case DishSeason.SUMMER:
        return <Sun size={14} aria-hidden="true" />;
      case DishSeason.AUTUMN:
        return <Leaf size={14} aria-hidden="true" />;
      case DishSeason.WINTER:
        return <Snowflake size={14} aria-hidden="true" />;
      case DishSeason.ALL_SEASON:
        return <Sparkles size={14} aria-hidden="true" />;
      case DishSeason.ALL:
      default:
        return <Calendar size={14} aria-hidden="true" />;
    }
  };

  const handleSelect = (season: DishSeason) => {
    try {
      onSelectSeason(season);
    } catch (err) {
      console.error('季節フィルターの切り替え中にエラーが発生しました:', err);
    }
  };

  return (
    <div className={styles.wrapper} role="region" aria-label="季節別お料理フィルター">
      <div className={styles.headerRow}>
        <span className={styles.headingLabel}>
          <Calendar size={14} className="text-[#c5a059] shrink-0" aria-hidden="true" />
          <span>季節（春夏秋冬）で探す</span>
        </span>
        <span className={styles.headingNote}>
          カテゴリーや検索と組み合わせて絞り込みできます
        </span>
      </div>

      {/* 春夏秋冬・通年タブ */}
      <div className={styles.tabsScroll} role="tablist" aria-label="季節区分">
        {SeasonClassifierService.SEASON_ORDER.map((season) => {
          const isActive = selectedSeason === season;
          const meta = SeasonClassifierService.getSeasonMeta(season);
          const count = getSeasonCount(season);

          return (
            <button
              key={season}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleSelect(season)}
              className={styles.tabButton(season, isActive)}
            >
              {renderSeasonIcon(season)}
              <span>{meta.shortLabel}</span>
              <span className={styles.tabCount(isActive)}>({count})</span>
            </button>
          );
        })}
      </div>

      {/* 選択中の季節ガイド（特定の季節を選択時） */}
      {selectedSeason !== DishSeason.ALL && (
        <div className={styles.guideBanner}>
          <div>
            <div className={styles.guideMetaRow}>
              <span className={styles.guideTitle}>{activeMeta.label}</span>
              <span className={styles.guideMonths}>
                {activeMeta.months} · {activeMeta.tagline}
              </span>
            </div>
            <p className={styles.guideDescription}>{activeMeta.description}</p>
          </div>
        </div>
      )}
    </div>
  );
};
