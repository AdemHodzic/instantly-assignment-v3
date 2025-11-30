import { Email } from "@/lib/schema";
import { Typography, Box, Divider } from "@mui/material";
import React from "react";

interface EmailPreviewProps {
  email: Email;
}

export default function EmailPreview(props: EmailPreviewProps) {
  const { email } = props;

  return (
    <Box
      sx={{
        textAlign: "center",
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignSelf: "self-start",
        backgroundColor: "background.paper",
        alignItems: "flex-start",
        padding: 2,
        borderRadius: 2,
      }}
    >
      <Typography
        variant="caption"
        color="text.secondary"
        sx={{ textAlign: "left", alignSelf: "flex-start" }}
      >
        From: {email.from}
      </Typography>

      <Typography
        variant="h4"
        color="text.primary"
        sx={{ mb: 1, textAlign: "left" }}
      >
        {email.subject}
      </Typography>
      <Divider sx={{ mb: 1, width: "100%" }} />

      <Typography
        variant="body2"
        color="text.primary"
        sx={{ textAlign: "left" }}
      >
        {email.content}
      </Typography>
    </Box>
  );
}
