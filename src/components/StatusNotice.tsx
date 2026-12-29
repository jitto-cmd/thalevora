import type { ContentStatus } from "@/lib/types";

interface StatusNoticeProps {
  status: ContentStatus;
}

/**
 * Development safeguard: any record that has not been signed off by the founder
 * is labelled on the page itself, so placeholder copy can never be mistaken for
 * published content (Master Plan §17). `npm run audit:content:strict` blocks
 * deployment while any record is below "approved".
 */
export function StatusNotice({ status }: StatusNoticeProps) {
  if (status === "approved") return null;

  return (
    <p className="status-notice" role="note">
      {status === "placeholder"
        ? "Placeholder content — not approved for publication"
        : "Draft content — awaiting founder approval"}
    </p>
  );
}
