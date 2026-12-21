import type { SVGProps } from "react";

export function CreditCard(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" width={24} height={24} {...props}>
      <rect x="2.5" y="5.5" width="19" height="13" rx="2"/><path d="M2.5 10 L21.5 10"/><path d="M6 15 L10 15"/>
    </svg>
  );
}
