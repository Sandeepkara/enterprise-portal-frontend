import React, { useEffect, useState } from 'react';
import {
  Box, Card, CardContent, Typography, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Chip, Button, Dialog, DialogTitle,
  DialogContent, DialogActions, TextField, MenuItem, Select, FormControl,
  InputLabel, Grid, Alert, Divider, LinearProgress, Tooltip, IconButton,
  useTheme, alpha,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { getTimesheets, addTimesheetEntry, updateStatus } from '../../store/slices/timesheetSlice';
import { setPageTitle } from '../../store/slices/uiSlice';
import { useRole } from '../../hooks/useRole';

const DEMO_ENTRIES = [
  { id: 1, date: '2026-02-17', projectName: 'Portal Redesign', taskDescription: 'Frontend development - Dashboard module', hoursWorked: 8, status: 'APPROVED' as const, submittedAt: '2026-02-17T18:00:00' },
  { id: 2, date: '2026-02-18', projectName: 'API Integration', taskDescription: 'Backend JWT middleware implementation', hoursWorked: 7.5, status: 'APPROVED' as const, submittedAt: '2026-02-18T17:30:00' },
  { id: 3, date: '2026-02-19', projectName: 'Portal Redesign', taskDescription: 'UI testing and bug fixes', hoursWorked: 6, status: 'PENDING' as const, submittedAt: '2026-02-19T16:00:00' },
  { id: 4, date: '2026-02-20', projectName: 'Client Presentation', taskDescription: 'Prepared and delivered Q1 review deck', hoursWorked: 4, status: 'PENDING' as const, submittedAt: '2026-02-20T14:00:00' },
  { id: 5, date: '2026-02-21', projectName: 'Portal Redesign', taskDescription: 'Code review and team standup', hoursWorked: 8, status: 'REJECTED' as const, submittedAt: '2026-02-21T17:00:00' },
];

const Timesheet: React.FC = () => {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const { role, canAccess } = useRole();
  const timesheetState = useAppSelector((s) => s.timesheet);
  const [entries, setEntries] = useState(DEMO_ENTRIES);
  const [addOpen, setAddOpen] = useState(false);
  const [form, setForm] = useState({ date: '', projectName: '', taskDescription: '', hoursWorked: 8 });

  useEffect(() => {
    dispatch(setPageTitle('Timesheet'));
    dispatch(getTimesheets()).then((res: any) => {
      if (res.payload?.length) setEntries(res.payload);
    });
  }, [dispatch]);

  const isManager = canAccess(['MANAGER', 'ADMIN', 'HR']);

  const totalHours = entries.reduce((s, e) => s + e.hoursWorked, 0);
  const approvedHours = entries.filter((e) => e.status === 'APPROVED').reduce((s, e) => s + e.hoursWorked, 0);
  const progressPct = Math.min((approvedHours / 40) * 100, 100);

  const handleSubmit = () => {
    const newEntry = {
      ...form,
      id: Date.now(),
      status: 'PENDING' as const,
      submittedAt: new Date().toISOString(),
    };
    setEntries((prev) => [newEntry, ...prev]);
    dispatch(addTimesheetEntry(form));
    setAddOpen(false);
    setForm({ date: '', projectName: '', taskDescription: '', hoursWorked: 8 });
  };

  const handleApprove = (id: number) => {
    setEntries((prev) => prev.map((e) => e.id === id ? { ...e, status: 'APPROVED' as const } : e));
    dispatch(updateStatus({ id, status: 'APPROVED' }));
  };

  const handleReject = (id: number) => {
    setEntries((prev) => prev.map((e) => e.id === id ? { ...e, status: 'REJECTED' as const } : e));
    dispatch(updateStatus({ id, status: 'REJECTED' }));
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h5" fontWeight={800}>Timesheet Management</Typography>
          <Typography variant="body2" color="text.secondary">Log, track, and manage your working hours</Typography>
        </Box>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => setAddOpen(true)}>
          Log Time
        </Button>
      </Box>

      {/* Weekly Progress */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="subtitle1" fontWeight={700}>Weekly Progress</Typography>
            <Typography variant="subtitle2" fontWeight={700} color="primary.main">
              {approvedHours} / 40 hrs
            </Typography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={progressPct}
            sx={{ height: 10, borderRadius: 5, bgcolor: alpha('#1a56db', 0.1), '& .MuiLinearProgress-bar': { borderRadius: 5 } }}
          />
          <Grid container spacing={2} sx={{ mt: 2 }}>
            {[
              { label: 'Total Logged', value: `${totalHours}h`, color: '#1a56db' },
              { label: 'Approved', value: `${approvedHours}h`, color: '#059669' },
              { label: 'Pending', value: `${entries.filter((e) => e.status === 'PENDING').reduce((s, e) => s + e.hoursWorked, 0)}h`, color: '#d97706' },
              { label: 'Rejected', value: `${entries.filter((e) => e.status === 'REJECTED').reduce((s, e) => s + e.hoursWorked, 0)}h`, color: '#dc2626' },
            ].map((s) => (
              <Grid size={{ xs: 6, sm: 3 }} key={s.label}>
                <Box sx={{ textAlign: 'center', p: 1, borderRadius: 2, bgcolor: alpha(s.color, 0.06) }}>
                  <Typography variant="h5" fontWeight={800} sx={{ color: s.color }}>{s.value}</Typography>
                  <Typography variant="caption" color="text.secondary">{s.label}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>

      <Card>
        <CardContent sx={{ p: 0 }}>
          <Box sx={{ px: 3, py: 2.5 }}>
            <Typography variant="h6" fontWeight={700}>Time Entries</Typography>
          </Box>
          <Divider />
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Date</TableCell>
                  <TableCell>Project</TableCell>
                  <TableCell>Task Description</TableCell>
                  <TableCell align="right">Hours</TableCell>
                  <TableCell>Status</TableCell>
                  {isManager && <TableCell align="right">Actions</TableCell>}
                </TableRow>
              </TableHead>
              <TableBody>
                {entries.map((entry) => (
                  <TableRow key={entry.id} hover sx={{ '&:last-child td': { border: 0 } }}>
                    <TableCell>
                      <Typography variant="body2">{new Date(entry.date).toLocaleDateString()}</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" fontWeight={600}>{entry.projectName}</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 280, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {entry.taskDescription}
                      </Typography>
                    </TableCell>
                    <TableCell align="right">
                      <Typography variant="body2" fontWeight={700}>{entry.hoursWorked}h</Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={entry.status}
                        size="small"
                        color={entry.status === 'APPROVED' ? 'success' : entry.status === 'REJECTED' ? 'error' : 'warning'}
                        sx={{ fontWeight: 700, fontSize: '0.7rem' }}
                      />
                    </TableCell>
                    {isManager && (
                      <TableCell align="right">
                        {entry.status === 'PENDING' && (
                          <>
                            <Tooltip title="Approve">
                              <IconButton size="small" color="success" onClick={() => handleApprove(entry.id)}>
                                <CheckCircleOutlineIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Reject">
                              <IconButton size="small" color="error" onClick={() => handleReject(entry.id)}>
                                <CancelOutlinedIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                          </>
                        )}
                      </TableCell>
                    )}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Add Entry Dialog */}
      <Dialog open={addOpen} onClose={() => setAddOpen(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
        <DialogTitle fontWeight={700}>Log Time Entry</DialogTitle>
        <Divider />
        <DialogContent>
          <TextField fullWidth label="Date" type="date" value={form.date} onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))} margin="normal" InputLabelProps={{ shrink: true }} />
          <TextField fullWidth label="Project Name" value={form.projectName} onChange={(e) => setForm((p) => ({ ...p, projectName: e.target.value }))} margin="normal" />
          <TextField fullWidth label="Task Description" value={form.taskDescription} onChange={(e) => setForm((p) => ({ ...p, taskDescription: e.target.value }))} margin="normal" multiline rows={3} />
          <TextField fullWidth label="Hours Worked" type="number" value={form.hoursWorked} onChange={(e) => setForm((p) => ({ ...p, hoursWorked: parseFloat(e.target.value) || 0 }))} margin="normal" inputProps={{ min: 0.5, max: 24, step: 0.5 }} />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setAddOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSubmit} disabled={!form.date || !form.projectName}>Submit</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Timesheet;
