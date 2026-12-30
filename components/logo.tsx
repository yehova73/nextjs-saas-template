import clsx from "clsx";
import Link from "next/link";
import { appName, appTagline } from "@/lib/site-config";

interface LogoProps {
  size?: "sm" | "md";
  variant?: "default" | "white";
  iconOnly?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  size = "md",
  variant = "default",
  iconOnly = false,
}) => {
  const isSm = size === "sm";

  return (
    <div className="flex items-center">
      <Link href="/" passHref className="cursor-pointer z-20">
        <div className={clsx("flex text-center  items-center h-[31px] ")}>
          <span
            className={clsx(
              "flex items-center justify-center rounded-[10px]",
              isSm ? "h-8" : "h-12 ",
            )}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="300 80 200 340"
              width="100%"
              height="100%"
              style={{
                fontFamily: "'Fraunces', Georgia, serif",
                background: "transparent",
              }}
            >
              <g transform="translate(180, 60)">
                <ellipse
                  cx="220"
                  cy="335"
                  rx="36"
                  ry="12"
                  fill="none"
                  stroke="#D96B43"
                  stroke-width="2"
                  stroke-dasharray="4 4"
                  opacity="0.6"
                />
                <ellipse
                  cx="220"
                  cy="335"
                  rx="12"
                  ry="4"
                  fill="#D96B43"
                  opacity="0.2"
                />
                <path
                  d="M 220,325 
             C 195,275 120,245 120,160 
             A 100,100 0 0,1 320,160 
             C 320,245 245,275 220,325 Z"
                  fill="#D96B43"
                  filter="url(#soft-shadow)"
                />

                <g fill="#FBF9F1">
                  <circle cx="175" cy="160" r="9" />
                  <rect x="212" y="138" width="16" height="44" rx="8" />
                  <circle cx="265" cy="160" r="9" />
                </g>
                <path
                  d="M 145,115 A 75,75 0 0,1 220,85"
                  fill="none"
                  stroke="#FBF9F1"
                  stroke-width="4"
                  stroke-linecap="round"
                  opacity="0.4"
                />
              </g>
            </svg>
          </span>
          {!iconOnly && (
            <div className="ml-1">
              <div
                className={clsx(
                  "font-bold tracking-tight flex items-center",
                  variant === "default" ? "text-ink" : "text-cream",
                  isSm ? "text-sm" : "text-2xl",
                )}
                style={{
                  fontFamily: "'Fraunces', Georgia, serif",
                }}
              >
                {appName}
              </div>
              <div
                className={clsx(
                  "text-[10px] font-medium tracking-tight -mt-1",
                  variant === "default"
                    ? "text-muted-foreground"
                    : "text-cream/80",
                )}
                style={{
                  fontFamily:
                    "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                }}
              >
                {appTagline}
              </div>
            </div>
          )}
        </div>
      </Link>
    </div>
  );
};
