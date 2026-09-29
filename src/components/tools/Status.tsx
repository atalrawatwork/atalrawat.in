export type StatusKind = "info" | "error" | "success";

export interface StatusState {
  kind: StatusKind;
  message: string;
}

const CLS: Record<StatusKind, string> = {
  info: "notice notice-info",
  error: "notice notice-error",
  success: "notice notice-success",
};

export default function Status({ status }: { status: StatusState }) {
  return (
    <div role="status" aria-live="polite" className={CLS[status.kind]}>
      {status.message}
    </div>
  );
}
