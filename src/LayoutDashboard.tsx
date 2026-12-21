import type { SVGProps } from "react";

export function LayoutDashboard(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" width={24} height={24} {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="2"/><path d="M3.5 9.5 L20.5 9.5"/><path d="M9.5 9.5 L9.5 20.5"/>
    </svg>
  );
}
