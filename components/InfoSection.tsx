import React from 'react';
import { MapPin, Clock, Phone, Calendar, Instagram, ExternalLink, BookOpen } from 'lucide-react';
import {
  ADDRESS,
  PHONE_NUMBER,
  RESERVATION_URL,
  GOOGLE_MAPS_LOCATION_URL,
  NOTE_ARTICLE_URL,
  APP_VERSION
} from '../constants';
import { AppTheme } from '../theme';

/**
 * 店舗情報・フッターセクションコンポーネント
 * 暗背景上でのWCAG AAコントラスト確保、tabular-numsによる営業時間・電話番号の視認性向上、
 * 1つの主アクション（電話問い合わせ）と統一副アクションの階層構成を実装しています。
 */
const InfoSection: React.FC = () => {
  const styles = AppTheme.getInfoSectionClasses();
  const sanitizedPhone = PHONE_NUMBER.replace(/-/g, '');

  return (
    <section id="info" className={styles.section}>
      <div className={AppTheme.spacing.containerNarrow}>
        <p className={styles.headingSubtitle}>Information</p>
        <h2 className={styles.headingTitle}>店舗情報</h2>
        <div className={styles.headingOrnament}></div>

        <div className={styles.card}>
          <div className={styles.grid}>
            {/* Left Column */}
            <div className={styles.column}>
              <div className={styles.row}>
                <MapPin size={AppTheme.icons.lg} strokeWidth={AppTheme.icons.stroke} className={styles.rowIcon} aria-hidden="true" />
                <div>
                  <h3 className={styles.rowLabel}>住所</h3>
                  <p className={styles.rowValue}>{ADDRESS}</p>
                  <a
                    href={GOOGLE_MAPS_LOCATION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.routeLink}
                  >
                    <span>Googleマップでルートを確認</span>
                    <ExternalLink size={AppTheme.icons.xs} strokeWidth={AppTheme.icons.stroke} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className={styles.row}>
                <Phone size={AppTheme.icons.lg} strokeWidth={AppTheme.icons.stroke} className={styles.rowIcon} aria-hidden="true" />
                <div>
                  <h3 className={styles.rowLabel}>お問い合わせ</h3>
                  <p className={styles.phoneValue}>{PHONE_NUMBER}</p>
                  <p className={styles.subNote}>※予約・お問い合わせ専用（070-9133-1290）</p>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className={styles.column}>
              <div className={styles.row}>
                <Clock size={AppTheme.icons.lg} strokeWidth={AppTheme.icons.stroke} className={styles.rowIcon} aria-hidden="true" />
                <div>
                  <h3 className={styles.rowLabel}>営業時間</h3>
                  <p className={styles.hoursLine}>
                    <span className={styles.hoursTag}>ランチ</span>
                    <span>11:30 - 13:30 (L.O.)</span>
                  </p>
                  <p className={styles.hoursLine}>
                    <span className={styles.hoursTag}>ディナー</span>
                    <span>18:00 - 22:00 (L.O. 21:00)</span>
                  </p>
                </div>
              </div>

              <div className={styles.row}>
                <Calendar size={AppTheme.icons.lg} strokeWidth={AppTheme.icons.stroke} className={styles.rowIcon} aria-hidden="true" />
                <div>
                  <h3 className={styles.rowLabel}>定休日</h3>
                  <p className={styles.rowValue}>日曜日</p>
                  <p className={styles.subNote}>※その他、不定休あり（Instagramにて随時告知）</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Action Buttons（主アクション1つ＋統一された副アクション群） */}
          <div className={styles.actionsRow}>
            <a
              href={`tel:${sanitizedPhone}`}
              className={styles.primaryAction}
            >
              <Phone size={AppTheme.icons.md} strokeWidth={AppTheme.icons.stroke} aria-hidden="true" />
              <span>お電話でお問い合わせ</span>
            </a>
            <a
              href={GOOGLE_MAPS_LOCATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondaryAction}
            >
              <MapPin size={AppTheme.icons.md} strokeWidth={AppTheme.icons.stroke} className="text-[#e6c887]" aria-hidden="true" />
              <span>Googleマップで場所を見る</span>
            </a>
            <a
              href={NOTE_ARTICLE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondaryAction}
            >
              <BookOpen size={AppTheme.icons.md} strokeWidth={AppTheme.icons.stroke} className="text-[#e6c887]" aria-hidden="true" />
              <span>公式note「こだわり」記事</span>
            </a>
            <a
              href={RESERVATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondaryAction}
            >
              <Instagram size={AppTheme.icons.md} strokeWidth={AppTheme.icons.stroke} className="text-[#e6c887]" aria-hidden="true" />
              <span>公式Instagramを見る</span>
            </a>
          </div>
        </div>

        <footer className={styles.footer}>
          <p>&copy; {new Date().getFullYear()} 割烹食堂 かいね All Rights Reserved.</p>
          <p className={styles.versionText}>Version {APP_VERSION}</p>
        </footer>
      </div>
    </section>
  );
};

export default InfoSection;
