import React, { useState } from 'react';
import { MENU_DATA } from '../constants';
import { MenuCategory, MenuSectionData } from '../types';
import { AppTheme } from '../theme';

/**
 * お品書きセクションコンポーネント
 * 昼のお食事・ランチサイド・一品料理・夜のコース・お飲み物をタブ切替で表示します。
 * 過度な点滅装飾を排し、和食店のお品書きらしい整然とした価格整列と読みやすい階層で構成しています。
 */
const MenuSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>(MenuCategory.LUNCH);

  const activeData: MenuSectionData | undefined = MENU_DATA.find((d) => d.category === activeCategory);
  const headerClass = AppTheme.getSectionHeaderClass();
  const styles = AppTheme.getMenuSectionClasses();

  // Helper for tab labels
  const getTabLabel = (cat: MenuCategory) => {
    switch (cat) {
      case MenuCategory.LUNCH:
        return '昼のお食事';
      case MenuCategory.SIDES:
        return 'ランチサイド';
      case MenuCategory.ALACARTE:
        return '一品料理';
      case MenuCategory.DINNER:
        return '夜のコース';
      case MenuCategory.DRINKS:
        return 'お飲み物';
      default:
        return cat;
    }
  };

  const handleSelectCategory = (cat: MenuCategory) => {
    try {
      setActiveCategory(cat);
    } catch (err) {
      console.error('お品書きカテゴリー切替中にエラーが発生しました:', err);
    }
  };

  return (
    <section id="menu" className={styles.section}>
      <div className={AppTheme.spacing.containerNarrow}>
        <div className={headerClass.wrapper}>
          <p className={headerClass.subtitle}>Menu</p>
          <h2 className={headerClass.title}>お品書き</h2>
          <div className={headerClass.ornament}></div>
        </div>

        {/* Category Tabs（44px以上のタッチ領域・ARIAタブリスト対応） */}
        <div className={styles.tabsBar} role="tablist" aria-label="お品書きカテゴリー">
          {Object.values(MenuCategory).map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectCategory(cat)}
                className={styles.tabButton(isActive)}
              >
                {getTabLabel(cat)}
              </button>
            );
          })}
        </div>

        {/* Rice Refill Notice for Lunch（点滅ピルを廃した品格あるご案内帯） */}
        {activeCategory === MenuCategory.LUNCH && (
          <div className={styles.lunchNotice}>
            <span className={styles.lunchNoticeTag}>ご飯おかわり無料</span>
            <span className={styles.lunchNoticeText}>
              昼の定食・お食事は炊き立てのご飯をおかわり自由でお楽しみいただけます。
            </span>
          </div>
        )}

        {/* Menu Items List */}
        <div className={styles.listContainer} role="tabpanel">
          {activeData?.items.map((item) => (
            <div key={item.id} className={styles.itemRow}>
              <div className={styles.itemTextWrap}>
                <h3 className={styles.itemName}>{item.name}</h3>
                {item.description && (
                  <p className={styles.itemDescription}>{item.description}</p>
                )}
              </div>
              <div className={styles.itemPrice}>
                {item.price}
              </div>
            </div>
          ))}
        </div>

        <div className={styles.footnoteWrap}>
          <p className={styles.footnote}>
            ※価格は全て税込です。仕入れ状況により内容が変更となる場合がございます。
          </p>
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
