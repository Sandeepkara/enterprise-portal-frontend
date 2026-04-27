import React, { useEffect, useState } from 'react';
import {
  Box, Typography, Tabs, Tab, Table, TableHead, TableRow, TableCell,
  TableBody, TableContainer, Paper, Chip, Button, Avatar, Select,
  MenuItem, FormControl, InputLabel, Dialog, DialogTitle, DialogContent,
  DialogActions, Alert, CircularProgress, Tooltip, IconButton, TextField,
  InputAdornment,
} from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';
import SearchIcon from '@mui/icons-material/Search';
import RefreshIcon from '@mui/icons-material/Refresh';
import {
  getAllUsers,
  getPendingUsers,
  approveUser,
  rejectUser,
  assignRole,
  deleteUser,
  type AdminUser,
} from '../../api/users.api';
import { ALL_ROLES, type Role } from '../../utils/roleConfig';

const STATUS_COLORS: Record<string, 'warning' | 'success' | 'error' | 'default'> = {
  PENDING: 'warning',
  ACTIVE: 'success',
  REJECTED: 'error',
};

const UserManagement: React.FC = () => {
  const [tab, setTab] = useState(0);
  const [allUsers, setAllUsers] = useState<AdminUser[]>([]);
  const [pendingUsers, setPendingUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  // Dialog state for role assignment
  const [assignDialog, setAssignDialog] = useState<{ open: boolean; user: AdminUser | null; role: string }>({
    open: false, user: null, role: '',
  });

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [all, pending] = await Promise.all([getAllUsers(), getPendingUsers()]);
      setAllUsers(all);
      setPendingUsers(pending);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, []);

  const handleApprove = async (user: AdminUser, role: string) => {
    try {
      await approveUser(user.id, role);
      setSuccess(`${user.username} approved as ${role}`);
      loadData();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Approval failed');
    }
  };

  const handleReject = async (user: AdminUser) => {
    try {
      await rejectUser(user.id);
      setSuccess(`${user.username} rejected`);
      loadData();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Rejection failed');
    }
  };

  const handleAssignRole = async () => {
    if (!assignDialog.user || !assignDialog.role) return;
    try {
      await assignRole(assignDialog.user.id, assignDialog.role);
      setSuccess(`Role updated for ${assignDialog.user.username}`);
      setAssignDialog({ open: false, user: null, role: '' });
      loadData();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Role assignment failed');
    }
  };

  const handleDelete = async (user: AdminUser) => {
    if (!window.confirm(`Delete user "${user.username}"? This cannot be undone.`)) return;
    try {
      await deleteUser(user.id);
      setSuccess(`${user.username} deleted`);
      loadData();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Delete failed');
    }
  };

  const filtered = (tab === 0 ? pendingUsers : allUsers).filter(
    (u) =>
      u.username?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase()) ||
      u.department?.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, gap: 2 }}>
        <ManageAccountsIcon sx={{ fontSize: 32, color: 'primary.main' }} />
        <Box>
          <Typography variant="h5" fontWeight={700}>User Management</Typography>
          <Typography variant="body2" color="text.secondary">
            Approve registrations and manage user roles
          </Typography>
        </Box>
        <Box sx={{ ml: 'auto' }}>
          <Tooltip title="Refresh">
            <IconButton onClick={loadData}><RefreshIcon /></IconButton>
          </Tooltip>
        </Box>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccess(null)}>{success}</Alert>}

      <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 2 }}>
        <Tab
          label={
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              Pending Approvals
              {pendingUsers.length > 0 && (
                <Chip label={pendingUsers.length} color="warning" size="small" />
              )}
            </Box>
          }
        />
        <Tab label="All Users" />
      </Tabs>

      <TextField
        size="small"
        placeholder="Search by name, email or department…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{ mb: 2, width: 340 }}
        InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment> }}
      />

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      ) : (
        <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
          <Table>
            <TableHead>
              <TableRow sx={{ background: (t) => t.palette.action.hover }}>
                <TableCell>User</TableCell>
                <TableCell>Contact</TableCell>
                <TableCell>Department</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Role</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ py: 6, color: 'text.secondary' }}>
                    {tab === 0 ? 'No pending registrations' : 'No users found'}
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((user) => (
                  <PendingRow
                    key={user.id}
                    user={user}
                    showApprove={tab === 0}
                    onApprove={handleApprove}
                    onReject={handleReject}
                    onAssignRole={(u) => setAssignDialog({ open: true, user: u, role: u.role || '' })}
                    onDelete={handleDelete}
                  />
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {/* Role assignment dialog */}
      <Dialog open={assignDialog.open} onClose={() => setAssignDialog({ open: false, user: null, role: '' })} maxWidth="xs" fullWidth>
        <DialogTitle>Assign Role — {assignDialog.user?.username}</DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <FormControl fullWidth>
            <InputLabel>Role</InputLabel>
            <Select
              value={assignDialog.role}
              label="Role"
              onChange={(e) => setAssignDialog((prev) => ({ ...prev, role: e.target.value }))}
            >
              {ALL_ROLES.map((r) => (
                <MenuItem key={r} value={r}>{r}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAssignDialog({ open: false, user: null, role: '' })}>Cancel</Button>
          <Button variant="contained" onClick={handleAssignRole} disabled={!assignDialog.role}>
            Assign Role
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

// ─── Row component ─────────────────────────────────────────────────────────────
interface RowProps {
  user: AdminUser;
  showApprove: boolean;
  onApprove: (user: AdminUser, role: string) => void;
  onReject: (user: AdminUser) => void;
  onAssignRole: (user: AdminUser) => void;
  onDelete: (user: AdminUser) => void;
}

const PendingRow: React.FC<RowProps> = ({ user, showApprove, onApprove, onReject, onAssignRole, onDelete }) => {
  const [selectedRole, setSelectedRole] = useState<string>(user.role || 'EMPLOYEE');
  const initials = `${user.firstName?.[0] ?? ''}${user.lastName?.[0] ?? ''}`.toUpperCase() || user.username[0].toUpperCase();

  return (
    <TableRow hover>
      <TableCell>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Avatar sx={{ width: 36, height: 36, bgcolor: 'primary.main', fontSize: 14 }}>{initials}</Avatar>
          <Box>
            <Typography variant="body2" fontWeight={600}>{user.firstName} {user.lastName}</Typography>
            <Typography variant="caption" color="text.secondary">@{user.username}</Typography>
          </Box>
        </Box>
      </TableCell>
      <TableCell>
        <Typography variant="body2">{user.email}</Typography>
        {user.phone && <Typography variant="caption" color="text.secondary">{user.phone}</Typography>}
      </TableCell>
      <TableCell>
        <Typography variant="body2">{user.department || '—'}</Typography>
        {user.position && <Typography variant="caption" color="text.secondary">{user.position}</Typography>}
      </TableCell>
      <TableCell>
        <Chip
          label={(user as any).status || 'ACTIVE'}
          color={STATUS_COLORS[(user as any).status] ?? 'default'}
          size="small"
        />
      </TableCell>
      <TableCell>
        {showApprove ? (
          <FormControl size="small" sx={{ minWidth: 140 }}>
            <Select value={selectedRole} onChange={(e) => setSelectedRole(e.target.value)}>
              {ALL_ROLES.map((r) => <MenuItem key={r} value={r}>{r}</MenuItem>)}
            </Select>
          </FormControl>
        ) : (
          <Chip label={user.role || '—'} variant="outlined" size="small" />
        )}
      </TableCell>
      <TableCell align="right">
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
          {showApprove ? (
            <>
              <Tooltip title="Approve">
                <IconButton color="success" size="small" onClick={() => onApprove(user, selectedRole)}>
                  <CheckCircleOutlineIcon />
                </IconButton>
              </Tooltip>
              <Tooltip title="Reject">
                <IconButton color="error" size="small" onClick={() => onReject(user)}>
                  <CancelOutlinedIcon />
                </IconButton>
              </Tooltip>
            </>
          ) : (
            <>
              <Tooltip title="Change Role">
                <IconButton color="primary" size="small" onClick={() => onAssignRole(user)}>
                  <ManageAccountsIcon />
                </IconButton>
              </Tooltip>
              <Tooltip title="Delete User">
                <IconButton color="error" size="small" onClick={() => onDelete(user)}>
                  <CancelOutlinedIcon />
                </IconButton>
              </Tooltip>
            </>
          )}
        </Box>
      </TableCell>
    </TableRow>
  );
};

export default UserManagement;
