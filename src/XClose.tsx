import type { SVGProps } from "react";

export function XClose(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" width={24} height={24} {...props}>
      <path d="M6 6 L18 18"/><path d="M18 6 L6 18"/>
    </svg>
  );
}
