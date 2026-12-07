import Link from "next/link";
import { assetPath } from "@/lib/site";

export default function Logo({ size = 40 }: { size?: number }) {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="Bhai.AI home">
      <img
        src={assetPath("/logo.svg")}
        alt=""
        width={size}
        height={size}
        className="rounded-full object-cover"
        style={{ width: size, height: size }}
      />
      <span className="text-lg font-semibold tracking-tight text-brand-ink">
        Bhai<span className="text-brand-purple">.AI</span>
      </span>
    </Link>
  );
}
