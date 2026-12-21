import type { SVGProps } from "react";

export function Wallet(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" width={24} height={24} {...props}>
      <path d="M3.5 6.5A1.5 1.5 0 0 1 5 5h13.5a1.5 1.5 0 0 1 1.5 1.5v11A1.5 1.5 0 0 1 18.5 19H5a1.5 1.5 0 0 1-1.5-1.5Z"/><path d="M16.5 12h4v3.5h-4a1.8 1.8 0 0 1 0-3.5Z"/><circle cx="17.2" cy="13.7" r="0.6" fill="currentColor" stroke="none"/>
    </svg>
  );
}
