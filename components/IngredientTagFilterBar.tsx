import React, { useState, useMemo } from 'react';
import {
  Utensils,
  Fish,
  Beef,
  LeafyGreen,
  Tag,
  Hash,
  Search,
  X,
  ChevronDown,
  ChevronUp,
  Layers
} from 'lucide-react';
import { IngredientGroup } from '../types';
import {
  IngredientFilterService,
  TagCountItem
} from '../services/ingredientFilterService';
import { AppTheme } from '../theme';

interface IngredientTagFilterBarProps {
  selectedGroup: IngredientGroup;
  selectedIngredientId: string;
  selectedTag: string;
  availableTags: TagCountItem[];
  onSelectGroup: (group: IngredientGroup) => void;
  onSelectIngredient: (ingredientId: string) => void;
  onSelectTag: (tag: string) => void;
  onClearAll: () => void;
  getGroupCount: (group: IngredientGroup) => number;
  getOptionCount: (ingredientId: string) => number;
}

const COLLAPSED_TAG_LIMIT = 12;

/**
 * 魚介・肉・野菜の種類およびタグで絞り込めるフィルターバーコンポーネント
 * 単一グローバルテーマ（AppTheme）に準拠し、主素材グループ→具体的な素材種別→人気・全タグの
 * 3段階で直感的に料理を探せるUIを提供します。
 */
export const IngredientTagFilterBar: React.FC<IngredientTagFilterBarProps> = ({
  selectedGroup,
  selectedIngredientId,
  selectedTag,
  availableTags,
  onSelectGroup,
  onSelectIngredient,
  onSelectTag,
  onClearAll,
  getGroupCount,
  getOptionCount
}) => {
  const styles = AppTheme.getIngredientFilterClasses();
  const [isTagsExpanded, setIsTagsExpanded] = useState<boolean>(false);
  const [tagFilterQuery, setTagFilterQuery] = useState<string>('');

  // 選択中グループに属する具体的な素材種別（件数1件以上、または現在選択中のもののみ表示）
  const visibleIngredientOptions = useMemo(() => {
    try {
      if (selectedGroup === IngredientGroup.ALL) return [];
      const options = IngredientFilterService.getOptionsByGroup(selectedGroup);
      return options
        .map((opt) => ({ option: opt, count: getOptionCount(opt.id) }))
        .filter(({ option, count }) => count > 0 || option.id === selectedIngredientId);
    } catch (err) {
      console.warn('素材種別リストの構築に失敗しました:', err);
      return [];
    }
  }, [selectedGroup, selectedIngredientId, getOptionCount]);

  // タグ検索・展開状態に応じた表示用タグリスト
  const displayedTags = useMemo(() => {
    try {
      const normalizedQuery = tagFilterQuery.trim().toLowerCase();
      const filtered = normalizedQuery
        ? availableTags.filter((item) => item.tag.toLowerCase().includes(normalizedQuery))
        : availableTags;

      if (isTagsExpanded || normalizedQuery.length > 0) {
        return filtered;
      }

      const topSlice = filtered.slice(0, COLLAPSED_TAG_LIMIT);
      if (
        selectedTag &&
        !topSlice.some((item) => item.tag.toLowerCase() === selectedTag.toLowerCase())
      ) {
        const activeEntry = filtered.find(
          (item) => item.tag.toLowerCase() === selectedTag.toLowerCase()
        );
        if (activeEntry) {
          return [activeEntry, ...topSlice.slice(0, COLLAPSED_TAG_LIMIT - 1)];
        }
      }
      return topSlice;
    } catch (err) {
      console.warn('表示タグ一覧の算出に失敗しました:', err);
      return [];
    }
  }, [availableTags, isTagsExpanded, tagFilterQuery, selectedTag]);

  const hasActiveIngredientOrTag =
    selectedGroup !== IngredientGroup.ALL ||
    selectedIngredientId !== 'ALL' ||
    selectedTag.trim().length > 0;

  const selectedOptionMeta = useMemo(
    () => IngredientFilterService.getOptionById(selectedIngredientId),
    [selectedIngredientId]
  );

  const renderGroupIcon = (group: IngredientGroup, isActive: boolean) => {
    const iconClass = styles.groupIcon(isActive);
    switch (group) {
      case IngredientGroup.SEAFOOD:
        return <Fish size={14} className={iconClass} aria-hidden="true" />;
      case IngredientGroup.MEAT:
        return <Beef size={14} className={iconClass} aria-hidden="true" />;
      case IngredientGroup.VEGETABLE:
        return <LeafyGreen size={14} className={iconClass} aria-hidden="true" />;
      case IngredientGroup.ALL:
      default:
        return <Layers size={14} className={iconClass} aria-hidden="true" />;
    }
  };

  const handleGroupClick = (group: IngredientGroup) => {
    try {
      onSelectGroup(group);
    } catch (err) {
      console.error('素材グループの切り替えに失敗しました:', err);
    }
  };

  const handleOptionClick = (ingredientId: string) => {
    try {
      onSelectIngredient(ingredientId === selectedIngredientId ? 'ALL' : ingredientId);
    } catch (err) {
      console.error('素材種別の切り替えに失敗しました:', err);
    }
  };

  const handleTagClick = (tag: string) => {
    try {
      const next = tag.toLowerCase() === selectedTag.toLowerCase() ? '' : tag;
      onSelectTag(next);
    } catch (err) {
      console.error('タグ絞り込みの切り替えに失敗しました:', err);
    }
  };

  return (
    <div className={styles.wrapper} role="region" aria-label="素材とタグの絞り込み">
      {/* ヘッダー行 */}
      <div className={styles.headerRow}>
        <span className={styles.headingLabel}>
          <Utensils size={14} className={styles.headingIcon} aria-hidden="true" />
          <span>素材（魚介・肉・野菜）・タグで探す</span>
        </span>
        {hasActiveIngredientOrTag && (
          <div className={styles.headerActions}>
            <button
              type="button"
              onClick={onClearAll}
              className={styles.resetButton}
            >
              <X size={12} aria-hidden="true" />
              <span>素材・タグをクリア</span>
            </button>
          </div>
        )}
      </div>

      {/* 1. 主素材グループ（すべて / 魚介 / 肉 / 野菜・山菜） */}
      <div className={styles.groupRow} role="tablist" aria-label="主素材グループ">
        {IngredientFilterService.GROUP_ORDER.map((group) => {
          const isActive = selectedGroup === group;
          const meta = IngredientFilterService.getGroupMeta(group);
          const count = getGroupCount(group);

          return (
            <button
              key={group}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleGroupClick(group)}
              className={styles.groupButton(group, isActive)}
            >
              {renderGroupIcon(group, isActive)}
              <span>{meta.shortLabel}</span>
              <span className={styles.groupCount(isActive)}>({count})</span>
            </button>
          );
        })}
      </div>

      {/* 2. 具体的な素材種別（魚介・肉・野菜のいずれかを選択時に展開） */}
      {selectedGroup !== IngredientGroup.ALL && visibleIngredientOptions.length > 0 && (
        <div className={styles.subRow} role="group" aria-label="具体的な素材の種類">
          <span className={styles.subLabel}>種類：</span>
          <button
            type="button"
            onClick={() => onSelectIngredient('ALL')}
            className={styles.subButton(selectedIngredientId === 'ALL')}
          >
            <span>すべて</span>
          </button>
          {visibleIngredientOptions.map(({ option, count }) => {
            const isActive = selectedIngredientId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => handleOptionClick(option.id)}
                className={styles.subButton(isActive)}
              >
                <span>{option.label}</span>
                <span className={styles.subCount(isActive)}>({count})</span>
              </button>
            );
          })}
        </div>
      )}

      {/* 3. タグ絞り込み */}
      {availableTags.length > 0 && (
        <div className={styles.tagBlock}>
          <div className={styles.tagHeaderRow}>
            <span className={styles.tagHeading}>
              <Tag size={13} className={styles.headingIcon} aria-hidden="true" />
              <span>タグ絞り込み</span>
            </span>

            {availableTags.length > COLLAPSED_TAG_LIMIT && (
              <button
                type="button"
                onClick={() => {
                  setIsTagsExpanded((prev) => {
                    if (prev) setTagFilterQuery('');
                    return !prev;
                  });
                }}
                className={styles.tagToggleBtn}
                aria-expanded={isTagsExpanded}
              >
                <span>
                  {isTagsExpanded
                    ? 'タグを折りたたむ'
                    : `すべてのタグを見る（全${availableTags.length}件）`}
                </span>
                {isTagsExpanded ? (
                  <ChevronUp size={13} aria-hidden="true" />
                ) : (
                  <ChevronDown size={13} aria-hidden="true" />
                )}
              </button>
            )}
          </div>

          {/* 展開時のタグ名クイック検索 */}
          {isTagsExpanded && (
            <div className={styles.tagSearchWrap}>
              <Search size={13} className={styles.tagSearchIcon} aria-hidden="true" />
              <input
                type="text"
                value={tagFilterQuery}
                onChange={(e) => setTagFilterQuery(e.target.value)}
                placeholder="タグ名で絞り込む..."
                aria-label="タグ名で絞り込む"
                className={styles.tagSearchInput}
              />
              {tagFilterQuery && (
                <button
                  type="button"
                  onClick={() => setTagFilterQuery('')}
                  className={styles.tagSearchClear}
                  aria-label="タグ検索をクリア"
                >
                  <X size={13} />
                </button>
              )}
            </div>
          )}

          {/* タグボタン一覧 */}
          {displayedTags.length === 0 ? (
            <p className={styles.tagEmptyNote}>一致するタグが見つかりませんでした。</p>
          ) : (
            <div
              className={isTagsExpanded ? styles.tagListExpanded : styles.tagListScroll}
              role="group"
              aria-label="タグ一覧"
            >
              {displayedTags.map(({ tag, count }) => {
                const isActive =
                  selectedTag.trim().toLowerCase() === tag.trim().toLowerCase();
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => handleTagClick(tag)}
                    aria-pressed={isActive}
                    className={styles.tagButton(isActive)}
                  >
                    <Hash size={11} aria-hidden="true" />
                    <span>{tag}</span>
                    <span className={styles.tagCount(isActive)}>({count})</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* 選択中の素材・タグ条件サマリー */}
      {hasActiveIngredientOrTag && (
        <div className={styles.activeRow}>
          <span className={styles.activeLabel}>適用中の条件：</span>
          {selectedGroup !== IngredientGroup.ALL && (
            <button
              type="button"
              onClick={() => onSelectGroup(IngredientGroup.ALL)}
              className={styles.activeItemBtn}
              aria-label={`素材グループ「${IngredientFilterService.getGroupMeta(selectedGroup).shortLabel}」を解除`}
            >
              <span>
                素材：{IngredientFilterService.getGroupMeta(selectedGroup).shortLabel}
                {selectedOptionMeta ? ` / ${selectedOptionMeta.label}` : ''}
              </span>
              <X size={11} aria-hidden="true" />
            </button>
          )}
          {selectedTag && (
            <button
              type="button"
              onClick={() => onSelectTag('')}
              className={styles.activeItemBtn}
              aria-label={`タグ「${selectedTag}」を解除`}
            >
              <span>#{selectedTag}</span>
              <X size={11} aria-hidden="true" />
            </button>
          )}
        </div>
      )}
    </div>
  );
};
