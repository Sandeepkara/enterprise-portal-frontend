import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Box,
  Avatar,
  Menu,
  MenuItem,
  Tooltip,
  Badge,
  Divider,
  Chip,
  ListItemIcon,
  useTheme,
  alpha,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import NotificationsOutlinedIcon from '@mui/icons-material/NotificationsOutlined';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import LogoutIcon from '@mui/icons-material/Logout';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { toggleSidebar } from '../store/slices/uiSlice';
import { ROLE_COLORS, ROLE_LABELS } from '../utils/roleConfig';

const DRAWER_WIDTH = 260;

interface NavbarProps {
  onMenuClick?: () => void;
}

const Navbar: React.FC<NavbarProps> = () => {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const user = useAppSelector((s) => s.auth.user);
  const pageTitle = useAppSelector((s) => s.ui.pageTitle);
  const sidebarOpen = useAppSelector((s) => s.ui.sidebarOpen);

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [notifAnchor, setNotifAnchor] = useState<null | HTMLElement>(null);

  const initials = user
    ? `${user.firstName?.[0] ?? ''}${user.lastName?.[0] ?? ''}`.toUpperCase()
    : 'U';

  const roleColor = user ? ROLE_COLORS[user.role] : theme.palette.primary.main;
  const roleLabel = user ? ROLE_LABELS[user.role] : '';

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        zIndex: theme.zIndex.drawer + 1,
        background: '#ffffff',
        borderBottom: `1px solid ${theme.palette.divider}`,
        width: { sm: sidebarOpen ? `calc(100% - ${DRAWER_WIDTH}px)` : '100%' },
        ml: { sm: sidebarOpen ? `${DRAWER_WIDTH}px` : 0 },
        transition: theme.transitions.create(['width', 'margin'], {
          easing: theme.transitions.easing.sharp,
          duration: theme.transitions.duration.leavingScreen,
        }),
      }}
    >
      <Toolbar sx={{ gap: 1 }}>
        <IconButton
          color="inherit"
          edge="start"
          onClick={() => dispatch(toggleSidebar())}
          sx={{ color: 'text.secondary', mr: 1 }}
        >
          <MenuIcon />
        </IconButton>

        <Typography
          variant="h6"
          noWrap
          sx={{ flexGrow: 1, color: 'text.primary', fontWeight: 700, fontSize: '1rem' }}
        >
          {pageTitle}
        </Typography>

        {/* Notifications */}
        <Tooltip title="Notifications">
          <IconButton
            onClick={(e) => setNotifAnchor(e.currentTarget)}
            sx={{ color: 'text.secondary' }}
          >
            <Badge badgeContent={3} color="error">
              <NotificationsOutlinedIcon />
            </Badge>
          </IconButton>
        </Tooltip>
        <Menu
          anchorEl={notifAnchor}
          open={Boolean(notifAnchor)}
          onClose={() => setNotifAnchor(null)}
          PaperProps={{ sx: { width: 320, borderRadius: 2, mt: 1 } }}
        >
          <Box sx={{ px: 2, py: 1.5 }}>
            <Typography variant="subtitle1" fontWeight={700}>Notifications</Typography>
          </Box>
          <Divider />
          {['New timesheet approved', 'HR portal update', 'New blog post published'].map((n, i) => (
            <MenuItem key={i} onClick={() => setNotifAnchor(null)} sx={{ py: 1.5 }}>
              <Typography variant="body2">{n}</Typography>
            </MenuItem>
          ))}
        </Menu>

        {/* Profile Avatar */}
        <Tooltip title="Account">
          <IconButton onClick={(e) => setAnchorEl(e.currentTarget)} sx={{ p: 0.5 }}>
            <Avatar
              src={user?.profilePicture}
              sx={{
                width: 36,
                height: 36,
                background: `linear-gradient(135deg, ${roleColor} 0%, ${alpha(roleColor, 0.7)} 100%)`,
                fontSize: '0.8rem',
                fontWeight: 700,
                cursor: 'pointer',
                border: `2px solid ${alpha(roleColor, 0.3)}`,
              }}
            >
              {initials}
            </Avatar>
          </IconButton>
        </Tooltip>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => setAnchorEl(null)}
          PaperProps={{
            sx: { width: 260, borderRadius: 2, mt: 1, boxShadow: '0 8px 32px rgba(0,0,0,0.12)' },
          }}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        >
          {/* User Info Header */}
          <Box sx={{ px: 2, py: 2, display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Avatar
              src={user?.profilePicture}
              sx={{
                width: 44,
                height: 44,
                background: `linear-gradient(135deg, ${roleColor} 0%, ${alpha(roleColor, 0.7)} 100%)`,
                fontSize: '1rem',
                fontWeight: 700,
              }}
            >
              {initials}
            </Avatar>
            <Box sx={{ overflow: 'hidden' }}>
              <Typography variant="subtitle2" fontWeight={700} noWrap>
                {user?.firstName} {user?.lastName}
              </Typography>
              <Typography variant="caption" color="text.secondary" noWrap>
                {user?.email}
              </Typography>
              <Box mt={0.3}>
                <Chip
                  label={roleLabel}
                  size="small"
                  sx={{ height: 18, fontSize: '0.65rem', bgcolor: alpha(roleColor, 0.12), color: roleColor, fontWeight: 700 }}
                />
              </Box>
            </Box>
          </Box>
          <Divider />
          <MenuItem onClick={() => { setAnchorEl(null); navigate('/profile'); }} sx={{ py: 1.2 }}>
            <ListItemIcon><PersonOutlineIcon fontSize="small" /></ListItemIcon>
            <Typography variant="body2">My Profile</Typography>
          </MenuItem>
          <MenuItem onClick={() => setAnchorEl(null)} sx={{ py: 1.2 }}>
            <ListItemIcon><SettingsOutlinedIcon fontSize="small" /></ListItemIcon>
            <Typography variant="body2">Settings</Typography>
          </MenuItem>
          <Divider />
          <MenuItem
            onClick={() => { setAnchorEl(null); logout(); }}
            sx={{ py: 1.2, color: 'error.main' }}
          >
            <ListItemIcon><LogoutIcon fontSize="small" color="error" /></ListItemIcon>
            <Typography variant="body2">Logout</Typography>
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
