"use client";

import {
  Dialog,
  DialogTitle,
  DialogProps,
  DialogContent,
  Box,
  InputBase,
  Divider,
  Button,
  Avatar,
  Chip,
} from "@mui/material";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { EmailDirection } from "@/lib/schema";

interface ComposeNewEmailDialogProps extends DialogProps {
  open: boolean;
  onClose: () => void;
}

const ComposeNewEmailDialog: React.FC<ComposeNewEmailDialogProps> = (props) => {
  const { open, onClose, ...other } = props;
  const router = useRouter();

  const [newEmail, setNewEmail] = useState({
    to: "",
    cc: [] as string[],
    bcc: [] as string[],
    subject: "",
    content: "",
  });

  const [showCc, setShowCc] = useState(false);
  const [showBcc, setShowBcc] = useState(false);

  const wrappedClose = () => {
    setShowCc(false);
    setShowBcc(false);
    setNewEmail({
      to: "",
      cc: [] as string[],
      bcc: [] as string[],
      subject: "",
      content: "",
    });

    onClose();
  };

  const onSendEmail = async () => {
    const response = await fetch("/api/emails", {
      method: "POST",
      body: JSON.stringify({
        ...newEmail,
        from: "test@test.com", // TODO: Get this from logged in user in the future
        direction: EmailDirection.OUTGOING,
        isRead: true,
        isImportant: false,
      }),
    });

    if (response.ok) {
      wrappedClose();
      router.refresh();
    }
  };

  const onKeyDownForBccInput = (
    event: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (event.key === "Enter") {
      setNewEmail({
        ...newEmail,
        bcc: [...newEmail.bcc, event.currentTarget.value],
      });
      event.currentTarget.value = "";
    }
  };

  const onKeyDownForCcInput = (
    event: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (event.key === "Enter") {
      setNewEmail({
        ...newEmail,
        cc: [...newEmail.cc, event.currentTarget.value],
      });
      event.currentTarget.value = "";
    }
  };

  return (
    <Dialog
      open={open}
      onClose={wrappedClose}
      {...other}
      data-testid="compose-new-email-dialog"
    >
      <DialogTitle>Compose New Email</DialogTitle>
      <DialogContent>
        <Box
          sx={{ display: "flex", flexDirection: "column", gap: 1, width: 400 }}
        >
          <Box
            sx={{
              p: "2px 4px",
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
            }}
          >
            <InputBase
              sx={{ ml: 1, flex: 1, minWidth: 150 }}
              placeholder="To"
              inputProps={{ "aria-label": "to" }}
              value={newEmail.to}
              onChange={(event) =>
                setNewEmail({ ...newEmail, to: event.target.value })
              }
            />

            {!showCc && (
              <Button
                data-testid="cc-button"
                variant="text"
                onClick={() => setShowCc(true)}
              >
                Cc
              </Button>
            )}
            {!showCc && !showBcc && <Divider orientation="vertical" flexItem />}
            {!showBcc && (
              <Button
                data-testid="bcc-button"
                variant="text"
                onClick={() => setShowBcc(true)}
              >
                Bcc
              </Button>
            )}
          </Box>

          {showCc && (
            <Box
              sx={{
                p: "2px 4px",
                display: "flex",
                alignItems: "center",
                flexWrap: "wrap",
              }}
              data-testid="cc-box"
            >
              {newEmail.cc.map((cc) => (
                <Chip
                  className="cc-chip"
                  sx={{ mr: 0.5, mb: 0.5 }}
                  avatar={<Avatar>{cc[0].toUpperCase()}</Avatar>}
                  label={cc}
                  key={cc}
                />
              ))}
              <InputBase
                data-testid="cc-input"
                sx={{ ml: 1, flex: 1, minWidth: 150 }}
                placeholder="Cc"
                inputProps={{ "aria-label": "cc" }}
                onKeyDown={onKeyDownForCcInput}
              />
            </Box>
          )}

          {showBcc && (
            <Box
              sx={{
                p: "2px 4px",
                display: "flex",
                alignItems: "center",
                flexWrap: "wrap",
              }}
              data-testid="bcc-box"
            >
              {newEmail.bcc.map((bcc) => (
                <Chip
                  className="bcc-chip"
                  sx={{ mr: 0.5, mb: 0.5 }}
                  avatar={<Avatar>{bcc[0].toUpperCase()}</Avatar>}
                  label={bcc}
                  key={bcc}
                />
              ))}
              <InputBase
                data-testid="bcc-input"
                sx={{ ml: 1, flex: 1, minWidth: 150 }}
                placeholder="Bcc"
                inputProps={{ "aria-label": "bcc" }}
                onKeyDown={onKeyDownForBccInput}
              />
            </Box>
          )}

          <Divider />

          <InputBase
            sx={{ ml: 1, flex: 1 }}
            placeholder="Subject"
            inputProps={{ "aria-label": "subject" }}
            value={newEmail.subject}
            onChange={(event) =>
              setNewEmail({ ...newEmail, subject: event.target.value })
            }
          />

          <Divider />

          <InputBase
            sx={{ ml: 1, flex: 1 }}
            placeholder="Content"
            inputProps={{ "aria-label": "to" }}
            value={newEmail.content}
            onChange={(event) =>
              setNewEmail({ ...newEmail, content: event.target.value })
            }
            multiline
            rows={10}
          />

          <Button variant="contained" color="primary" onClick={onSendEmail}>
            Send Email
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default ComposeNewEmailDialog;
