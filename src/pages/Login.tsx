import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  InputAdornment,
  IconButton,
  CircularProgress,
  Divider,
  Alert,
  useTheme,
  alpha,
} from '@mui/material';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';
import BusinessIcon from '@mui/icons-material/Business';
import { useAuth } from '../hooks/useAuth';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { clearError } from '../store/slices/authSlice';
import { Link } from 'react-router-dom';

const Login: React.FC = () => {
  const theme = useTheme();
  const { login } = useAuth();
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector((s) => s.auth);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (username && password) await login(username, password);
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 40%, #1a3a6b 100%)',
        p: 2,
      }}
    >
      {/* Background Decorations */}
      <Box
        sx={{
          position: 'absolute',
          top: -100,
          right: -100,
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: alpha('#1a56db', 0.08),
          pointerEvents: 'none',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: -150,
          left: -100,
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: alpha('#7c3aed', 0.06),
          pointerEvents: 'none',
        }}
      />

      <Card
        sx={{
          width: '100%',
          maxWidth: 440,
          borderRadius: 4,
          boxShadow: '0 25px 60px rgba(0,0,0,0.4)',
          position: 'relative',
          overflow: 'visible',
        }}
      >
        {/* Top gradient banner */}
        <Box
          sx={{
            height: 8,
            background: 'linear-gradient(90deg, #1a56db 0%, #7c3aed 50%, #059669 100%)',
            borderRadius: '16px 16px 0 0',
          }}
        />
        <CardContent sx={{ p: 4 }}>
          {/* Logo */}
          <Box sx={{ textAlign: 'center', mb: 3 }}>
            <Box
              sx={{
                width: 60,
                height: 60,
                borderRadius: 3,
                background: 'linear-gradient(135deg, #1a56db 0%, #7c3aed 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mx: 'auto',
                mb: 2,
                boxShadow: '0 8px 24px rgba(26,86,219,0.35)',
              }}
            >
              <BusinessIcon sx={{ color: '#fff', fontSize: 28 }} />
            </Box>
            <Typography variant="h5" fontWeight={800} color="text.primary">
              Enterprise Portal
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              Collaboration & Workforce Management
            </Typography>
          </Box>

          <Divider sx={{ mb: 3 }} />

          {error && (
            <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
              {error}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Username or Email"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              margin="normal"
              required
              autoFocus
              autoComplete="username"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailOutlinedIcon fontSize="small" color="action" />
                  </InputAdornment>
                ),
              }}
            />
            <TextField
              fullWidth
              label="Password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              margin="normal"
              required
              autoComplete="current-password"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockOutlinedIcon fontSize="small" color="action" />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword((v) => !v)} edge="end" size="small">
                      {showPassword ? <VisibilityOffOutlinedIcon fontSize="small" /> : <VisibilityOutlinedIcon fontSize="small" />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <Box sx={{ textAlign: 'right', mt: 0.5, mb: 2 }}>
              <Typography
                variant="caption"
                color="primary"
                sx={{ cursor: 'pointer', '&:hover': { textDecoration: 'underline' } }}
              >
                Forgot password?
              </Typography>
            </Box>

            <Button
              fullWidth
              type="submit"
              variant="contained"
              size="large"
              disabled={loading || !username || !password}
              sx={{ py: 1.5, borderRadius: 2, fontSize: '1rem' }}
            >
              {loading ? <CircularProgress size={22} color="inherit" /> : 'Sign In'}
            </Button>
          </Box>

          <Box sx={{ mt: 3, p: 2, bgcolor: alpha(theme.palette.info.main, 0.06), borderRadius: 2, border: `1px solid ${alpha(theme.palette.info.main, 0.15)}` }}>
            <Typography variant="caption" color="text.secondary" display="block" textAlign="center">
              Don't have an account?{' '}
              <Typography
                component={Link}
                to="/register"
                variant="caption"
                color="primary"
                sx={{ fontWeight: 600, textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
              >
                Request Access
              </Typography>
            </Typography>
          </Box>

          <Box sx={{ mt: 2, p: 2, bgcolor: alpha(theme.palette.info.main, 0.06), borderRadius: 2, border: `1px solid ${alpha(theme.palette.info.main, 0.15)}` }}>
            <Typography variant="caption" color="text.secondary" display="block" textAlign="center">
              🔐 Secured with JWT Authentication
            </Typography>
            <Typography variant="caption" color="text.secondary" display="block" textAlign="center" mt={0.3}>
              Role-based access is enforced on every route
            </Typography>
          </Box>

          {/* ── Dev Test Credentials ── */}
          <Box sx={{ mt: 2, p: 2, bgcolor: alpha(theme.palette.warning.main, 0.07), borderRadius: 2, border: `1px dashed ${alpha(theme.palette.warning.main, 0.4)}` }}>
            <Typography variant="caption" fontWeight={700} color="warning.main" display="block" mb={0.5}>
              🧪 Test Credentials (No backend required)
            </Typography>
            {[
              { label: 'Admin',    user: 'admin',     pass: 'Admin@123' },
              { label: 'HR',       user: 'hrmanager', pass: 'Hr@12345' },
              { label: 'Employee', user: 'employee',  pass: 'Emp@12345' },
            ].map(({ label, user, pass }) => (
              <Box
                key={user}
                sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', borderRadius: 1, px: 1, py: 0.3, '&:hover': { bgcolor: alpha(theme.palette.warning.main, 0.1) } }}
                onClick={() => { setUsername(user); setPassword(pass); }}
              >
                <Typography variant="caption" color="text.secondary" fontWeight={600} sx={{ minWidth: 64 }}>{label}</Typography>
                <Typography variant="caption" color="text.secondary">{user} / {pass}</Typography>
              </Box>
            ))}
            <Typography variant="caption" color="text.disabled" display="block" textAlign="center" mt={0.5}>
              Click a row to auto-fill credentials
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Login;
