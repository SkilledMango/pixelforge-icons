import type { SVGProps } from "react";

export function TrendingUp(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" width={24} height={24} {...props}>
      <polyline points="3.5,17 9,11.5 13,14.5 20.5,6.5"/><polyline points="15,6 20.5,6 20.5,11.5"/>
    </svg>
  );
}
