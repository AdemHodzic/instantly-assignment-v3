"use client";

import {
  Box,
  Chip,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";
import { Email as EmailIcon, Search as SearchIcon } from "@mui/icons-material";
import EmailCard from "@/components/EmailCard";
import { Email } from "@/lib/schema";
import { useEffect, useState } from "react";
import EmailPreview from "@/components/EmailPreview";
import { useDebounce } from "use-debounce";
import { useSearchParams, useRouter } from "next/navigation";

interface ClientPageProps {
  emails: Email[];
}

function EmptyEmailPreview() {
  return (
    <Box sx={{ textAlign: "center" }}>
      <EmailIcon sx={{ fontSize: 64, color: "text.secondary", mb: 2 }} />
      <Typography variant="h6" color="text.secondary" sx={{ mb: 1 }}>
        Select an email to view
      </Typography>
      <Typography variant="body2" color="text.secondary">
        Choose an email from the list to see its content here
      </Typography>
    </Box>
  );
}

export default function ClientPage(props: ClientPageProps) {
  const { emails: emailList } = props;
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(
    searchParams.get("search") || ""
  );
  const [debouncedSearchTerm] = useDebounce(searchTerm, 1_000);

  const unreadCount = emailList.filter((email) => !email.isRead).length;
  const importantCount = emailList.filter((email) => email.isImportant).length;

  const [selectedEmail, setSelectedEmail] = useState<Email | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());

    if (debouncedSearchTerm.trim() === "") {
      params.delete("search");
    } else {
      params.set("search", debouncedSearchTerm);
    }

    router.push(`?${params.toString()}`);
  }, [debouncedSearchTerm, router, searchParams]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleEmailClick = async (email: Email) => {
    if (selectedEmail?.id === email.id) {
      setSelectedEmail(null);
    } else {
      setSelectedEmail(email);
    }

    await fetch(`/api/emails/${email.id}/read`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
    });

    router.refresh();
  };

  return (
    <Box sx={{ display: "flex", height: "100vh", overflow: "hidden" }}>
      {/* Left Panel - Email List */}
      <Box
        sx={{
          width: "400px",
          borderRight: "1px solid",
          borderRightColor: "divider",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "background.paper",
        }}
      >
        {/* Header */}
        <Box
          sx={{ p: 2, borderBottom: "1px solid", borderBottomColor: "divider" }}
        >
          <Typography
            variant="h5"
            sx={{ fontWeight: 600, mb: 2, color: "text.primary" }}
          >
            Inbox
          </Typography>

          {/* Stats */}
          <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
            <Chip
              label={`${emailList.length} Total`}
              size="small"
              color="primary"
              variant="outlined"
            />
            <Chip
              label={`${unreadCount} Unread`}
              size="small"
              color="warning"
              variant="outlined"
            />
            <Chip
              label={`${importantCount} Important`}
              size="small"
              color="secondary"
              variant="outlined"
            />
          </Box>
        </Box>

        {/* Search Bar */}
        <Box
          sx={{ p: 2, borderBottom: "1px solid", borderBottomColor: "divider" }}
        >
          <TextField
            fullWidth
            placeholder="Search emails..."
            variant="outlined"
            size="small"
            value={searchTerm}
            onChange={handleSearchChange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="action" />
                </InputAdornment>
              ),
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                backgroundColor: "background.default",
              },
            }}
          />
        </Box>

        {/* Email List - Scrollable */}
        <Box
          sx={{
            flex: 1,
            overflow: "auto",
            p: 1,
          }}
          data-testid="email-list"
        >
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
            {emailList.map((email) => (
              <EmailCard
                key={email.id}
                email={email}
                handleEmailClick={handleEmailClick}
              />
            ))}
          </Box>
        </Box>
      </Box>

      {/* Right Panel - Email Content (Placeholder) */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "background.default",
          p: 4,
        }}
        data-testid="email-content-panel"
      >
        {selectedEmail ? (
          <EmailPreview email={selectedEmail} />
        ) : (
          <EmptyEmailPreview />
        )}
      </Box>
    </Box>
  );
}
