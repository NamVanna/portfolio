import { Download, FileText } from "lucide-react";
import { Button } from "./Button";

export interface CvInfo {
  href: string;
  available: boolean;
}

interface CvButtonProps {
  cv: CvInfo;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md";
  className?: string;
  onClick?: () => void;
}

/**
 * Downloads the CV when the PDF exists in /public. Until then it becomes a
 * "Request CV" link to the contact section, so the button is never a dead end.
 */
export function CvButton({ cv, variant = "secondary", size = "md", className, onClick }: CvButtonProps) {
  if (cv.available) {
    return (
      <Button href={cv.href} download variant={variant} size={size} className={className} onClick={onClick}>
        <Download aria-hidden />
        Download CV
      </Button>
    );
  }
  return (
    <Button href="/#contact" variant={variant} size={size} className={className} onClick={onClick}>
      <FileText aria-hidden />
      Request CV
    </Button>
  );
}
