import React, { useEffect, useState } from 'react';
import {
  Box, Card, CardContent, Typography, Grid, Avatar, Button, TextField,
  Divider, Chip, IconButton, Tooltip, useTheme, alpha, Paper,
} from '@mui/material';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import SaveOutlinedIcon from '@mui/icons-material/SaveOutlined';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import BusinessIcon from '@mui/icons-material/Business';
import BadgeOutlinedIcon from '@mui/icons-material/BadgeOutlined';
import CameraAltOutlinedIcon from '@mui/icons-material/CameraAltOutlined';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { setPageTitle } from '../../store/slices/uiSlice';
import { updateProfile } from '../../store/slices/authSlice';
import { ROLE_COLORS, ROLE_LABELS } from '../../utils/roleConfig';

const UserProfile: React.FC = () => {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    firstName: user?.firstName ?? '',
    lastName: user?.lastName ?? '',
    email: user?.email ?? '',
    phone: user?.phone ?? '',
    department: user?.department ?? '',
  });

  useEffect(() => {
    dispatch(setPageTitle('My Profile'));
  }, [dispatch]);

  const roleColor = user ? ROLE_COLORS[user.role] : theme.palette.primary.main;
  const initials = user ? `${user.firstName?.[0] ?? ''}${user.lastName?.[0] ?? ''}`.toUpperCase() : 'U';

  const handleSave = () => {
    dispatch(updateProfile(form));
    setEditing(false);
  };

  const handleCancel = () => {
    setForm({
      firstName: user?.firstName ?? '',
      lastName: user?.lastName ?? '',
      email: user?.email ?? '',
      phone: user?.phone ?? '',
      department: user?.department ?? '',
    });
    setEditing(false);
  };

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" fontWeight={800}>My Profile</Typography>
        <Typography variant="body2" color="text.secondary">View and manage your personal information</Typography>
      </Box>

      <Grid container spacing={3}>
        {/* Profile Card */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Card>
            <CardContent sx={{ textAlign: 'center', p: 4 }}>
              <Box sx={{ position: 'relative', display: 'inline-block', mb: 2 }}>
                <Avatar
                  src={user?.profilePicture}
                  sx={{
                    width: 100,
                    height: 100,
                    background: `linear-gradient(135deg, ${roleColor} 0%, ${alpha(roleColor, 0.7)} 100%)`,
                    fontSize: '2rem',
                    fontWeight: 800,
                    border: `4px solid ${alpha(roleColor, 0.2)}`,
                  }}
                >
                  {initials}
                </Avatar>
                <Tooltip title="Change Photo">
                  <IconButton
                    size="small"
                    sx={{
                      position: 'absolute',
                      bottom: 0,
                      right: 0,
                      bgcolor: 'background.paper',
                      border: `2px solid ${theme.palette.divider}`,
                      '&:hover': { bgcolor: 'action.hover' },
                    }}
                  >
                    <CameraAltOutlinedIcon sx={{ fontSize: 14 }} />
                  </IconButton>
                </Tooltip>
              </Box>

              <Typography variant="h6" fontWeight={800}>
                {user?.firstName} {user?.lastName}
              </Typography>
              <Typography variant="body2" color="text.secondary" mb={1.5}>
                {user?.email}
              </Typography>
              <Chip
                label={user ? ROLE_LABELS[user.role] : ''}
                sx={{ bgcolor: alpha(roleColor, 0.12), color: roleColor, fontWeight: 700, mb: 0.5 }}
              />
              {user?.subRole && (
                <Box mt={0.5}>
                  <Chip
                    label={user.subRole.replace(/_/g, ' ')}
                    size="small"
                    variant="outlined"
                    sx={{ color: roleColor, borderColor: alpha(roleColor, 0.4), fontSize: '0.7rem' }}
                  />
                </Box>
              )}

              <Divider sx={{ my: 2.5 }} />

              <Box sx={{ textAlign: 'left' }}>
                {[
                  { icon: <EmailOutlinedIcon fontSize="small" />, label: user?.email },
                  { icon: <PhoneOutlinedIcon fontSize="small" />, label: user?.phone || 'Not set' },
                  { icon: <BusinessIcon fontSize="small" />, label: user?.department || 'Not set' },
                  { icon: <BadgeOutlinedIcon fontSize="small" />, label: user?.username },
                ].map((item, idx) => (
                  <Box key={idx} sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.2, color: 'text.secondary' }}>
                    {item.icon}
                    <Typography variant="body2">{item.label}</Typography>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Edit Form */}
        <Grid size={{ xs: 12, md: 8 }}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h6" fontWeight={700}>Personal Information</Typography>
                {!editing ? (
                  <Button startIcon={<EditOutlinedIcon />} onClick={() => setEditing(true)} variant="outlined" size="small">
                    Edit Profile
                  </Button>
                ) : (
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button startIcon={<CancelOutlinedIcon />} onClick={handleCancel} size="small" color="inherit">
                      Cancel
                    </Button>
                    <Button startIcon={<SaveOutlinedIcon />} onClick={handleSave} variant="contained" size="small">
                      Save Changes
                    </Button>
                  </Box>
                )}
              </Box>

              <Grid container spacing={2.5}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    label="First Name"
                    value={form.firstName}
                    onChange={(e) => setForm((p) => ({ ...p, firstName: e.target.value }))}
                    disabled={!editing}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    label="Last Name"
                    value={form.lastName}
                    onChange={(e) => setForm((p) => ({ ...p, lastName: e.target.value }))}
                    disabled={!editing}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    label="Email Address"
                    value={form.email}
                    onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                    disabled={!editing}
                    type="email"
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    label="Phone Number"
                    value={form.phone}
                    onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                    disabled={!editing}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    label="Department"
                    value={form.department}
                    onChange={(e) => setForm((p) => ({ ...p, department: e.target.value }))}
                    disabled={!editing}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField fullWidth label="Role" value={user ? ROLE_LABELS[user.role] : ''} disabled />
                </Grid>
              </Grid>

              {/* Account Info Section */}
              <Divider sx={{ my: 3 }} />
              <Typography variant="subtitle1" fontWeight={700} gutterBottom>Account Information</Typography>
              <Grid container spacing={2.5}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Paper sx={{ p: 2, bgcolor: alpha(theme.palette.primary.main, 0.04), border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`, borderRadius: 2 }}>
                    <Typography variant="caption" color="text.secondary">Username</Typography>
                    <Typography variant="body1" fontWeight={600}>{user?.username}</Typography>
                  </Paper>
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Paper sx={{ p: 2, bgcolor: alpha(theme.palette.primary.main, 0.04), border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`, borderRadius: 2 }}>
                    <Typography variant="caption" color="text.secondary">Sub-Role</Typography>
                    <Typography variant="body1" fontWeight={600}>{user?.subRole?.replace(/_/g, ' ') ?? 'N/A'}</Typography>
                  </Paper>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default UserProfile;
