import React, { useState } from 'react';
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
  Alert,
  Divider,
  alpha,
  useTheme,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  FormHelperText,
} from '@mui/material';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';
import BusinessIcon from '@mui/icons-material/Business';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';
import BadgeOutlinedIcon from '@mui/icons-material/BadgeOutlined';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../api/auth.api';

const ROLES = [
  { value: 'EMPLOYEE',  label: 'Employee',   desc: 'Standard staff member' },
  { value: 'MANAGER',   label: 'Manager',    desc: 'Team / project manager' },
  { value: 'HR',        label: 'HR',         desc: 'Human resources personnel' },
  { value: 'EXECUTIVE', label: 'Executive',  desc: 'Executive / C-level' },
  { value: 'EXTERNAL',  label: 'External',   desc: 'Contractor or vendor partner' },
];

const Register: React.FC = () => {
  const theme = useTheme();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    phone: '',
    department: '',
    position: '',
    role: 'EMPLOYEE',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError(null);
  };

  const handleRoleChange = (value: string) => {
    setForm((prev) => ({ ...prev, role: value }));
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (!form.role) {
      setError('Please select a role');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const { confirmPassword, ...payload } = form;
      const res = await registerUser(payload);
      setSuccess(res.message || 'Registration successful! Awaiting admin approval.');
      setTimeout(() => navigate('/login'), 3000);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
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
      <Box
        sx={{
          position: 'absolute', top: -100, right: -100,
          width: 500, height: 500, borderRadius: '50%',
          background: alpha('#1a56db', 0.08), pointerEvents: 'none',
        }}
      />
      <Card
        sx={{
          width: '100%', maxWidth: 560,
          borderRadius: 4,
          boxShadow: '0 25px 60px rgba(0,0,0,0.4)',
        }}
      >
        <Box sx={{ height: 8, background: 'linear-gradient(90deg, #1a56db 0%, #7c3aed 50%, #059669 100%)', borderRadius: '16px 16px 0 0' }} />
        <CardContent sx={{ p: 4 }}>
          {/* Header */}
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 3 }}>
            <Box sx={{ width: 56, height: 56, borderRadius: 2, background: 'linear-gradient(135deg, #1a56db, #7c3aed)', display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 1.5 }}>
              <BusinessIcon sx={{ color: 'white', fontSize: 28 }} />
            </Box>
            <Typography variant="h5" fontWeight={700}>Create Account</Typography>
            <Typography variant="body2" color="text.secondary">
              Request access to WorkForce Portal
            </Typography>
          </Box>

          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

          <Box component="form" onSubmit={handleSubmit}>
            {/* Name row */}
            <Box sx={{ display: 'flex', gap: 2 }}>
              <TextField
                fullWidth label="First Name" name="firstName"
                value={form.firstName} onChange={handleChange}
                InputProps={{ startAdornment: <InputAdornment position="start"><PersonOutlineIcon fontSize="small" /></InputAdornment> }}
              />
              <TextField
                fullWidth label="Last Name" name="lastName"
                value={form.lastName} onChange={handleChange}
                InputProps={{ startAdornment: <InputAdornment position="start"><PersonOutlineIcon fontSize="small" /></InputAdornment> }}
              />
            </Box>
            <TextField
              fullWidth required label="Username" name="username" sx={{ mt: 2 }}
              value={form.username} onChange={handleChange}
              InputProps={{ startAdornment: <InputAdornment position="start"><PersonOutlineIcon fontSize="small" /></InputAdornment> }}
            />
            <TextField
              fullWidth required label="Email Address" name="email" type="email" sx={{ mt: 2 }}
              value={form.email} onChange={handleChange}
              InputProps={{ startAdornment: <InputAdornment position="start"><EmailOutlinedIcon fontSize="small" /></InputAdornment> }}
            />
            {/* Phone / Dept row */}
            <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
              <TextField
                fullWidth label="Phone" name="phone"
                value={form.phone} onChange={handleChange}
                InputProps={{ startAdornment: <InputAdornment position="start"><PhoneOutlinedIcon fontSize="small" /></InputAdornment> }}
              />
              <TextField
                fullWidth label="Department" name="department"
                value={form.department} onChange={handleChange}
                InputProps={{ startAdornment: <InputAdornment position="start"><WorkOutlineIcon fontSize="small" /></InputAdornment> }}
              />
            </Box>
            <TextField
              fullWidth label="Position / Job Title" name="position" sx={{ mt: 2 }}
              value={form.position} onChange={handleChange}
              InputProps={{ startAdornment: <InputAdornment position="start"><WorkOutlineIcon fontSize="small" /></InputAdornment> }}
            />

            {/* Role selection */}
            <FormControl fullWidth required sx={{ mt: 2 }}>
              <InputLabel id="role-label">Requested Role</InputLabel>
              <Select
                labelId="role-label"
                label="Requested Role"
                value={form.role}
                onChange={(e) => handleRoleChange(e.target.value)}
                startAdornment={<InputAdornment position="start"><BadgeOutlinedIcon fontSize="small" /></InputAdornment>}
              >
                {ROLES.map(({ value, label, desc }) => (
                  <MenuItem key={value} value={value}>
                    <Box>
                      <Typography variant="body2" fontWeight={600}>{label}</Typography>
                      <Typography variant="caption" color="text.secondary">{desc}</Typography>
                    </Box>
                  </MenuItem>
                ))}
              </Select>
              <FormHelperText>Your role request is subject to admin approval</FormHelperText>
            </FormControl>

            {/* Password row */}
            <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
              <TextField
                fullWidth required label="Password" name="password"
                type={showPassword ? 'text' : 'password'}
                value={form.password} onChange={handleChange}
                InputProps={{
                  startAdornment: <InputAdornment position="start"><LockOutlinedIcon fontSize="small" /></InputAdornment>,
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowPassword((p) => !p)} edge="end" size="small">
                        {showPassword ? <VisibilityOffOutlinedIcon fontSize="small" /> : <VisibilityOutlinedIcon fontSize="small" />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
              <TextField
                fullWidth required label="Confirm Password" name="confirmPassword"
                type={showPassword ? 'text' : 'password'}
                value={form.confirmPassword} onChange={handleChange}
                InputProps={{ startAdornment: <InputAdornment position="start"><LockOutlinedIcon fontSize="small" /></InputAdornment> }}
              />
            </Box>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={loading}
              sx={{
                mt: 3, py: 1.5,
                background: 'linear-gradient(90deg, #1a56db, #7c3aed)',
                fontWeight: 700, fontSize: '1rem',
                '&:hover': { background: 'linear-gradient(90deg, #1648c0, #6d31d4)' },
              }}
            >
              {loading ? <CircularProgress size={24} color="inherit" /> : 'Request Access'}
            </Button>

            <Divider sx={{ my: 2 }} />
            <Typography variant="body2" align="center" color="text.secondary">
              Already have an account?{' '}
              <Typography component={Link} to="/login" variant="body2" color="primary" sx={{ fontWeight: 600, textDecoration: 'none' }}>
                Sign In
              </Typography>
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Register;
