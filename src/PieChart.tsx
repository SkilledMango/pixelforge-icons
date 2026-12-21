import type { SVGProps } from "react";

export function PieChart(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" width={24} height={24} {...props}>
      <circle cx="12" cy="12" r="8.5"/><path d="M12 3.5V12h8.5"/>
    </svg>
  );
}
