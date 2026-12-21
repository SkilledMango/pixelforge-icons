import type { SVGProps } from "react";

export function Users(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" width={24} height={24} {...props}>
      <circle cx="9" cy="8.5" r="3.5"/><path d="M2.8 20c.9-3.2 3.2-4.8 6.2-4.8s5.3 1.6 6.2 4.8"/><path d="M16 5.4a3.5 3.5 0 0 1 0 6.2"/><path d="M17.8 15.4c1.9.6 3 2 3.6 4.6"/>
    </svg>
  );
}
