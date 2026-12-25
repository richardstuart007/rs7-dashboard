//==============================================================================================
//  1) DESCRIPTION
//    BrandName — a branded name on one line: BRAND_PREFIX ("RS7") in bold italic red,
//    then the name in black (white on dark backgrounds). The single place
//    this style is set. Font size and weight of the name are inherited from the
//    surrounding element.
//
//    Parameters:
//      name — the text shown after the brand (e.g. "Chess", "Dashboard")
//      onDark — defaults to false; true for dark backgrounds (the home page tiles):
//               a lighter red brand, as red-600 is unreadable there, and a white name
//
//  3) CHANGE HISTORY
//    2026-12-26 — new component
//==============================================================================================
import { BRAND_PREFIX } from "@/lib/constants";

export default function BrandName({ name, onDark = false }: { name: string; onDark?: boolean }) {
  const brandColour = onDark ? "text-red-400" : "text-red-600";
  const nameClass = onDark ? "text-white" : "text-black";
  const brandClass = `font-bold italic ${brandColour}`;

  return (
    <span>
      <span className={brandClass}>{BRAND_PREFIX}</span>{" "}
      <span className={nameClass}>{name}</span>
    </span>
  );
}
