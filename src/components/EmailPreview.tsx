import { Email } from '@/lib/schema';
import { Typography, Box, Divider } from '@mui/material';
import React from 'react';

interface EmailPreviewProps {
  email: Email;
}

export default function EmailPreview (props: EmailPreviewProps) {
  const { email } = props;

  return (
    <Box sx={{ textAlign: 'center', flex: 1, alignSelf: 'self-start' }}>
      <Typography variant="h6" color="text.primary" sx={{ mb: 1, textAlign: 'left' }}>
        {email.subject}
      </Typography>
      <Divider sx={{ my: 2 }} />

      <Typography variant="body2" color="text.primary" sx={{ textAlign: 'left' }}>
        {email.content}
      </Typography>
    </Box>
  );
}
