import React, { useEffect } from 'react';
import {
  Box, Card, CardContent, Typography, Grid, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Chip, LinearProgress, Avatar,
  Divider, useTheme, alpha,
} from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn';
import PeopleIcon from '@mui/icons-material/People';
import { setPageTitle } from '../../store/slices/uiSlice';
import { useAppDispatch } from '../../store/hooks';

const PROJECTS = [
  { id: 1, name: 'Portal Redesign', client: 'Internal', lead: 'Alice Johnson', budget: 250000, spent: 185000, status: 'ACTIVE', completion: 74 },
  { id: 2, name: 'ERP Migration', client: 'Acme Corp', lead: 'Bob Williams', budget: 800000, spent: 320000, status: 'ACTIVE', completion: 40 },
  { id: 3, name: 'Mobile App v2', client: 'TechStart Ltd', lead: 'Carol Martinez', budget: 180000, spent: 180000, status: 'COMPLETED', completion: 100 },
  { id: 4, name: 'Data Analytics Platform', client: 'Global Finance', lead: 'David Lee', budget: 500000, spent: 90000, status: 'PLANNING', completion: 18 },
  { id: 5, name: 'Cloud Infrastructure', client: 'Internal', lead: 'Emma Wilson', budget: 350000, spent: 210000, status: 'ACTIVE', completion: 60 },
];

const STATUS_COLORS: Record<string, 'success' | 'warning' | 'info' | 'default'> = {
  ACTIVE: 'success', PLANNING: 'warning', COMPLETED: 'info', ON_HOLD: 'default',
};

const ExecutiveReports: React.FC = () => {
  const theme = useTheme();
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(setPageTitle('Executive Reports'));
  }, [dispatch]);

  const totalBudget = PROJECTS.reduce((s, p) => s + p.budget, 0);
  const totalSpent = PROJECTS.reduce((s, p) => s + p.spent, 0);
  const activeProjects = PROJECTS.filter((p) => p.status === 'ACTIVE').length;

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" fontWeight={800}>Executive Reports</Typography>
        <Typography variant="body2" color="text.secondary">Project assignments, billing status, and executive KPIs</Typography>
      </Box>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        {[
          { icon: <TrendingUpIcon />, label: 'Active Projects', value: activeProjects, color: '#1a56db', sub: `${PROJECTS.length} total` },
          { icon: <AttachMoneyIcon />, label: 'Total Budget', value: `$${(totalBudget / 1000000).toFixed(2)}M`, color: '#059669', sub: 'Approved FY2026' },
          { icon: <AttachMoneyIcon />, label: 'Total Spent', value: `$${(totalSpent / 1000000).toFixed(2)}M`, color: '#d97706', sub: `${Math.round((totalSpent / totalBudget) * 100)}% utilization` },
          { icon: <AssignmentTurnedInIcon />, label: 'Completed', value: PROJECTS.filter((p) => p.status === 'COMPLETED').length, color: '#7c3aed', sub: 'This quarter' },
        ].map((s) => (
          <Grid size={{ xs: 12, sm: 6, lg: 3 }} key={s.label}>
            <Card>
              <CardContent sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                <Avatar sx={{ bgcolor: alpha(s.color, 0.12), color: s.color, borderRadius: 2, width: 48, height: 48 }}>{s.icon}</Avatar>
                <Box>
                  <Typography variant="caption" color="text.secondary">{s.label}</Typography>
                  <Typography variant="h4" fontWeight={800} sx={{ color: s.color, my: 0.3 }}>{s.value}</Typography>
                  <Typography variant="caption" color="text.secondary">{s.sub}</Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Card>
        <CardContent sx={{ p: 0 }}>
          <Box sx={{ px: 3, py: 2.5 }}>
            <Typography variant="h6" fontWeight={700}>Project Billing & Assignments</Typography>
          </Box>
          <Divider />
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Project</TableCell>
                  <TableCell>Client</TableCell>
                  <TableCell>Lead</TableCell>
                  <TableCell align="right">Budget</TableCell>
                  <TableCell align="right">Spent</TableCell>
                  <TableCell sx={{ minWidth: 140 }}>Progress</TableCell>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {PROJECTS.map((p) => (
                  <TableRow key={p.id} hover sx={{ '&:last-child td': { border: 0 } }}>
                    <TableCell>
                      <Typography variant="body2" fontWeight={700}>{p.name}</Typography>
                    </TableCell>
                    <TableCell>
                      <Chip label={p.client} size="small" variant="outlined" sx={{ fontSize: '0.72rem' }} />
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Avatar sx={{ width: 26, height: 26, bgcolor: alpha('#1a56db', 0.1), color: '#1a56db', fontSize: '0.65rem', fontWeight: 700 }}>
                          {p.lead.split(' ').map((n) => n[0]).join('')}
                        </Avatar>
                        <Typography variant="caption">{p.lead}</Typography>
                      </Box>
                    </TableCell>
                    <TableCell align="right">
                      <Typography variant="body2">${p.budget.toLocaleString()}</Typography>
                    </TableCell>
                    <TableCell align="right">
                      <Typography variant="body2" fontWeight={600} color={p.spent / p.budget > 0.9 ? 'error.main' : 'text.primary'}>
                        ${p.spent.toLocaleString()}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box>
                        <Typography variant="caption" color="text.secondary">{p.completion}%</Typography>
                        <LinearProgress
                          variant="determinate"
                          value={p.completion}
                          sx={{
                            height: 6,
                            borderRadius: 3,
                            mt: 0.3,
                            bgcolor: alpha('#1a56db', 0.08),
                            '& .MuiLinearProgress-bar': {
                              bgcolor: p.completion === 100 ? '#059669' : p.completion > 75 ? '#1a56db' : '#d97706',
                              borderRadius: 3,
                            },
                          }}
                        />
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip label={p.status} size="small" color={STATUS_COLORS[p.status]} sx={{ fontWeight: 700, fontSize: '0.7rem' }} />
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

export default ExecutiveReports;
