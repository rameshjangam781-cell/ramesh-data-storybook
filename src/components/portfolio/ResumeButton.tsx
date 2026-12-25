import { Download } from "lucide-react";
import { toast } from "sonner";
import { Button, type ButtonProps } from "@/components/ui/button";
import { profile } from "@/lib/portfolio-data";

/**
 * Downloads the resume once `profile.resumeUrl` is set. Until the final PDF is
 * uploaded it tells the visitor so and offers to request it by email.
 */
export function ResumeButton(props: Omit<ButtonProps, "onClick" | "asChild">) {
  if (profile.resumeUrl) {
    return (
      <Button asChild {...props}>
        <a href={profile.resumeUrl} download="Jangam-Ramesh-Resume.pdf">
          <Download /> Download Resume
        </a>
      </Button>
    );
  }
  return (
    <Button
      {...props}
      onClick={() =>
        toast.info("Resume PDF not uploaded yet", {
          description: "The final resume is being prepared. You can request it by email for now.",
          action: {
            label: "Request by email",
            onClick: () => {
              window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Resume request")}`;
            },
          },
        })
      }
    >
      <Download /> Download Resume
    </Button>
  );
}
