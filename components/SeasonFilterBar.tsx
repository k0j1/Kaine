import React from 'react';
import { Calendar, Flower2, Sun, Leaf, Snowflake, Clock } from 'lucide-react';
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
    const iconProps = {
      size: AppTheme.icons.sm,
      strokeWidth: AppTheme.icons.stroke,
      'aria-hidden': true as const
    };
    switch (season) {
      case DishSeason.SPRING:
        return <Flower2 {...iconProps} />;
      case DishSeason.SUMMER:
        return <Sun {...iconProps} />;
      case DishSeason.AUTUMN:
        return <Leaf {...iconProps} />;
      case DishSeason.WINTER:
        return <Snowflake {...iconProps} />;
      case DishSeason.ALL_SEASON:
        return <Clock {...iconProps} />;
      case DishSeason.ALL:
      default:
        return <Calendar {...iconProps} />;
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
          <Calendar size={AppTheme.icons.sm} strokeWidth={AppTheme.icons.stroke} className="text-[#7f5f22] shrink-0" aria-hidden="true" />
          <span>季節（春夏秋冬）で絞り込む</span>
        </span>
        <span className={styles.headingNote}>
          選んだカテゴリーのお料理を旬の季節ごとに絞り込めます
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
