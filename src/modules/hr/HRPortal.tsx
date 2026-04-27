import React, { useEffect } from 'react';
import {
  Box, Card, CardContent, Typography, Grid, Divider, Chip, Avatar,
  LinearProgress, List, ListItem, ListItemText, ListItemAvatar, useTheme, alpha, Paper,
} from '@mui/material';
import GroupsIcon from '@mui/icons-material/Groups';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import HealingIcon from '@mui/icons-material/Healing';
import SchoolIcon from '@mui/icons-material/School';
import { setPageTitle } from '../../store/slices/uiSlice';
import { useAppDispatch } from '../../store/hooks';

const leaveRequests = [
  { id: 1, employee: 'Alice Johnson', type: 'Annual Leave', days: 5, from: '2026-03-10', to: '2026-03-14', status: 'PENDING' },
  { id: 2, employee: 'Bob Williams', type: 'Sick Leave', days: 2, from: '2026-02-20', to: '2026-02-21', status: 'APPROVED' },
  { id: 3, employee: 'Carol Martinez', type: 'Maternity Leave', days: 90, from: '2026-04-01', to: '2026-06-30', status: 'APPROVED' },
  { id: 4, employee: 'David Lee', type: 'Annual Leave', days: 3, from: '2026-03-05', to: '2026-03-07', status: 'REJECTED' },
];

const hrStats = [
  { icon: <GroupsIcon />, label: 'Total Employees', value: '1,284', change: '+12 this month', color: '#1a56db' },
  { icon: <EventAvailableIcon />, label: 'On Leave Today', value: '23', change: '1.8% of workforce', color: '#7c3aed' },
  { icon: <HealingIcon />, label: 'Open Benefits Claims', value: '41', change: '+5 this week', color: '#dc2626' },
  { icon: <SchoolIcon />, label: 'Training Enrolled', value: '156', change: 'Active programs: 8', color: '#059669' },
];

const HRPortal: React.FC = () => {
  const theme = useTheme();
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(setPageTitle('HR Portal'));
  }, [dispatch]);

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" fontWeight={800}>HR Portal</Typography>
        <Typography variant="body2" color="text.secondary">Human Resources management and employee services</Typography>
      </Box>

      {/* HR Stats */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        {hrStats.map((s) => (
          <Grid size={{ xs: 12, sm: 6, lg: 3 }} key={s.label}>
            <Card>
              <CardContent sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                <Avatar sx={{ bgcolor: alpha(s.color, 0.12), color: s.color, borderRadius: 2, width: 48, height: 48 }}>
                  {s.icon}
                </Avatar>
                <Box>
                  <Typography variant="caption" color="text.secondary">{s.label}</Typography>
                  <Typography variant="h4" fontWeight={800} sx={{ color: s.color, my: 0.3 }}>{s.value}</Typography>
                  <Typography variant="caption" color="text.secondary">{s.change}</Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        {/* Leave Requests */}
        <Grid size={{ xs: 12, lg: 7 }}>
          <Card>
            <CardContent sx={{ p: 0 }}>
              <Box sx={{ px: 3, py: 2.5, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Typography variant="h6" fontWeight={700}>Leave Requests</Typography>
                <Chip label="View All" size="small" color="primary" variant="outlined" sx={{ cursor: 'pointer' }} />
              </Box>
              <Divider />
              <List disablePadding>
                {leaveRequests.map((req, idx) => (
                  <React.Fragment key={req.id}>
                    <ListItem sx={{ px: 3, py: 1.5 }}>
                      <ListItemAvatar>
                        <Avatar sx={{ bgcolor: alpha('#1a56db', 0.1), color: '#1a56db', fontSize: '0.75rem', fontWeight: 700 }}>
                          {req.employee.split(' ').map((n) => n[0]).join('')}
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Typography variant="body2" fontWeight={600}>{req.employee}</Typography>
                            <Chip label={req.type} size="small" variant="outlined" sx={{ fontSize: '0.65rem', height: 18 }} />
                          </Box>
                        }
                        secondary={
                          <Typography variant="caption" color="text.secondary">
                            {new Date(req.from).toLocaleDateString()} → {new Date(req.to).toLocaleDateString()} ({req.days} days)
                          </Typography>
                        }
                      />
                      <Chip
                        label={req.status}
                        size="small"
                        color={req.status === 'APPROVED' ? 'success' : req.status === 'REJECTED' ? 'error' : 'warning'}
                        sx={{ fontWeight: 700, fontSize: '0.7rem' }}
                      />
                    </ListItem>
                    {idx < leaveRequests.length - 1 && <Divider variant="inset" component="li" />}
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Department Headcount */}
        <Grid size={{ xs: 12, lg: 5 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} gutterBottom>Department Headcount</Typography>
              <Divider sx={{ mb: 2 }} />
              {[
                { dept: 'Engineering', count: 320, color: '#1a56db' },
                { dept: 'Sales & Marketing', count: 210, color: '#7c3aed' },
                { dept: 'Human Resources', count: 85, color: '#059669' },
                { dept: 'Finance', count: 120, color: '#d97706' },
                { dept: 'Operations', count: 280, color: '#0891b2' },
                { dept: 'Legal', count: 45, color: '#dc2626' },
              ].map(({ dept, count, color }) => (
                <Box key={dept} sx={{ mb: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                    <Typography variant="body2">{dept}</Typography>
                    <Typography variant="body2" fontWeight={700} sx={{ color }}>{count}</Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={(count / 320) * 100}
                    sx={{ height: 6, borderRadius: 3, bgcolor: alpha(color, 0.1), '& .MuiLinearProgress-bar': { bgcolor: color, borderRadius: 3 } }}
                  />
                </Box>
              ))}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default HRPortal;
