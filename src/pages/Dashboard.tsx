import React, { useEffect } from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Avatar,
  Chip,
  LinearProgress,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Divider,
  useTheme,
  alpha,
  Paper,
} from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import PeopleIcon from '@mui/icons-material/People';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import TaskAltIcon from '@mui/icons-material/TaskAlt';
import { useAppDispatch } from '../store/hooks';
import { setPageTitle } from '../store/slices/uiSlice';
import { useAppSelector } from '../store/hooks';
import { ROLE_COLORS, ROLE_LABELS } from '../utils/roleConfig';

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  icon: React.ReactNode;
  color: string;
  progress?: number;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, change, icon, color, progress }) => {
  const theme = useTheme();
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2 }}>
          <Box>
            <Typography variant="body2" color="text.secondary" fontWeight={500}>
              {title}
            </Typography>
            <Typography variant="h4" fontWeight={800} sx={{ mt: 0.5, color: 'text.primary' }}>
              {value}
            </Typography>
          </Box>
          <Avatar
            sx={{
              width: 52,
              height: 52,
              bgcolor: alpha(color, 0.12),
              borderRadius: 2.5,
              '& svg': { color },
            }}
          >
            {icon}
          </Avatar>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <TrendingUpIcon sx={{ fontSize: 14, color: 'success.main' }} />
          <Typography variant="caption" color="success.main" fontWeight={600}>
            {change}
          </Typography>
          <Typography variant="caption" color="text.secondary">vs last month</Typography>
        </Box>
        {progress !== undefined && (
          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{ mt: 2, borderRadius: 2, height: 6, bgcolor: alpha(color, 0.12), '& .MuiLinearProgress-bar': { bgcolor: color, borderRadius: 2 } }}
          />
        )}
      </CardContent>
    </Card>
  );
};

const recentActivities = [
  { id: 1, user: 'Alice Johnson', action: 'submitted timesheet', time: '2 mins ago', avatar: 'AJ', color: '#1a56db' },
  { id: 2, user: 'Bob Williams', action: 'published a blog post', time: '15 mins ago', avatar: 'BW', color: '#7c3aed' },
  { id: 3, user: 'Carol Martinez', action: 'updated HR profile', time: '1 hour ago', avatar: 'CM', color: '#059669' },
  { id: 4, user: 'David Lee', action: 'requested leave approval', time: '2 hours ago', avatar: 'DL', color: '#d97706' },
  { id: 5, user: 'Emma Wilson', action: 'uploaded payslip document', time: '3 hours ago', avatar: 'EW', color: '#dc2626' },
];

const quickStats = [
  { label: 'Open Tickets', value: 12, color: '#dc2626' },
  { label: 'Pending Approvals', value: 5, color: '#d97706' },
  { label: 'Active Projects', value: 8, color: '#1a56db' },
  { label: 'Team Members', value: 48, color: '#059669' },
];

const Dashboard: React.FC = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user);
  const theme = useTheme();
  const roleColor = user ? ROLE_COLORS[user.role] : theme.palette.primary.main;

  useEffect(() => {
    dispatch(setPageTitle('Dashboard'));
  }, [dispatch]);

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good Morning';
    if (h < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <Box>
      {/* Welcome Banner */}
      <Paper
        sx={{
          p: 3,
          mb: 3,
          borderRadius: 3,
          background: `linear-gradient(135deg, ${roleColor} 0%, ${alpha(roleColor, 0.75)} 100%)`,
          color: '#fff',
          position: 'relative',
          overflow: 'hidden',
        }}
        elevation={0}
      >
        <Box sx={{ position: 'absolute', top: -30, right: -30, width: 180, height: 180, borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.08)' }} />
        <Box sx={{ position: 'absolute', bottom: -50, right: 60, width: 120, height: 120, borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.05)' }} />
        <Box sx={{ position: 'relative' }}>
          <Typography variant="body2" sx={{ opacity: 0.85, mb: 0.5 }}>
            {greeting()},
          </Typography>
          <Typography variant="h4" fontWeight={800}>
            {user?.firstName} {user?.lastName} 👋
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
            <Chip
              label={user ? ROLE_LABELS[user.role] : ''}
              size="small"
              sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: '#fff', fontWeight: 700, fontSize: '0.75rem' }}
            />
            {user?.department && (
              <Chip
                label={user.department}
                size="small"
                sx={{ bgcolor: 'rgba(255,255,255,0.15)', color: '#fff', fontWeight: 600, fontSize: '0.7rem' }}
              />
            )}
          </Box>
          <Typography variant="body2" sx={{ mt: 1, opacity: 0.8, fontSize: '0.82rem' }}>
            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </Typography>
        </Box>
      </Paper>

      {/* Stats Row */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard title="Total Employees" value="1,284" change="+4.5%" icon={<PeopleIcon />} color="#1a56db" progress={72} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard title="Hours Logged (Week)" value="38.5" change="+2.1%" icon={<AccessTimeIcon />} color="#7c3aed" progress={85} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard title="Tasks Completed" value="94" change="+12%" icon={<TaskAltIcon />} color="#059669" progress={94} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard title="Active Projects" value="8" change="+1" icon={<TrendingUpIcon />} color="#d97706" progress={60} />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Recent Activity */}
        <Grid size={{ xs: 12, lg: 8 }}>
          <Card>
            <CardContent sx={{ p: 0 }}>
              <Box sx={{ px: 3, py: 2.5, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Typography variant="h6" fontWeight={700}>Recent Activity</Typography>
                <Chip label="Live" size="small" color="success" sx={{ fontWeight: 700, '& .MuiChip-label': { px: 1 } }} />
              </Box>
              <Divider />
              <List disablePadding>
                {recentActivities.map((activity, idx) => (
                  <React.Fragment key={activity.id}>
                    <ListItem sx={{ px: 3, py: 1.5, '&:hover': { bgcolor: 'action.hover' } }}>
                      <ListItemAvatar>
                        <Avatar
                          sx={{
                            bgcolor: alpha(activity.color, 0.12),
                            color: activity.color,
                            width: 38,
                            height: 38,
                            fontSize: '0.75rem',
                            fontWeight: 700,
                          }}
                        >
                          {activity.avatar}
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={
                          <Typography variant="body2">
                            <strong>{activity.user}</strong> {activity.action}
                          </Typography>
                        }
                        secondary={
                          <Typography variant="caption" color="text.secondary">{activity.time}</Typography>
                        }
                      />
                    </ListItem>
                    {idx < recentActivities.length - 1 && <Divider variant="inset" component="li" />}
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Quick Stats */}
        <Grid size={{ xs: 12, lg: 4 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} gutterBottom>Quick Stats</Typography>
              <Divider sx={{ mb: 2 }} />
              {quickStats.map((stat) => (
                <Box key={stat.label} sx={{ mb: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                    <Typography variant="body2" color="text.secondary">{stat.label}</Typography>
                    <Typography variant="body2" fontWeight={700} sx={{ color: stat.color }}>
                      {stat.value}
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={Math.min((stat.value / 50) * 100, 100)}
                    sx={{
                      height: 6,
                      borderRadius: 3,
                      bgcolor: alpha(stat.color, 0.1),
                      '& .MuiLinearProgress-bar': { bgcolor: stat.color, borderRadius: 3 },
                    }}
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

export default Dashboard;
