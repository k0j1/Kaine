import React, { useState, useMemo } from 'react';
import {
  BookOpen,
  ExternalLink,
  Check,
  ChevronRight,
  UtensilsCrossed,
  Flame,
  HeartHandshake,
  Fish,
  Droplet,
  ArrowRight
} from 'lucide-react';
import { CommitmentService } from '../services/commitmentService';
import { ImageAltService } from '../services/imageAltService';
import { ResilientImage } from './ResilientImage';
import { AppTheme } from '../theme';

interface ConceptProps {
  onExploreGallery?: () => void;
}

const SUMMARY_HIGHLIGHTS = [
  {
    index: '01',
    title: '名店仕込みの確かな技術',
    description:
      '割烹一筋の板前が魚と食材の状態を見極め、包丁の入れ方ひとつから出汁の引き方まで誠実に仕上げます。'
  },
  {
    index: '02',
    title: '自家製調味料への矜持',
    description:
      '干し椎茸と昆布の「特製出汁ソース」、季節のプラム等の「果実塩」、長期熟成赤酢など、調味料もすべて手作り。'
  },
  {
    index: '03',
    title: '日常に寄り添う食堂の心',
    description:
      '気取らず誰もがくつろげる空間。昼はご飯おかわり自由の絶品定食、夜は旬の酒菜と地酒で心ほどけるひとときを。'
  }
];

/**
 * こだわりセクションコンポーネント (Concept & Commitment)
 * note公式記事「割烹食堂かいねのこだわり (https://note.com/firm_emu2667/n/nf27eed0b29ce)」を取り入れ、
 * 店名（海の音色）の由来、日替わりのお品書き、手作り調味料、火入れの科学、おもてなしの5大哲学を体系的に表現します。
 */
const Concept: React.FC<ConceptProps> = ({ onExploreGallery }) => {
  // OOP CommitmentServiceからデータを取得
  const commitmentService = useMemo(() => CommitmentService.getInstance(), []);
  const pillars = useMemo(() => commitmentService.getAllPillars(), [commitmentService]);
  const noteArticleUrl = commitmentService.getNoteArticleUrl();

  // 現在選択中のこだわり（タブ切替用）
  const [selectedPillarId, setSelectedPillarId] = useState<string>(pillars[0]?.id || 'name-philosophy');

  const selectedPillar = useMemo(() => {
    return pillars.find((p) => p.id === selectedPillarId) || pillars[0];
  }, [pillars, selectedPillarId]);

  // アイコンマッピング（線幅統一）
  const getPillarIcon = (index: number) => {
    const props = {
      size: AppTheme.icons.md,
      strokeWidth: AppTheme.icons.stroke,
      'aria-hidden': true as const
    };
    switch (index) {
      case 0:
        return <Fish {...props} />;
      case 1:
        return <UtensilsCrossed {...props} />;
      case 2:
        return <Droplet {...props} />;
      case 3:
        return <Flame {...props} />;
      case 4:
      default:
        return <HeartHandshake {...props} />;
    }
  };

  const handleSelectPillar = (pillarId: string) => {
    try {
      setSelectedPillarId(pillarId);
    } catch (err) {
      console.error('こだわり項目の切り替え中にエラーが発生しました:', err);
    }
  };

  const headerClass = AppTheme.getSectionHeaderClass();
  const styles = AppTheme.getConceptClasses();

  return (
    <section id="concept" className={styles.section}>
      <div className={AppTheme.spacing.containerMax}>
        {/* セクションヘッダー */}
        <div className={headerClass.wrapper}>
          <p className={headerClass.subtitle}>The Commitment of Kappo Shokudo Kaine</p>
          <h2 className={headerClass.title}>割烹食堂かいねのこだわり</h2>
          <div className={headerClass.ornament}></div>
          <p className={headerClass.lead}>
            「割烹」の熟練した技術を、日常で愛される「食堂」の温もりで。<br className="hidden sm:inline" />
            海のない郡山の地で、五感に響く海の恵みと四季の美しさをお届けする店主の料理哲学をご紹介します。
          </p>
        </div>

        {/* 公式note記事リンク 特集バナー（装飾ピル・ぼかし円を排した端正な墨色帯） */}
        <div className={styles.noteBannerWrap}>
          <div className={styles.noteBannerCard}>
            <div className={styles.noteBannerInner}>
              <div className={styles.noteBannerCopy}>
                <div className={styles.noteBannerKicker}>
                  <BookOpen size={AppTheme.icons.sm} strokeWidth={AppTheme.icons.stroke} aria-hidden="true" />
                  <span>note 公式コラム記事掲載</span>
                </div>
                <h3 className={styles.noteBannerTitle}>
                  公式note「割烹食堂かいねのこだわり」
                </h3>
                <p className={styles.noteBannerDesc}>
                  店名に込めた「海の音色」という想い、調味料まで厨房で一から手作りする姿勢、
                  毎日変わる一期一会のお品書きについて、店主が言葉を紡いだ公式記事を公開しています。
                </p>
              </div>

              <div className={styles.noteBannerCtaWrap}>
                <a
                  href={noteArticleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.noteBannerCta}
                >
                  <span>noteで記事を読む</span>
                  <ExternalLink size={AppTheme.icons.sm} strokeWidth={AppTheme.icons.stroke} className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* こだわりの5大哲学 ナビゲーションセレクター */}
        <div className={styles.pillarsWrap}>
          <div className={styles.pillarsGrid} role="tablist" aria-label="割烹食堂かいねの5つのこだわり">
            {pillars.map((pillar, idx) => {
              const isSelected = pillar.id === selectedPillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectPillar(pillar.id)}
                  className={styles.pillarTab(isSelected)}
                >
                  <div className={styles.pillarTabHeader}>
                    <span className={styles.pillarTabNumber(isSelected)}>
                      {pillar.number}.
                    </span>
                    <span className={styles.pillarTabIcon(isSelected)}>
                      {getPillarIcon(idx)}
                    </span>
                  </div>
                  <h4 className={styles.pillarTabTitle(isSelected)}>
                    {pillar.title}
                  </h4>
                </button>
              );
            })}
          </div>
        </div>

        {/* 選択中のこだわり詳細コンテンツ（左右高さを揃えた2カラム構成） */}
        <div className={styles.detailCard} role="tabpanel">
          <div className={styles.detailGrid}>
            {/* 左側：料理写真・キャプション */}
            <div className={styles.detailMediaCol}>
              <ResilientImage
                src={selectedPillar.image}
                alt={ImageAltService.buildCommitmentAlt(selectedPillar)}
                fallbackLabel={selectedPillar.title}
                className={styles.detailImage}
              />
              <div className={styles.detailImageScrim} aria-hidden="true"></div>

              <div className={styles.detailImageCaption}>
                <span className={styles.detailImageTag}>{selectedPillar.tag}</span>
                <span className={styles.detailImageCredit}>割烹食堂かいね 料理長謹製</span>
              </div>
            </div>

            {/* 右側：ストーリー解説と詳細項目 */}
            <div className={styles.detailBodyCol}>
              <div>
                <div className={styles.detailMetaRow}>
                  <span className={styles.detailMetaNumber}>第{selectedPillar.number}章</span>
                  <span className={styles.detailMetaDivider} aria-hidden="true">/</span>
                  <span className={styles.detailMetaLabel}>割烹食堂かいねのこだわり</span>
                </div>

                <h3 className={styles.detailTitle}>
                  {selectedPillar.title}
                </h3>

                <p className={styles.detailSubtitle}>
                  {selectedPillar.subtitle}
                </p>

                <p className={styles.detailSummary}>
                  {selectedPillar.summary}
                </p>

                {/* 詳細ポイント一覧 */}
                <div className={styles.detailList}>
                  {selectedPillar.details.map((detail, dIdx) => (
                    <div key={dIdx} className={styles.detailListItem}>
                      <Check size={AppTheme.icons.sm} strokeWidth={2.2} className={styles.detailCheckMark} aria-hidden="true" />
                      <p className="leading-relaxed">{detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 下部アクションエリア */}
              <div className={styles.detailFooter}>
                <a
                  href={noteArticleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.detailNoteLink}
                >
                  <BookOpen size={AppTheme.icons.sm} strokeWidth={AppTheme.icons.stroke} className="text-[#7f5f22]" aria-hidden="true" />
                  <span>note公式記事で全文を読む</span>
                  <ChevronRight size={AppTheme.icons.sm} strokeWidth={AppTheme.icons.stroke} aria-hidden="true" />
                </a>

                {onExploreGallery ? (
                  <button
                    type="button"
                    onClick={onExploreGallery}
                    className={styles.detailGalleryBtn}
                  >
                    <span>このお料理をギャラリーで見る</span>
                    <ArrowRight size={AppTheme.icons.sm} strokeWidth={AppTheme.icons.stroke} aria-hidden="true" />
                  </button>
                ) : (
                  <a
                    href="#gallery"
                    className={styles.detailGalleryBtn}
                  >
                    <span>実際のお料理写真を見る</span>
                    <ArrowRight size={AppTheme.icons.sm} strokeWidth={AppTheme.icons.stroke} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 5大柱の総括（余白と番号見出しで構成する和モダン3カラム編集帯・カード乱立を回避） */}
        <div className={styles.highlightsStrip}>
          {SUMMARY_HIGHLIGHTS.map((item) => (
            <div key={item.index} className={styles.highlightCol}>
              <p className={styles.highlightIndex}>{item.index}.</p>
              <h4 className={styles.highlightTitle}>{item.title}</h4>
              <p className={styles.highlightDesc}>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Concept;
