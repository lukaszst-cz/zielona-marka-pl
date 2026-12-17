import type { ImgHTMLAttributes } from "react";

type StaticImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  src: string;
  width: number;
  height: number;
  alt: string;
};

/** Intrinsic dimensions for files already prepared at build time. */
export default function StaticImage({ alt, loading = "lazy", decoding = "async", ...props }: StaticImageProps) {
  // eslint-disable-next-line @next/next/no-img-element -- These assets are served without runtime image optimization.
  return <img alt={alt} loading={loading} decoding={decoding} {...props} />;
}
