import React from 'react';
import {
  LayoutGrid,
  UtensilsCrossed,
  Beef,
  Soup,
  Fish,
  FishSymbol,
  Flame,
  Wheat,
  Shell,
  EggFried,
  Apple,
  CookingPot,
  Clover,
  ChefHat,
  Wine,
  Home,
  Utensils,
  LucideIcon
} from 'lucide-react';
import { PlacePhotoCategory } from '../types';

/**
 * 料理カテゴリとアイコンの対応を管理するOOPレジストリクラス
 * 各カテゴリーを直感的に識別できる専用アイコンを一元管理し、
 * 未定義カテゴリ時にも安全なフォールバックアイコンを返却します。
 */
export class CategoryIconRegistry {
  private static readonly ICON_MAP: Record<PlacePhotoCategory, LucideIcon> = {
    [PlacePhotoCategory.ALL]: LayoutGrid,
    [PlacePhotoCategory.SIGNATURE]: UtensilsCrossed,
    [PlacePhotoCategory.MEAT_LOWTEMP]: Beef,
    [PlacePhotoCategory.NOODLES]: Soup,
    [PlacePhotoCategory.SEAFOOD]: Fish,
    [PlacePhotoCategory.GRILLED_FISH]: Flame,
    [PlacePhotoCategory.SIMMERED]: CookingPot,
    [PlacePhotoCategory.TEMPURA_FRY]: Wheat,
    [PlacePhotoCategory.SHIRAKO]: Shell,
    [PlacePhotoCategory.ANKOU]: FishSymbol,
    [PlacePhotoCategory.EGG]: EggFried,
    [PlacePhotoCategory.TOMATO]: Apple,
    [PlacePhotoCategory.SEASONAL]: Clover,
    [PlacePhotoCategory.ALACARTE]: ChefHat,
    [PlacePhotoCategory.SAKE]: Wine,
    [PlacePhotoCategory.INTERIOR]: Home
  };

  /**
   * 指定されたカテゴリに対応するLucideアイコンコンポーネントを取得
   */
  public static resolve(category: PlacePhotoCategory): LucideIcon {
    try {
      return this.ICON_MAP[category] || Utensils;
    } catch (err) {
      console.warn('カテゴリアイコンの解決に失敗しました:', err);
      return Utensils;
    }
  }
}

interface CategoryIconProps {
  category: PlacePhotoCategory;
  size?: number;
  className?: string;
}

/**
 * 料理カテゴリ専用アイコンコンポーネント
 * カテゴリータブ・料理カード・カルーセル・詳細モーダルで統一的に利用します。
 */
export const CategoryIcon: React.FC<CategoryIconProps> = ({
  category,
  size = 14,
  className = ''
}) => {
  const IconComponent = CategoryIconRegistry.resolve(category);
  return <IconComponent size={size} className={className} aria-hidden="true" />;
};
