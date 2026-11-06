import React, { ReactNode } from "react";

interface TooltipProps {
  text: string;
  children: ReactNode;
}

export default function Tooltip({ text, children }: TooltipProps) {
  return (
    <div className="relative group inline-block">
      {children}

      <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max px-2.5 py-1.5 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 text-xs font-medium rounded opacity-0 invisible transition-all duration-300 group-hover:opacity-100 group-hover:visible [.show-mobile-tooltips_&]:opacity-100 [.show-mobile-tooltips_&]:visible z-50 pointer-events-none shadow-sm">
        {text}
        <svg
          className="absolute text-gray-900 dark:text-gray-100 h-2 w-full left-0 top-full"
          x="0px"
          y="0px"
          viewBox="0 0 255 255"
          xmlSpace="preserve"
        >
          <polygon className="fill-current" points="0,0 127.5,127.5 255,0" />
        </svg>
      </span>
    </div>
  );
}
