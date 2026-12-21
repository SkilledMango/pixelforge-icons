import type { SVGProps } from "react";

export function Truck(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" width={24} height={24} {...props}>
      <path d="M2.5 6.5h11v10h-11Z"/><path d="M13.5 10h4l3.5 3.5v3h-7.5"/><circle cx="7" cy="18.5" r="1.8"/><circle cx="17.5" cy="18.5" r="1.8"/><path d="M8.8 18.5 L15.7 18.5"/>
    </svg>
  );
}
