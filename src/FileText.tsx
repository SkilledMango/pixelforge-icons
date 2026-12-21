import type { SVGProps } from "react";

export function FileText(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" width={24} height={24} {...props}>
      <path d="M6 2.8h8L19 8v13.2H6Z"/><path d="M14 2.8V8h5"/><path d="M9 13 L16 13"/><path d="M9 16.5 L14 16.5"/>
    </svg>
  );
}
