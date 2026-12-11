"use client";

import { FileDown, Mail, Phone } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { heroConfig } from "@/config/hero";
import { copyToClipboard, downloadFile } from "@/lib/clipboard";
import { cn } from "@/lib/utils";

import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";
import { SPONSOR_RIM } from "./SponsorRimLink";

const ICON_BUTTON =
  "flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-neutral-500 shadow-md ring ring-neutral-300 transition hover:scale-110 hover:text-neutral-900 dark:bg-black dark:ring-neutral-700 dark:hover:text-white";

type ContactActionsProps = {
  className?: string;
};

/**
 * Resume download + copy email + copy phone.
 * Takes the place of the template's "Sponsor" button.
 */
export function ContactActions({ className }: ContactActionsProps) {
  const still = !!useReducedMotion();
  const { email, phone, resume, resumeFileName } = heroConfig;

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <motion.button
        type="button"
        whileTap={still ? undefined : { scale: 0.96 }}
        onClick={() => downloadFile(resume, resumeFileName)}
        className={cn(SPONSOR_RIM, "[--heart-colour:#f59e0b]")}
      >
        <FileDown className="text-[color:var(--heart-colour)]" />
        <span>Resume</span>
      </motion.button>

      <Tooltip>
        <TooltipTrigger
          render={
            <button
              type="button"
              aria-label="Copy email address"
              className={ICON_BUTTON}
              onClick={() => copyToClipboard(email, "Email")}
            />
          }
        >
          <Mail className="size-4" />
        </TooltipTrigger>
        <TooltipContent>Copy email</TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger
          render={
            <button
              type="button"
              aria-label="Copy phone number"
              className={ICON_BUTTON}
              onClick={() => copyToClipboard(phone, "Phone number")}
            />
          }
        >
          <Phone className="size-4" />
        </TooltipTrigger>
        <TooltipContent>Copy phone</TooltipContent>
      </Tooltip>
    </div>
  );
}
