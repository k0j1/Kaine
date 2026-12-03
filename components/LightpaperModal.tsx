import React, { useEffect } from 'react';
import { X, BookOpen, CheckCircle2, MapPin, ExternalLink } from 'lucide-react';
import { LIGHTPAPER_DATA, APP_VERSION, GOOGLE_MAPS_LOCATION_URL, NOTE_ARTICLE_URL } from '../constants';
import { AppTheme } from '../theme';

interface LightpaperModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * 割烹食堂かいね ライトペーパー（設計仕様書・技術規格・アップデート履歴）モーダル
 * 仕様変更履歴（公式note記事連携、実物お料理写真ギャラリー）や料理技術規格を明文化して開示します。
 */
export const LightpaperModal: React.FC<LightpaperModalProps> = ({ isOpen, onClose }) => {
  // ESCキーで閉じる & 背面スクロール抑止
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    let previousOverflow = '';
    try {
      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } catch (err) {
      console.warn('仕様書モーダルの初期化に失敗しました:', err);
    }

    return () => {
      try {
        document.body.style.overflow = previousOverflow;
        window.removeEventListener('keydown', handleKeyDown);
      } catch (err) {
        console.warn('仕様書モーダルのクリーンアップに失敗しました:', err);
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const styles = AppTheme.getLightpaperModalClasses();

  return (
    <div
      className={styles.backdrop}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightpaper-modal-title"
    >
      <div
        className={styles.dialog}
        onClick={(e) => e.stopPropagation()}
      >
        {/* クローズボタン（44px以上のタッチ領域） */}
        <button
          type="button"
          onClick={onClose}
          className={styles.closeBtn}
          aria-label="閉じる"
        >
          <X size={AppTheme.icons.lg} strokeWidth={AppTheme.icons.stroke} aria-hidden="true" />
        </button>

        {/* ヘッダー（丸ピルや過剰装飾を排した仕様書体裁） */}
        <div className={styles.header}>
          <div className={styles.headerKicker}>
            <BookOpen size={AppTheme.icons.sm} strokeWidth={AppTheme.icons.stroke} aria-hidden="true" />
            <span>割烹食堂かいね 公式ライトペーパー</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">v{APP_VERSION}</span>
          </div>
          <h2 id="lightpaper-modal-title" className={styles.headerTitle}>
            店舗思想 ＆ デジタル体験仕様書
          </h2>
          <p className={styles.headerSubtitle}>
            Kappo Shokudo Kaine Specification &amp; Architectural Whitepaper
          </p>
        </div>

        {/* 各セクション（ヘアライン区切りでカード内カードの入れ子を解消） */}
        <div className={styles.sectionsStack}>
          {LIGHTPAPER_DATA.map((section) => (
            <section key={section.id} className={styles.sectionBlock}>
              <h3 className={styles.sectionTitle}>
                {section.title}
              </h3>
              <p className={styles.sectionSubtitle}>
                {section.subtitle}
              </p>

              <div className={styles.paragraphList}>
                {section.content.map((p, idx) => (
                  <p key={idx} className={styles.paragraph}>
                    {p}
                  </p>
                ))}
              </div>

              {section.specs && section.specs.length > 0 && (
                <div className={styles.specsGrid}>
                  {section.specs.map((spec, sIdx) => (
                    <div key={sIdx} className={styles.specItem}>
                      <div className={styles.specLabel}>
                        <CheckCircle2 size={AppTheme.icons.xs} strokeWidth={AppTheme.icons.stroke} className="text-[#7f5f22] shrink-0" aria-hidden="true" />
                        <span>{spec.label}</span>
                      </div>
                      <div className={styles.specValue}>
                        {spec.value}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>

        {/* 関連外部リンク（和モダン統一トーン） */}
        <div className={styles.linksStack}>
          <div className={styles.linkRow}>
            <div className={styles.linkTextWrap}>
              <h4 className={styles.linkTitle}>
                <BookOpen size={AppTheme.icons.sm} strokeWidth={AppTheme.icons.stroke} className="text-[#7f5f22]" aria-hidden="true" />
                <span>店主執筆 note公式コラム</span>
              </h4>
              <p className={styles.linkDesc}>
                『割烹食堂かいねのこだわり』全文をnoteプラットフォームにてご覧いただけます。
              </p>
            </div>
            <a
              href={NOTE_ARTICLE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.linkAction}
            >
              <span>noteで全文を読む</span>
              <ExternalLink size={AppTheme.icons.xs} strokeWidth={AppTheme.icons.stroke} aria-hidden="true" />
            </a>
          </div>

          <div className={styles.linkRow}>
            <div className={styles.linkTextWrap}>
              <h4 className={styles.linkTitle}>
                <MapPin size={AppTheme.icons.sm} strokeWidth={AppTheme.icons.stroke} className="text-[#7f5f22]" aria-hidden="true" />
                <span>店舗アクセス・地図案内</span>
              </h4>
              <p className={styles.linkDesc}>
                Googleマップにて店舗の正確な位置やルート案内をご確認いただけます。
              </p>
            </div>
            <a
              href={GOOGLE_MAPS_LOCATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.linkAction}
            >
              <span>店舗地図を開く</span>
              <ExternalLink size={AppTheme.icons.xs} strokeWidth={AppTheme.icons.stroke} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* フッター */}
        <div className={styles.footer}>
          <button
            type="button"
            onClick={onClose}
            className={`${AppTheme.getButtonClass('primary')} px-10`}
          >
            閉じる
          </button>
        </div>
      </div>
    </div>
  );
};
