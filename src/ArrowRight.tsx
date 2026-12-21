import type { SVGProps } from "react";

export function ArrowRight(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" width={24} height={24} {...props}>
      <path d="M4 12 L19 12"/><polyline points="13,5.5 19.5,12 13,18.5"/>
    </svg>
  );
}
