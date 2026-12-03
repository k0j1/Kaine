import React, { useState, useEffect } from 'react';
import { MapPin, Car, Maximize2, X, ExternalLink } from 'lucide-react';
import { ADDRESS, PARKING_IMAGE_URL, GOOGLE_MAPS_LOCATION_URL } from '../constants';
import { ResilientImage } from './ResilientImage';
import { ImageAltService } from '../services/imageAltService';
import { AppTheme } from '../theme';

/**
 * アクセス・駐車場案内セクションコンポーネント
 * 店舗マップと公式駐車場案内図（拡大確認モーダル付き）を表示します。
 */
const AccessSection: React.FC = () => {
  const [isParkingModalOpen, setIsParkingModalOpen] = useState(false);

  // モーダル表示中のESCキー終了および背面スクロール抑止
  useEffect(() => {
    if (!isParkingModalOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsParkingModalOpen(false);
      }
    };

    let previousOverflow = '';
    try {
      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } catch (err) {
      console.warn('駐車場モーダルの初期化に失敗しました:', err);
    }

    return () => {
      try {
        document.body.style.overflow = previousOverflow;
        window.removeEventListener('keydown', handleKeyDown);
      } catch (err) {
        console.warn('駐車場モーダルのクリーンアップに失敗しました:', err);
      }
    };
  }, [isParkingModalOpen]);

  const headerClass = AppTheme.getSectionHeaderClass();
  const styles = AppTheme.getAccessSectionClasses();

  return (
    <section id="access" className={styles.section}>
      <div className={AppTheme.spacing.containerMax}>
        <div className={headerClass.wrapper}>
          <p className={headerClass.subtitle}>Access</p>
          <h2 className={headerClass.title}>アクセス・駐車場</h2>
          <div className={headerClass.ornament}></div>
        </div>

        <div className={styles.grid}>
          {/* Google Map Column（モバイルでも常時視認性の高いカラー表示） */}
          <div className={styles.column}>
            <div className={styles.subHeader}>
              <MapPin size={AppTheme.icons.lg} strokeWidth={AppTheme.icons.stroke} className={styles.subHeaderIcon} aria-hidden="true" />
              <h3 className={styles.subHeaderTitle}>店舗の場所</h3>
            </div>
            <div className={styles.mapFrameWrap}>
              <iframe
                title="割烹食堂かいね（福島県郡山市菜根）の所在地Googleマップ"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(ADDRESS)}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
                width="100%"
                height="100%"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className={styles.mapIframe}
              ></iframe>
            </div>
            <div className={styles.addressRow}>
              <span className={styles.addressText}>{ADDRESS}</span>
              <a
                href={GOOGLE_MAPS_LOCATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.mapExternalLink}
              >
                <span>Googleマップで見る</span>
                <ExternalLink size={AppTheme.icons.xs} strokeWidth={AppTheme.icons.stroke} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Parking Info Column */}
          <div className={styles.column}>
            <div className={styles.subHeader}>
              <Car size={AppTheme.icons.lg} strokeWidth={AppTheme.icons.stroke} className={styles.subHeaderIcon} aria-hidden="true" />
              <h3 className={styles.subHeaderTitle}>駐車場のご案内</h3>
            </div>

            <div className={styles.parkingCard}>
              <p className={styles.parkingCapacity}>全10台完備</p>
              <ul className={styles.parkingList}>
                <li>
                  当店すぐそば：<span className={styles.parkingStrong}>6台</span>
                </li>
                <li>
                  斜め向かい「tictac hair」様 左わき坂道途中の右側 ビル裏契約駐車場：<span className={styles.parkingStrong}>4台（4・5・8・9番）</span>
                </li>
              </ul>

              <button
                type="button"
                onClick={() => setIsParkingModalOpen(true)}
                aria-label="駐車場案内図を拡大表示する"
                className={styles.parkingMapTrigger}
                title="クリックで駐車場案内図を拡大表示"
              >
                <ResilientImage
                  src={PARKING_IMAGE_URL}
                  alt={ImageAltService.buildParkingMapAlt(false)}
                  fallbackLabel="駐車場案内図"
                  className={styles.parkingMapImage}
                />
                <span className={styles.parkingMapHint}>
                  <Maximize2 size={AppTheme.icons.xs} strokeWidth={AppTheme.icons.stroke} aria-hidden="true" />
                  <span>タップして案内図を拡大表示</span>
                </span>
              </button>

              <p className={styles.parkingNotice}>
                ※当店ご利用以外の方の駐車・近隣への迷惑行為はお断りいたします。当駐車場での盗難・事故については一切責任を負いません。
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 駐車場案内図 拡大モーダル（ARIA dialog・背面スクロール抑止・44px閉じるボタン） */}
      {isParkingModalOpen && (
        <div
          className={styles.modalBackdrop}
          onClick={() => setIsParkingModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="parking-modal-caption"
        >
          <div
            className={styles.modalDialog}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsParkingModalOpen(false)}
              className={styles.modalCloseBtn}
              aria-label="閉じる"
            >
              <X size={AppTheme.icons.lg} strokeWidth={AppTheme.icons.stroke} aria-hidden="true" />
            </button>
            <div className={styles.modalImageWrap}>
              <ResilientImage
                src={PARKING_IMAGE_URL}
                alt={ImageAltService.buildParkingMapAlt(true)}
                fallbackLabel="駐車場案内図"
                loading="eager"
                className={styles.modalImage}
              />
            </div>
            <p id="parking-modal-caption" className={styles.modalCaption}>
              割烹食堂かいね 駐車場のご案内（全10台：店舗すぐそば6台／斜め向かいビル裏契約駐車場4台〔4・5・8・9番〕）
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

export default AccessSection;
