import type { SVGProps } from "react";

export function Settings(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" width={24} height={24} {...props}>
      <polygon points="12.0,2.7 14.8,5.2 18.6,5.4 18.8,9.2 21.3,12.0 18.8,14.8 18.6,18.6 14.8,18.8 12.0,21.3 9.2,18.8 5.4,18.6 5.2,14.8 2.7,12.0 5.2,9.2 5.4,5.4 9.2,5.2"/><circle cx="12" cy="12" r="3.2"/>
    </svg>
  );
}
