"use client";

import type { ReactNode } from "react";

type ImageSlideProps = {
  src: string;
  /** true → full-bleed object-cover dalam section setinggi layar */
  fill?: boolean;
  className?: string;
  children?: ReactNode;
  alt?: string;
};

/**
 * Section berisi gambar statis — versi gambar dari VideoSlide.
 * Mode natural (fill=false): gambar tampil penuh lebar kolom,
 * tinggi mengikuti rasio asli, di-scroll natural.
 */
export default function ImageSlide({
  src,
  fill = true,
  className = "",
  children,
  alt = "",
}: ImageSlideProps) {
  if (fill) {
    return (
      <section
        className={`relative h-svh w-full overflow-hidden bg-[#e9ecdd] ${className}`}
        aria-label="Bagian gambar undangan"
      >
        <img
          src={src}
          alt={alt}
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
        />
        {children}
      </section>
    );
  }

  // Mode natural: gambar tampil penuh lebar kolom, tinggi mengikuti rasio asli
  return (
    <section
      className={`relative w-full overflow-hidden bg-[#e9ecdd] ${className}`}
      aria-label="Bagian gambar undangan"
    >
      <img src={src} alt={alt} loading="lazy" className="block h-auto w-full" />
      {children}
    </section>
  );
}