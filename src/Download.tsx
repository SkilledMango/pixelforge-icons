import type { SVGProps } from "react";

export function Download(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" width={24} height={24} {...props}>
      <path d="M12 3.5v11"/><polyline points="6.5,10 12,15.5 17.5,10"/><path d="M4 20.5h16"/>
    </svg>
  );
}
