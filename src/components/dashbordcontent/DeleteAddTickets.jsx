"use client";

import { authClient } from "@/lib/auth-client";
import { AlertDialog, Button } from "@heroui/react";

import { toast } from "react-toastify";

export function DeleteAddTicket({ ticket, onDeleted, user }) {
  let fraud = user?.fraute;
  let { _id, title } = ticket;

  let hendeldelete = async () => {
    const { data: token } = await authClient.token();
    const tokens = token?.token;
    try {
      let res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/delete/${_id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${tokens}`,
          },
        },
      );
      let data = await res.json();

      if (data?.deletedCount === 1) {
        toast.success(`"${title}" deleted successfully!`);
        if (onDeleted) onDeleted(_id);
        window.location.reload();
      } else {
        toast.error("Failed to delete ticket.");
      }
    } catch (err) {
      toast.error("Something went wrong.");
      console.error(err);
    }
  };

  return (
    <AlertDialog>
      <Button
        isDisabled={fraud}
        className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium bg-red-600 text-white hover:bg-red-700 active:scale-[0.98] transition"
      >
        {fraud ? "You are fraud" : "Delete Ticket"}
      </Button>
      <AlertDialog.Backdrop>
        <AlertDialog.Container>
          <AlertDialog.Dialog className="sm:max-w-[400px]">
            <AlertDialog.CloseTrigger />
            <AlertDialog.Header>
              <AlertDialog.Icon status="danger" />
              <AlertDialog.Heading>
                Delete Ticket permanently?
              </AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <p>
                This will permanently delete <strong>{title}</strong> and all of
                its data. This action cannot be undone.
              </p>
            </AlertDialog.Body>
            <AlertDialog.Footer>
              <Button slot="close" variant="tertiary">
                Cancel
              </Button>
              <Button slot="close" variant="danger" onClick={hendeldelete}>
                Delete Ticket
              </Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </AlertDialog>
  );
}
