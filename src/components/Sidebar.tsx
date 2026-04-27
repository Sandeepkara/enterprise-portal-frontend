import React from 'react';
import {
  Drawer,
  Box,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Avatar,
  Divider,
  Tooltip,
  useTheme,
  alpha,
  Chip,
} from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAppSelector } from '../store/hooks';
import { useRole } from '../hooks/useRole';
import { ROLE_COLORS, ROLE_LABELS } from '../utils/roleConfig';

// Dynamic icon map
import DashboardIcon from '@mui/icons-material/Dashboard';
import PersonIcon from '@mui/icons-material/Person';
import DynamicFeedIcon from '@mui/icons-material/DynamicFeed';
import ArticleIcon from '@mui/icons-material/Article';
import FolderOpenIcon from '@mui/icons-material/FolderOpen';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import BusinessCenterIcon from '@mui/icons-material/BusinessCenter';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import AssessmentIcon from '@mui/icons-material/Assessment';
import BarChartIcon from '@mui/icons-material/BarChart';
import StarsIcon from '@mui/icons-material/Stars';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';

const ICON_MAP: Record<string, React.ReactNode> = {
  Dashboard: <DashboardIcon />,
  Person: <PersonIcon />,
  DynamicFeed: <DynamicFeedIcon />,
  Article: <ArticleIcon />,
  FolderOpen: <FolderOpenIcon />,
  AccountBalance: <AccountBalanceIcon />,
  BusinessCenter: <BusinessCenterIcon />,
  AccessTime: <AccessTimeIcon />,
  Assessment: <AssessmentIcon />,
  BarChart: <BarChartIcon />,
  Stars: <StarsIcon />,
  ManageAccounts: <ManageAccountsIcon />,
};

const DRAWER_WIDTH = 260;
const COLLAPSED_WIDTH = 72;

interface SidebarProps {
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ mobileOpen = false, onMobileClose }) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const { allowedModules } = useRole();
  const user = useAppSelector((s) => s.auth.user);
  const sidebarOpen = useAppSelector((s) => s.ui.sidebarOpen);
  const sidebarCollapsed = useAppSelector((s) => s.ui.sidebarCollapsed);

  const isCollapsed = !sidebarOpen || sidebarCollapsed;
  const roleColor = user ? ROLE_COLORS[user.role] : theme.palette.primary.main;
  const roleLabel = user ? ROLE_LABELS[user.role] : '';
  const initials = user ? `${user.firstName?.[0] ?? ''}${user.lastName?.[0] ?? ''}`.toUpperCase() : 'U';

  const drawerContent = (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: 'linear-gradient(180deg, #0f172a 0%, #1e293b 100%)',
        color: '#f8fafc',
        overflow: 'hidden',
      }}
    >
      {/* Logo / App Title */}
      <Box
        sx={{
          px: 2.5,
          py: 2.5,
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          minHeight: 64,
        }}
      >
        <Box
          sx={{
            width: 36,
            height: 36,
            borderRadius: 2,
            background: 'linear-gradient(135deg, #1a56db 0%, #7c3aed 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <Typography sx={{ color: '#fff', fontWeight: 900, fontSize: '1rem' }}>E</Typography>
        </Box>
        {!isCollapsed && (
          <Box>
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.6rem', display: 'block', letterSpacing: 1 }}>
              ENTERPRISE
            </Typography>
            <Typography
              variant="subtitle2"
              sx={{ color: '#f8fafc', fontWeight: 700, lineHeight: 1.1, fontSize: '0.8rem' }}
            >
              Collaboration &<br />Workforce Portal
            </Typography>
          </Box>
        )}
      </Box>

      {/* User Info */}
      {!isCollapsed && (
        <Box sx={{ px: 2, py: 2, borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Avatar
              src={user?.profilePicture}
              sx={{
                width: 40,
                height: 40,
                background: `linear-gradient(135deg, ${roleColor} 0%, ${alpha(roleColor, 0.7)} 100%)`,
                fontSize: '0.85rem',
                fontWeight: 700,
                flexShrink: 0,
              }}
            >
              {initials}
            </Avatar>
            <Box sx={{ overflow: 'hidden' }}>
              <Typography variant="body2" fontWeight={700} noWrap sx={{ color: '#f8fafc' }}>
                {user?.firstName} {user?.lastName}
              </Typography>
              <Chip
                label={roleLabel}
                size="small"
                sx={{
                  height: 18,
                  fontSize: '0.62rem',
                  bgcolor: alpha(roleColor, 0.2),
                  color: roleColor,
                  fontWeight: 700,
                  border: `1px solid ${alpha(roleColor, 0.4)}`,
                }}
              />
            </Box>
          </Box>
        </Box>
      )}

      {/* Navigation */}
      <Box sx={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', py: 1.5 }}>
        <List disablePadding>
          {allowedModules.map((mod) => {
            const isActive = location.pathname === mod.path || location.pathname.startsWith(mod.path + '/');
            return (
              <Tooltip
                key={mod.key}
                title={isCollapsed ? mod.label : ''}
                placement="right"
                arrow
              >
                <ListItemButton
                  selected={isActive}
                  onClick={() => { navigate(mod.path); onMobileClose?.(); }}
                  sx={{
                    mx: 1,
                    mb: 0.5,
                    borderRadius: 2,
                    minHeight: 44,
                    px: isCollapsed ? 1.5 : 2,
                    justifyContent: isCollapsed ? 'center' : 'flex-start',
                    color: isActive ? '#ffffff' : 'rgba(255,255,255,0.6)',
                    '&.Mui-selected': {
                      background: `linear-gradient(135deg, ${alpha(roleColor, 0.3)} 0%, ${alpha(roleColor, 0.15)} 100%)`,
                      color: '#ffffff',
                      borderLeft: `3px solid ${roleColor}`,
                      '&:hover': { background: `linear-gradient(135deg, ${alpha(roleColor, 0.4)} 0%, ${alpha(roleColor, 0.25)} 100%)` },
                    },
                    '&:hover': { background: 'rgba(255,255,255,0.06)', color: '#ffffff' },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: isCollapsed ? 0 : 36,
                      color: 'inherit',
                      mr: isCollapsed ? 0 : 1,
                    }}
                  >
                    {ICON_MAP[mod.icon] ?? <DashboardIcon />}
                  </ListItemIcon>
                  {!isCollapsed && (
                    <ListItemText
                      primary={mod.label}
                      primaryTypographyProps={{ fontSize: '0.85rem', fontWeight: isActive ? 700 : 500 }}
                    />
                  )}
                </ListItemButton>
              </Tooltip>
            );
          })}
        </List>
      </Box>

      {/* Footer */}
      {!isCollapsed && (
        <Box sx={{ px: 2, py: 1.5, borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.65rem' }}>
            © 2026 Enterprise Portal v1.0
          </Typography>
        </Box>
      )}
    </Box>
  );

  return (
    <>
      {/* Desktop Drawer */}
      <Drawer
        variant="persistent"
        open={sidebarOpen}
        sx={{
          display: { xs: 'none', sm: 'block' },
          width: isCollapsed ? COLLAPSED_WIDTH : DRAWER_WIDTH,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: isCollapsed ? COLLAPSED_WIDTH : DRAWER_WIDTH,
            boxSizing: 'border-box',
            border: 'none',
            transition: theme.transitions.create('width', {
              easing: theme.transitions.easing.sharp,
              duration: theme.transitions.duration.enteringScreen,
            }),
          },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onMobileClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', sm: 'none' },
          '& .MuiDrawer-paper': { width: DRAWER_WIDTH, boxSizing: 'border-box', border: 'none' },
        }}
      >
        {drawerContent}
      </Drawer>
    </>
  );
};

export default Sidebar;
