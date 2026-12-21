import type { SVGProps } from "react";

export function BarChart(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" width={24} height={24} {...props}>
      <path d="M4 4 L4 20"/><path d="M4 20 L20 20"/><path d="M8.5 16.5 L8.5 11"/><path d="M13 16.5 L13 7.5"/><path d="M17.5 16.5 L17.5 13.5"/>
    </svg>
  );
}
