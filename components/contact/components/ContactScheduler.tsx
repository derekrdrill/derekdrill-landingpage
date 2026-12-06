"use client";

import { useId, useState, type ComponentProps } from "react";
import Cal from "@calcom/embed-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarDays } from "@fortawesome/free-solid-svg-icons";

import { contactCopy, schedulerConfig } from "@/lib/constants/contact";
import { useTheme } from "@/lib/hooks/useTheme";
import { contactSchedulerStyles } from "@/lib/styles/contactStyles";

type CalStyle = ComponentProps<typeof Cal>["style"];

const schedulerStyle: CalStyle = {
  width: "100%",
  height: schedulerConfig.height,
  overflow: "scroll",
};

export function ContactScheduler() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme } = useTheme();
  const embedId = useId();
  const { prompt, openLabel, closeLabel } = contactCopy.scheduler;

  return (
    <div className={contactSchedulerStyles.wrapper}>
      <div className={contactSchedulerStyles.row}>
        <p className={contactSchedulerStyles.prompt}>{prompt}</p>
        <button
          type="button"
          className={contactSchedulerStyles.toggle}
          aria-expanded={isOpen}
          aria-controls={embedId}
          onClick={() => setIsOpen((open) => !open)}
        >
          <FontAwesomeIcon icon={faCalendarDays} />
          {isOpen ? closeLabel : openLabel}
        </button>
      </div>

      <div id={embedId} hidden={!isOpen}>
        {isOpen && (
          <div className={contactSchedulerStyles.embed}>
            <Cal
              key={theme}
              calLink={schedulerConfig.calLink}
              style={schedulerStyle}
              config={{ theme }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
