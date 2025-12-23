import type { SVGProps } from "react";

export function NexusLogo(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            width="1em"
            height="1em"
            {...props}
        >
            <path d="M12 2a10 10 0 1 0 10 10" />
            <path d="M12 2a10 10 0 1 0-7.53 16.66" />
            <path d="M12 2a10 10 0 1 0 3.73 19.3" />
            <path d="M2 12a10 10 0 1 0 20 0" />
        </svg>
    );
}
