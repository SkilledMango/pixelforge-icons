import type { SVGProps } from "react";

export function AtSign(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" width={24} height={24} {...props}>
      <circle cx="12" cy="12" r="3.8"/><path d="M15.8 12v1.8a2.7 2.7 0 0 0 5.4 0V12a9.2 9.2 0 1 0-3.6 7.2"/>
    </svg>
  );
}
