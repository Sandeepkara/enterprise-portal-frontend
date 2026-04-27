import React, { useEffect } from 'react';
import {
  Box, Card, CardContent, Typography, Grid, Avatar, Chip, Divider,
  LinearProgress, Paper, useTheme, alpha, List, ListItem, ListItemText,
} from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import StarIcon from '@mui/icons-material/Star';
import { setPageTitle } from '../../store/slices/uiSlice';
import { useAppDispatch } from '../../store/hooks';

const KPIS = [
  { label: 'Revenue (YTD)', value: '$8.4M', target: '$10M', progress: 84, trend: 'up', change: '+12.3%', color: '#059669' },
  { label: 'Headcount Growth', value: '1,284', target: '1,400', progress: 92, trend: 'up', change: '+8.5%', color: '#1a56db' },
  { label: 'Employee Satisfaction', value: '4.2/5', target: '4.5/5', progress: 93, trend: 'up', change: '+0.3', color: '#7c3aed' },
  { label: 'Project Delivery', value: '87%', target: '95%', progress: 87, trend: 'down', change: '-2%', color: '#d97706' },
];

const STRATEGIC_ITEMS = [
  { initiative: 'Digital Transformation Phase 2', owner: 'Strategy Executive', status: 'ON_TRACK', q: 'Q1 2026' },
  { initiative: 'Global Expansion – APAC', owner: 'Business Executive', status: 'AT_RISK', q: 'Q3 2026' },
  { initiative: 'AI Integration Roadmap', owner: 'Technology Division', status: 'ON_TRACK', q: 'Q2 2026' },
  { initiative: 'Cost Optimization Program', owner: 'Financial Executive', status: 'COMPLETED', q: 'Q4 2025' },
  { initiative: 'Talent Retention Strategy', owner: 'HR Executive', status: 'ON_TRACK', q: 'Q2 2026' },
];

const STATUS_CHIP: Record<string, 'success' | 'warning' | 'error' | 'info'> = {
  ON_TRACK: 'success', AT_RISK: 'warning', COMPLETED: 'info', DELAYED: 'error',
};

const ExecutiveDashboard: React.FC = () => {
  const theme = useTheme();
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(setPageTitle('Executive Hub'));
  }, [dispatch]);

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
          <StarIcon sx={{ color: '#7c3aed' }} />
          <Typography variant="h5" fontWeight={800}>Executive Hub</Typography>
        </Box>
        <Typography variant="body2" color="text.secondary">
          Strategic overview, KPIs, and executive-level insights
        </Typography>
      </Box>

      {/* KPI Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        {KPIS.map((kpi) => (
          <Grid size={{ xs: 12, sm: 6 }} key={kpi.label}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Box>
                    <Typography variant="caption" color="text.secondary" fontWeight={500}>{kpi.label}</Typography>
                    <Typography variant="h4" fontWeight={800} sx={{ color: kpi.color, mt: 0.3 }}>{kpi.value}</Typography>
                    <Typography variant="caption" color="text.secondary">Target: {kpi.target}</Typography>
                  </Box>
                  <Box sx={{ textAlign: 'right' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, justifyContent: 'flex-end', mb: 0.5 }}>
                      {kpi.trend === 'up'
                        ? <TrendingUpIcon sx={{ color: 'success.main', fontSize: 18 }} />
                        : <TrendingDownIcon sx={{ color: 'error.main', fontSize: 18 }} />}
                      <Typography variant="body2" fontWeight={700} color={kpi.trend === 'up' ? 'success.main' : 'error.main'}>
                        {kpi.change}
                      </Typography>
                    </Box>
                    <Avatar sx={{ bgcolor: alpha(kpi.color, 0.12), color: kpi.color, borderRadius: 2, width: 44, height: 44, ml: 'auto' }}>
                      <Typography variant="body2" fontWeight={800}>{kpi.progress}%</Typography>
                    </Avatar>
                  </Box>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={kpi.progress}
                  sx={{
                    height: 8,
                    borderRadius: 4,
                    bgcolor: alpha(kpi.color, 0.1),
                    '& .MuiLinearProgress-bar': { bgcolor: kpi.color, borderRadius: 4 },
                  }}
                />
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Strategic Initiatives */}
      <Card>
        <CardContent sx={{ p: 0 }}>
          <Box sx={{ px: 3, py: 2.5 }}>
            <Typography variant="h6" fontWeight={700}>Strategic Initiatives</Typography>
            <Typography variant="body2" color="text.secondary">Executive-level strategic programs and their current status</Typography>
          </Box>
          <Divider />
          <List disablePadding>
            {STRATEGIC_ITEMS.map((item, idx) => (
              <React.Fragment key={item.initiative}>
                <ListItem sx={{ px: 3, py: 2, '&:hover': { bgcolor: 'action.hover' } }}>
                  <ListItemText
                    primary={
                      <Typography variant="body2" fontWeight={700}>{item.initiative}</Typography>
                    }
                    secondary={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                        <Typography variant="caption" color="text.secondary">{item.owner}</Typography>
                        <Typography variant="caption" color="text.secondary">·</Typography>
                        <Typography variant="caption" color="text.secondary">{item.q}</Typography>
                      </Box>
                    }
                  />
                  <Chip
                    label={item.status.replace('_', ' ')}
                    size="small"
                    color={STATUS_CHIP[item.status]}
                    sx={{ fontWeight: 700, fontSize: '0.7rem' }}
                  />
                </ListItem>
                {idx < STRATEGIC_ITEMS.length - 1 && <Divider component="li" />}
              </React.Fragment>
            ))}
          </List>
        </CardContent>
      </Card>
    </Box>
  );
};

export default ExecutiveDashboard;
