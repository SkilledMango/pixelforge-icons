import type { SVGProps } from "react";

export function List(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" width={24} height={24} {...props}>
      <path d="M9 6 L20 6"/><path d="M9 12 L20 12"/><path d="M9 18 L20 18"/><circle cx="4.5" cy="6" r="0.6" fill="currentColor" stroke="none"/><circle cx="4.5" cy="12" r="0.6" fill="currentColor" stroke="none"/><circle cx="4.5" cy="18" r="0.6" fill="currentColor" stroke="none"/>
    </svg>
  );
}
