import { useState } from "react";

import { ConfirmSolvedDialog } from "@/components/complaint/ConfirmSolvedDialog";
import { ReopenSheet } from "@/components/complaint/ReopenSheet";
import { ActionBar } from "@/components/ui/ActionBar";
import { Button } from "@/components/ui/Button";
import type { Complaint } from "@/domain/complaint";
import type { useConfirmSolved, useReopen } from "@/hooks/complaints";
import { getResidentAction } from "@/utils/residentAction";

type ResolvedActionsProps = {
  complaint: Complaint;
  // Owned by the screen, which shows the success messages.
  confirmSolved: ReturnType<typeof useConfirmSolved>;
  reopen: ReturnType<typeof useReopen>;
};

type OpenPanel = "confirm" | "reopen" | null;

// Renders for every status, so that an open dialog or sheet closes
// normally when the status changes instead of being removed.
export function ResolvedActions({
  complaint,
  confirmSolved,
  reopen,
}: ResolvedActionsProps) {
  const [panel, setPanel] = useState<OpenPanel>(null);

  const isAvailable =
    getResidentAction(complaint.status) === "confirm_or_reopen";

  return (
    <>
      {isAvailable ? (
        <ActionBar>
          <Button
            label="Confirm solved"
            icon="checkCircle"
            onPress={() => setPanel("confirm")}
          />
          <Button
            label="Reopen"
            icon="reopen"
            variant="secondary"
            onPress={() => setPanel("reopen")}
          />
        </ActionBar>
      ) : null}

      <ConfirmSolvedDialog
        visible={isAvailable && panel === "confirm"}
        sending={confirmSolved.isPending}
        failed={confirmSolved.isError}
        onConfirm={() => confirmSolved.mutate(complaint.id)}
        onCancel={() => {
          confirmSolved.reset();
          setPanel(null);
        }}
      />

      <ReopenSheet
        visible={isAvailable && panel === "reopen"}
        sending={reopen.isPending}
        error={reopen.error}
        onSend={(reason) => reopen.mutate({ id: complaint.id, reason })}
        onClose={() => {
          reopen.reset();
          setPanel(null);
        }}
      />
    </>
  );
}
