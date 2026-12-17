'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, MoreVertical, Plus, Check } from 'lucide-react';
import { MenuItem } from '../data/restaurantData';

interface FoodCardProps {
  item: MenuItem;
  index?: number;
  onCustomize: (item: MenuItem) => void;
  onQuickAdd: (item: MenuItem) => void;
}

function formatDishTitle(title: string): string {
  const trimmed = title.trim();
  if (trimmed === trimmed.toUpperCase()) {
    return trimmed
      .toLowerCase()
      .replace(/\b\w/g, (char) => char.toUpperCase());
  }
  return trimmed;
}

export default function FoodCard({ item, index = 0, onCustomize, onQuickAdd }: FoodCardProps) {
  const [isAdded, setIsAdded] = useState(false);

  const handleAddClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onQuickAdd(item);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  const displayTitle = formatDishTitle(item.title);
  const formattedPrice = item.price.toFixed(2);

  return (
    <div
      onClick={() => onCustomize(item)}
      className="group relative w-full max-w-[320px] mx-auto rounded-[36px] bg-gradient-to-b from-[#eae5df] via-[#c7beb7] to-[#dad3cc] backdrop-blur-xl border border-white/75 px-6 pt-5 pb-7 flex flex-col justify-between shadow-[0_20px_45px_rgba(17,24,39,0.13),inset_0_1px_1px_rgba(255,255,255,0.85)] hover:shadow-[0_26px_55px_rgba(17,24,39,0.20),inset_0_1px_1px_rgba(255,255,255,0.9)] transition-all duration-300 hover:-translate-y-1.5 cursor-pointer select-none"
    >
      {/* Top Action Icons (< back/details, ⋮ customize options) */}
      <div className="flex items-center justify-between text-[#141416] mb-3 px-0.5">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onCustomize(item);
          }}
          aria-label={`View details for ${displayTitle}`}
          className="p-1 -ml-1 rounded-full text-[#141416]/85 hover:text-[#050505] hover:bg-black/5 transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5 stroke-[1.8]" />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onCustomize(item);
          }}
          aria-label={`Customize ${displayTitle}`}
          className="p-1 -mr-1 rounded-full text-[#141416]/85 hover:text-[#050505] hover:bg-black/5 transition-colors cursor-pointer"
        >
          <MoreVertical className="w-5 h-5 stroke-[1.8]" />
        </button>
      </div>

      {/* Circular Rotating Overhead Dish Bowl (Matches Reference Photo Rim & Proportion) */}
      <div className="relative w-[248px] h-[248px] sm:w-[266px] sm:h-[266px] mx-auto rounded-full p-[6px] bg-gradient-to-br from-[#524c48] via-[#262321] to-[#110f0e] shadow-[0_20px_38px_rgba(0,0,0,0.38),0_4px_12px_rgba(0,0,0,0.22)] mb-6 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
        {/* Dark Inner Ceramic Lip */}
        <div className="relative w-full h-full rounded-full overflow-hidden bg-[#171412] ring-1 ring-black/60 shadow-[inset_0_4px_12px_rgba(0,0,0,0.85)]">
          {/* Continuously Rotating Food Turntable Layer */}
          <div className="w-full h-full animate-plate-rotate">
            <Image
              src={item.image}
              alt={displayTitle}
              fill
              sizes="(max-width: 640px) 248px, 266px"
              className="object-cover object-[50%_55%] scale-[1.58]"
              priority={index < 3}
            />
          </div>
          {/* Stationary Overhead Concave Bowl Depth & Specular Rim Highlight */}
          <div
            className="absolute inset-0 rounded-full pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, transparent 62%, rgba(0,0,0,0.32) 86%, rgba(12,10,9,0.72) 100%)',
            }}
          />
          <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/15 pointer-events-none" />
        </div>
      </div>

      {/* Card Typography & Pricing */}
      <div className="flex flex-col text-left w-full flex-1 justify-between">
        <div>
          <h3 className="font-manrope text-[25px] sm:text-[27px] font-extrabold text-[#0b0b0d] tracking-tight leading-[1.15] line-clamp-2">
            {displayTitle}
          </h3>

          <p className="font-manrope text-[13px] font-semibold text-[#18181b] leading-snug line-clamp-2 mt-1.5">
            {item.description}
          </p>
        </div>

        <div className="mt-5">
          {/* Price Row */}
          <div className="flex items-baseline justify-between mb-5">
            <span className="font-manrope text-[14px] font-bold text-[#111113]">
              Total price
            </span>
            <span className="font-manrope text-[17px] font-extrabold text-[#0b0b0d] tabular-nums">
              $ {formattedPrice}
            </span>
          </div>

          {/* Full-Width Black Pill CTA Button */}
          <button
            type="button"
            onClick={handleAddClick}
            aria-label={`Add ${displayTitle} to Cart`}
            className={`w-full py-3.5 px-6 rounded-full font-manrope font-semibold text-[14px] flex items-center justify-center gap-2.5 shadow-[0_10px_22px_rgba(0,0,0,0.22)] transition-all duration-300 active:scale-[0.98] cursor-pointer ${
              isAdded
                ? 'bg-emerald-700 text-white'
                : 'bg-[#050505] hover:bg-[#1f1f23] text-white'
            }`}
          >
            {isAdded ? (
              <>
                <span className="w-[18px] h-[18px] rounded-full bg-white text-emerald-700 flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3 stroke-[3]" />
                </span>
                <span>Added to Cart</span>
              </>
            ) : (
              <>
                <span className="w-[18px] h-[18px] rounded-full bg-white text-[#050505] flex items-center justify-center shrink-0">
                  <Plus className="w-3 h-3 stroke-[3]" />
                </span>
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
