import type { SVGProps } from "react";

export function Activity(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" width={24} height={24} {...props}>
      <polyline points="3,12 7,12 10,5.5 14,18.5 17,12 21,12"/>
    </svg>
  );
}
