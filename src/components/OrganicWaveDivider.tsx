import React from "react";

interface OrganicWaveDividerProps {
  fromColor: string;
  toColor: string;
  flip?: boolean;
}

export const OrganicWaveDivider: React.FC<OrganicWaveDividerProps> = ({
  fromColor,
  toColor,
  flip = false,
}) => {
  return (
    <div
      aria-hidden="true"
      className="w-full overflow-hidden leading-none select-none"
      style={{ backgroundColor: fromColor }}
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className={`w-full h-10 sm:h-14 lg:h-[72px] block ${
          flip ? "scale-x-[-1]" : ""
        }`}
      >
        <path
          d="M0,48 C240,8 480,68 720,38 C960,8 1200,62 1440,26 L1440,72 L0,72 Z"
          fill={toColor}
        />
      </svg>
    </div>
  );
};
