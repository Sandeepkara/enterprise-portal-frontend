import React from 'react';
import { Box, Typography, Button, Paper, useTheme, alpha } from '@mui/material';
import LockPersonIcon from '@mui/icons-material/LockPerson';
import { useNavigate } from 'react-router-dom';

const NotAuthorized: React.FC = () => {
  const navigate = useNavigate();
  const theme = useTheme();

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.default',
        p: 3,
      }}
    >
      <Paper sx={{ p: 6, maxWidth: 460, textAlign: 'center', borderRadius: 4 }}>
        <Box
          sx={{
            width: 80,
            height: 80,
            borderRadius: '50%',
            bgcolor: alpha(theme.palette.error.main, 0.1),
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mx: 'auto',
            mb: 3,
          }}
        >
          <LockPersonIcon sx={{ fontSize: 40, color: 'error.main' }} />
        </Box>
        <Typography variant="h4" fontWeight={800} color="text.primary" gutterBottom>
          403 – Not Authorized
        </Typography>
        <Typography variant="body1" color="text.secondary" mb={4}>
          You don't have permission to access this page. Contact your administrator if you believe
          this is a mistake.
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
          <Button variant="contained" onClick={() => navigate('/dashboard')}>
            Go to Dashboard
          </Button>
          <Button variant="outlined" onClick={() => navigate(-1)}>
            Go Back
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default NotAuthorized;
