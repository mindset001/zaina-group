import Image from "next/image";
import type { Division } from "@/lib/divisions";
import { DivisionIcon } from "@/components/DivisionIcons";

type DivisionLogoProps = {
  division: Division;
  size: number;
  iconClassName?: string;
};

export default function DivisionLogo({
  division,
  size,
  iconClassName,
}: DivisionLogoProps) {
  if (!division.logo) {
    return <DivisionIcon slug={division.slug} className={iconClassName} />;
  }

  return (
    <span
      className="flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-1.5 shadow-sm"
      style={{ width: size, height: size }}
    >
      <Image
        src={division.logo}
        alt={division.name}
        width={size}
        height={size}
        className="h-full w-full object-contain"
      />
    </span>
  );
}
