import type { SVGProps } from "react";

export function Search(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" width={24} height={24} {...props}>
      <circle cx="11" cy="11" r="7"/><path d="M16.5 16.5 L21 21"/>
    </svg>
  );
}
