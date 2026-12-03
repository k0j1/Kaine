import React from 'react';
import { ExternalLink, ArrowRight, Smartphone, MapPin, Star, Info, BookOpen } from 'lucide-react';
import { MEDIA_LINKS } from '../constants';
import { ResilientImage } from './ResilientImage';
import { ImageAltService } from '../services/imageAltService';
import { AppTheme } from '../theme';

/**
 * 掲載情報・外部リンクセクションコンポーネント
 * 公式note記事（「割烹食堂かいねのこだわり」「低温火入の肉料理」「麺料理」等）、公式Instagram、Googleマップ、グルメポータルへのリンクを集約展示します。
 */
const MediaSection: React.FC = () => {
  const styles = AppTheme.getMediaSectionClasses();
  const headerClass = AppTheme.getSectionHeaderClass();

  const getIcon = (id: string) => {
    const iconProps = {
      className: styles.mediaIcon,
      strokeWidth: AppTheme.icons.stroke,
      'aria-hidden': true as const
    };
    if (id.startsWith('note')) return <BookOpen {...iconProps} />;
    switch (id) {
      case 'instagram':
        return <Smartphone {...iconProps} />;
      case 'google':
        return <MapPin {...iconProps} />;
      case 'tabelog':
        return <Star {...iconProps} />;
      default:
        return <Info {...iconProps} />;
    }
  };

  return (
    <section id="media" className={styles.section}>
      <div className={AppTheme.spacing.containerMax}>
        <div className={headerClass.wrapper}>
          <p className={headerClass.subtitle}>Media &amp; Official Links</p>
          <h2 className={headerClass.title}>掲載情報・公式リンク</h2>
          <div className={headerClass.ornament}></div>
          <p className={headerClass.lead}>
            割烹食堂かいねの料理哲学や季節のお料理アーカイブは、各メディア・公式noteでもご覧いただけます。<br className="hidden sm:inline" />
            店主自ら執筆した公式noteコラムもぜひご一読ください。
          </p>
        </div>

        <div className={styles.grid}>
          {MEDIA_LINKS.map((link) => {
            const isNote = link.id.startsWith('note');
            return (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.card(isNote)}
              >
                <div className={styles.mediaWrap}>
                  <ResilientImage
                    src={link.image}
                    alt={ImageAltService.buildMediaLinkAlt(link)}
                    fallbackLabel={link.siteName}
                    className={styles.mediaImage}
                  />
                  <div className={styles.mediaScrim} aria-hidden="true"></div>

                  <div className={styles.mediaTitleBar}>
                    {getIcon(link.id)}
                    <span className={styles.mediaSiteName}>{link.siteName}</span>
                  </div>
                </div>

                <div className={styles.body}>
                  <div>
                    <div className={styles.metaRow}>
                      {isNote && (
                        <>
                          <span className={styles.metaOrigin}>公式note</span>
                          <span className={styles.metaDivider} aria-hidden="true">·</span>
                        </>
                      )}
                      <span className={styles.metaTags}>{link.tags.join(' · ')}</span>
                    </div>

                    <p className={styles.description}>
                      {link.description}
                    </p>
                  </div>

                  <div className={styles.footer}>
                    <span className={styles.ctaLabel}>
                      <span>{isNote ? 'noteで記事を読む' : 'サイトを見る'}</span>
                      <ArrowRight className={styles.ctaArrow} strokeWidth={AppTheme.icons.stroke} aria-hidden="true" />
                    </span>
                    <ExternalLink className={styles.externalIcon} strokeWidth={AppTheme.icons.stroke} aria-hidden="true" />
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MediaSection;
