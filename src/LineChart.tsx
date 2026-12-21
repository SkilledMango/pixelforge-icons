import type { SVGProps } from "react";

export function LineChart(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" width={24} height={24} {...props}>
      <path d="M4 4 L4 20"/><path d="M4 20 L20 20"/><polyline points="6,15 10,10.5 13.5,13 19,6.5"/>
    </svg>
  );
}
