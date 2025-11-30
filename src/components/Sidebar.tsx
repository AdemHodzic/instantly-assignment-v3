"use client";

import {
  Box,
  Divider,
  MenuList,
  MenuItem,
  ListItemText,
  ListItemIcon,
  Typography,
  Paper,
  Button,
  Link,
} from "@mui/material";
import InboxIcon from "@mui/icons-material/Inbox";
import StarIcon from "@mui/icons-material/Star";
import SendIcon from "@mui/icons-material/Send";
import DeleteIcon from "@mui/icons-material/Delete";
import { useState } from "react";
import ComposeNewEmailDialog from "./dialogs/ComposeNewEmailDialog";

const Sidebar: React.FC = (props) => {
  const [isComposeEmailModalOpen, setIsComposeEmailModalOpen] = useState(false);

  return (
    <>
      <Paper
        elevation={1}
        sx={{
          width: 280,
          display: "flex",
          flexDirection: "column",
          borderRadius: 0,
          borderRight: "1px solid",
          borderRightColor: "divider",
        }}
      >
        {/* Header */}
        <Box
          sx={{ p: 3, borderBottom: "1px solid", borderBottomColor: "divider" }}
        >
          <Typography
            variant="h5"
            sx={{
              fontWeight: 700,
              color: "primary.main",
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            📧 Email Client
          </Typography>
        </Box>

        {/* Navigation */}
        <Box sx={{ flex: 1, p: 1 }}>
          <MenuList sx={{ p: 0 }}>
            <Link href="/">
              <MenuItem sx={{ borderRadius: 2, mb: 0.5 }}>
                <ListItemIcon sx={{ minWidth: 40 }}>
                  <InboxIcon fontSize="small" />
                </ListItemIcon>
                <ListItemText
                  primary="Inbox"
                  primaryTypographyProps={{ fontWeight: 500 }}
                />
              </MenuItem>
            </Link>

            <Link href="/important">
              <MenuItem sx={{ borderRadius: 2, mb: 0.5 }}>
                <ListItemIcon sx={{ minWidth: 40 }}>
                  <StarIcon fontSize="small" />
                </ListItemIcon>
                <ListItemText
                  primary="Important"
                  primaryTypographyProps={{ fontWeight: 500 }}
                />
              </MenuItem>
            </Link>

            <Link href="/sent">
              <MenuItem sx={{ borderRadius: 2, mb: 0.5 }}>
                <ListItemIcon sx={{ minWidth: 40 }}>
                  <SendIcon fontSize="small" />
                </ListItemIcon>
                <ListItemText
                  primary="Sent"
                  primaryTypographyProps={{ fontWeight: 500 }}
                />
              </MenuItem>
            </Link>

            <Divider sx={{ my: 2 }} />

            <MenuItem sx={{ borderRadius: 2, mb: 0.5 }}>
              <ListItemIcon sx={{ minWidth: 40 }}>
                <DeleteIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText
                primary="Trash"
                primaryTypographyProps={{ fontWeight: 500 }}
              />
            </MenuItem>
          </MenuList>
        </Box>
        <Box sx={{ p: 2, display: "flex", justifyContent: "center" }}>
          <Button
            variant="contained"
            color="primary"
            onClick={() => setIsComposeEmailModalOpen(true)}
            data-testid="compose-new-email-button"
          >
            + Compose New Email
          </Button>
        </Box>
      </Paper>
      <ComposeNewEmailDialog
        open={isComposeEmailModalOpen}
        onClose={() => setIsComposeEmailModalOpen(false)}
      />
    </>
  );
};

export default Sidebar;
