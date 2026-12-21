import type { SVGProps } from "react";

export function Trash(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" width={24} height={24} {...props}>
      <path d="M4 6.5h16"/><path d="M9.5 6V4h5v2"/><path d="M6 6.5l1 14h10l1-14"/><path d="M10 10.5 L10 17"/><path d="M14 10.5 L14 17"/>
    </svg>
  );
}
