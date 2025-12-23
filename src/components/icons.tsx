import type { SVGProps } from "react";

export function NexusLogo(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            width="1em"
            height="1em"
            {...props}
        >
            <path d="M12 2l7.07 7.07-2.83 2.83L12 7.83 7.76 12l4.24 4.24-2.83 2.83L2 12l7.07-7.07" />
            <path d="M22 12l-7.07 7.07-2.83-2.83L16.24 12l-4.24-4.24 2.83-2.83L22 12z" />
        </svg>
    );
}
