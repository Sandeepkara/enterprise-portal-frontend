import React, { useEffect } from 'react';
import {
  Box, Card, CardContent, Typography, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Chip, Avatar, Grid, LinearProgress,
  Divider, useTheme, alpha,
} from '@mui/material';
import { setPageTitle } from '../../store/slices/uiSlice';
import { useAppDispatch } from '../../store/hooks';

const TICKETS = [
  { id: 'TKT-1042', employee: 'Alice Johnson', dept: 'Engineering', issue: 'VPN Access Request', priority: 'HIGH', status: 'OPEN', created: '2026-02-20' },
  { id: 'TKT-1041', employee: 'Bob Williams', dept: 'Design', issue: 'Software License Renewal', priority: 'MEDIUM', status: 'IN_PROGRESS', created: '2026-02-19' },
  { id: 'TKT-1040', employee: 'Carol Martinez', dept: 'HR', issue: 'Payroll Discrepancy', priority: 'HIGH', status: 'RESOLVED', created: '2026-02-18' },
  { id: 'TKT-1039', employee: 'David Lee', dept: 'Finance', issue: 'Expense Report Approval', priority: 'LOW', status: 'RESOLVED', created: '2026-02-17' },
  { id: 'TKT-1038', employee: 'Emma Wilson', dept: 'Marketing', issue: 'New Laptop Request', priority: 'MEDIUM', status: 'OPEN', created: '2026-02-16' },
  { id: 'TKT-1037', employee: 'Frank Brown', dept: 'Operations', issue: 'Office Space Allocation', priority: 'LOW', status: 'IN_PROGRESS', created: '2026-02-15' },
];

const PRIORITY_COLORS: Record<string, string> = { HIGH: '#dc2626', MEDIUM: '#d97706', LOW: '#059669' };
const STATUS_COLORS: Record<string, 'error' | 'warning' | 'success' | 'info'> = {
  OPEN: 'error', IN_PROGRESS: 'warning', RESOLVED: 'success',
};

const EmployeeReports: React.FC = () => {
  const theme = useTheme();
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(setPageTitle('Employee Reports'));
  }, [dispatch]);

  const stats = [
    { label: 'Open Tickets', value: TICKETS.filter((t) => t.status === 'OPEN').length, color: '#dc2626' },
    { label: 'In Progress', value: TICKETS.filter((t) => t.status === 'IN_PROGRESS').length, color: '#d97706' },
    { label: 'Resolved', value: TICKETS.filter((t) => t.status === 'RESOLVED').length, color: '#059669' },
    { label: 'Resolution Rate', value: `${Math.round((TICKETS.filter((t) => t.status === 'RESOLVED').length / TICKETS.length) * 100)}%`, color: '#1a56db' },
  ];

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" fontWeight={800}>Employee Reports</Typography>
        <Typography variant="body2" color="text.secondary">Track and manage employee issue tickets</Typography>
      </Box>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        {stats.map((s) => (
          <Grid size={{ xs: 6, sm: 3 }} key={s.label}>
            <Card>
              <CardContent sx={{ textAlign: 'center', py: 2.5 }}>
                <Typography variant="h4" fontWeight={800} sx={{ color: s.color }}>{s.value}</Typography>
                <Typography variant="caption" color="text.secondary">{s.label}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Card>
        <CardContent sx={{ p: 0 }}>
          <Box sx={{ px: 3, py: 2.5 }}>
            <Typography variant="h6" fontWeight={700}>Ticket Resolution Board</Typography>
          </Box>
          <Divider />
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Ticket ID</TableCell>
                  <TableCell>Employee</TableCell>
                  <TableCell>Issue</TableCell>
                  <TableCell>Priority</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Created</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {TICKETS.map((t) => (
                  <TableRow key={t.id} hover sx={{ '&:last-child td': { border: 0 } }}>
                    <TableCell>
                      <Typography variant="body2" fontWeight={700} color="primary.main">{t.id}</Typography>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Avatar sx={{ width: 30, height: 30, bgcolor: alpha('#1a56db', 0.1), color: '#1a56db', fontSize: '0.7rem', fontWeight: 700 }}>
                          {t.employee.split(' ').map((n) => n[0]).join('')}
                        </Avatar>
                        <Box>
                          <Typography variant="body2" fontWeight={600}>{t.employee}</Typography>
                          <Typography variant="caption" color="text.secondary">{t.dept}</Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">{t.issue}</Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={t.priority}
                        size="small"
                        sx={{ bgcolor: alpha(PRIORITY_COLORS[t.priority], 0.1), color: PRIORITY_COLORS[t.priority], fontWeight: 700, fontSize: '0.7rem' }}
                      />
                    </TableCell>
                    <TableCell>
                      <Chip label={t.status.replace('_', ' ')} size="small" color={STATUS_COLORS[t.status]} sx={{ fontWeight: 700, fontSize: '0.7rem' }} />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.secondary">{new Date(t.created).toLocaleDateString()}</Typography>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </Box>
  );
};

export default EmployeeReports;
