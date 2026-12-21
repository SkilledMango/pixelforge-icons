import type { SVGProps } from "react";

export function Tag(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" width={24} height={24} {...props}>
      <path d="M3.5 12.5v-9h9l8 8-9 9Z"/><circle cx="7.5" cy="7.5" r="0.6" fill="currentColor" stroke="none"/>
    </svg>
  );
}
