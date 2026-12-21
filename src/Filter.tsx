import type { SVGProps } from "react";

export function Filter(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" width={24} height={24} {...props}>
      <path d="M4 5h16l-6.2 7.2V19l-3.6-2v-4.8Z"/>
    </svg>
  );
}
