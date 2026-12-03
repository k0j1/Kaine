import React, { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, ExternalLink, Images } from 'lucide-react';
import { PhotoItemModel, GalleryService } from '../services/galleryService';
import { CategoryIcon } from './CategoryIcon';
import { ResilientImage } from './ResilientImage';
import { ImageAltService } from '../services/imageAltService';
import { AppTheme } from '../theme';

interface PhotoModalProps {
  photo: PhotoItemModel | null;
  allPhotos: PhotoItemModel[];
  onClose: () => void;
  onSelectPhoto: (photo: PhotoItemModel) => void;
}

/**
 * 料理写真拡大・詳細モーダルコンポーネント
 * オブジェクト指向で設計されたPhotoItemModelを受け取り、割烹食堂かいねの実際のお料理詳細や公式note解説を表示します。
 * （※Googleマップからの写真掲載の記載および3D確認機能は全て削除、複数アングル切替・背面スクロール抑止に対応）
 */
export const PhotoModal: React.FC<PhotoModalProps> = ({
  photo,
  allPhotos,
  onClose,
  onSelectPhoto
}) => {
  const [showAltImage, setShowAltImage] = useState(false);

  useEffect(() => {
    setShowAltImage(false);
  }, [photo?.id]);

  const currentIndex = photo ? allPhotos.findIndex((p) => p.id === photo.id) : -1;

  const handlePrev = React.useCallback(() => {
    try {
      if (allPhotos.length === 0) return;
      if (currentIndex > 0) {
        onSelectPhoto(allPhotos[currentIndex - 1]);
      } else {
        onSelectPhoto(allPhotos[allPhotos.length - 1]);
      }
    } catch (err) {
      console.error('前の写真への切替中にエラーが発生しました:', err);
    }
  }, [allPhotos, currentIndex, onSelectPhoto]);

  const handleNext = React.useCallback(() => {
    try {
      if (allPhotos.length === 0) return;
      if (currentIndex < allPhotos.length - 1) {
        onSelectPhoto(allPhotos[currentIndex + 1]);
      } else {
        onSelectPhoto(allPhotos[0]);
      }
    } catch (err) {
      console.error('次の写真への切替中にエラーが発生しました:', err);
    }
  }, [allPhotos, currentIndex, onSelectPhoto]);

  // ESCキーで閉じる & 左右キーで写真移動 & 背面スクロール抑止
  useEffect(() => {
    if (!photo) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };

    let previousOverflow = '';
    try {
      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } catch (err) {
      console.warn('写真モーダルのイベント登録に失敗しました:', err);
    }

    return () => {
      try {
        document.body.style.overflow = previousOverflow;
        window.removeEventListener('keydown', handleKeyDown);
      } catch (err) {
        console.warn('写真モーダルのクリーンアップに失敗しました:', err);
      }
    };
  }, [photo, onClose, handlePrev, handleNext]);

  if (!photo) return null;

  const displayImageUrl = showAltImage && photo.altImageUrl ? photo.altImageUrl : photo.imageUrl;
  const styles = AppTheme.getPhotoModalClasses();
  const seasonClasses = AppTheme.getSeasonFilterClasses();
  const categoryClasses = AppTheme.getCategoryFilterClasses();

  return (
    <div
      className={styles.backdrop}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="photo-modal-title"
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

        {/* 前後ナビゲーションボタン（PC表示） */}
        {allPhotos.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              className={styles.navBtn('left')}
              aria-label="前の写真"
            >
              <ChevronLeft size={22} strokeWidth={AppTheme.icons.stroke} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className={styles.navBtn('right')}
              aria-label="次の写真"
            >
              <ChevronRight size={22} strokeWidth={AppTheme.icons.stroke} aria-hidden="true" />
            </button>
          </>
        )}

        <div className={styles.grid}>
          {/* 画像表示エリア */}
          <div className={styles.mediaCol}>
            <ResilientImage
              src={displayImageUrl}
              alt={ImageAltService.buildDishAlt(
                photo,
                showAltImage && photo.altImageUrl ? 'modal-alt' : 'modal'
              )}
              fallbackLabel={photo.title}
              loading="eager"
              className={styles.mediaImage}
            />

            {/* かいねお料理出典ラベル */}
            <div className={categoryClasses.modalBadge}>
              <CategoryIcon category={photo.category} size={AppTheme.icons.xs} className={categoryClasses.modalBadgeIcon} />
              <span>{photo.subCategory || GalleryService.getCategoryLabel(photo.category)}</span>
            </div>

            {/* 2枚目写真（仕込み写真等）切替ボタン */}
            {photo.altImageUrl && (
              <button
                type="button"
                onClick={() => setShowAltImage((prev) => !prev)}
                className={styles.altAngleBtn}
              >
                <Images size={AppTheme.icons.xs} strokeWidth={AppTheme.icons.stroke} aria-hidden="true" />
                <span>{showAltImage ? 'メイン写真を見る' : '別アングルを見る'}</span>
              </button>
            )}
          </div>

          {/* 料理詳細・情報エリア */}
          <div className={styles.infoCol}>
            <div>
              <div className={styles.metaRow}>
                <span className={styles.author}>
                  {photo.authorName}
                </span>
                {photo.price && (
                  <span className={styles.price}>
                    {photo.price}
                  </span>
                )}
              </div>

              <h3 id="photo-modal-title" className={styles.title}>
                {photo.title}
              </h3>

              <div className={styles.ornament}></div>

              <p className={styles.description}>
                {photo.description}
              </p>

              {/* 旬の季節表示 */}
              <div className={seasonClasses.modalSeasonRow}>
                <span className={seasonClasses.modalSeasonLabel}>旬・季節区分</span>
                <span className={seasonClasses.modalSeasonValue}>{photo.seasonLabel}</span>
              </div>

              {/* ゼロピル原則に沿ったクリーンな素材・技法メタデータ */}
              {photo.tags.length > 0 && (
                <div className={styles.tagsBlock}>
                  <p className={styles.tagsLabel}>使用食材・調理技法</p>
                  <p className={styles.tagsValue}>
                    {photo.tags.join(' · ')}
                  </p>
                </div>
              )}
            </div>

            {/* アクションボタン */}
            <div className={styles.actionsWrap}>
              <div className={styles.actionsRow}>
                {photo.sourceArticleUrl && (
                  <a
                    href={photo.sourceArticleUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex-1 ${AppTheme.getButtonClass('outline')} text-sm gap-1.5`}
                  >
                    <span>note記事を見る</span>
                    <ExternalLink size={AppTheme.icons.sm} strokeWidth={AppTheme.icons.stroke} aria-hidden="true" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className={`flex-1 ${AppTheme.getButtonClass('primary')} text-sm`}
                >
                  <span>一覧に戻る</span>
                </button>
              </div>

              {/* モバイル用ナビゲーション（44pxタッチターゲット） */}
              {allPhotos.length > 1 && (
                <div className={styles.mobileNavRow}>
                  <button
                    type="button"
                    onClick={handlePrev}
                    className={styles.mobileNavBtn}
                  >
                    ← 前の写真
                  </button>
                  <span className={styles.mobileCounter}>
                    {currentIndex + 1} / {allPhotos.length}
                  </span>
                  <button
                    type="button"
                    onClick={handleNext}
                    className={styles.mobileNavBtn}
                  >
                    次の写真 →
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
