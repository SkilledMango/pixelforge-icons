import type { SVGProps } from "react";

export function ShoppingBag(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" width={24} height={24} {...props}>
      <path d="M5 8h14l-1 12.5H6Z"/><path d="M8.5 8V6.5a3.5 3.5 0 0 1 7 0V8"/>
    </svg>
  );
}
