import type { SVGProps } from "react";

export function OmniAiLogo(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 256 256"
            width="1em"
            height="1em"
            {...props}
        >
            <path fill="none" d="M0 0h256v256H0z" />
            <path
                fill="currentColor"
                d="M128 24a104 104 0 1 0 104 104A104.11 104.11 0 0 0 128 24Zm0 192a88 88 0 1 1 88-88a88.1 88.1 0 0 1-88 88Z"
            />
            <path
                fill="currentColor"
                d="M168 100a40 40 0 1 1-61.54-34.22l-1.09-5.38a8 8 0 0 1 15.65 3.19l1.1 5.4a24.08 24.08 0 1 0 35.84 21.36 8 8 0 0 1 10.04-12.71A40 40 0 0 1 168 100Z"
            />
        </svg>
    );
}
