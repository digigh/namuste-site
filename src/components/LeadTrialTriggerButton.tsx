"use client";

import React from "react";
import { openLeadModal } from "@/lib/openLeadModal";

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  /** Pre-selects this industry in the lead modal (must match a LeadTrialModal INDUSTRIES entry). */
  industry?: string;
}

export default function LeadTrialTriggerButton({ children, onClick, industry, ...props }: Props) {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    openLeadModal(e, industry);
    if (onClick) onClick(e);
  };

  return (
    <button type="button" onClick={handleClick} {...props}>
      {children}
    </button>
  );
}
