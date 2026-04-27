import React, { useEffect, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Typography,
  Avatar,
  IconButton,
  TextField,
  InputAdornment,
  Chip,
  Divider,
  Button,
  useTheme,
  alpha,
  Skeleton,
  Tabs,
  Tab,
} from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import CommentOutlinedIcon from '@mui/icons-material/CommentOutlined';
import ShareOutlinedIcon from '@mui/icons-material/ShareOutlined';
import SearchIcon from '@mui/icons-material/Search';
import AddPhotoAlternateIcon from '@mui/icons-material/AddPhotoAlternate';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { getFeedPosts, toggleFeedLike } from '../../store/slices/feedSlice';
import { setPageTitle } from '../../store/slices/uiSlice';

const DEMO_FEED = Array.from({ length: 6 }, (_, i) => ({
  id: i + 1,
  author: ['Alice Johnson', 'Bob Williams', 'Carol Martinez', 'David Lee', 'Emma Wilson', 'Frank Brown'][i],
  authorAvatar: '',
  department: ['Engineering', 'Design', 'HR', 'Finance', 'Marketing', 'Operations'][i],
  content: [
    'Just wrapped up an amazing sprint! The team crushed it with the new microservices architecture 🚀',
    'Excited to share our new design system launch. Consistency across all platforms is now a reality! ✨',
    'We are hiring! Looking for talented engineers to join our growing team. Check the careers page.',
    'Q1 numbers are in and they look great! Huge kudos to everyone who made it happen 📈',
    'Our new brand identity is live! Check it out on the company website. What do you think? 🎨',
    'Operations dashboard is now fully automated. Saving 20+ hours per week across the team!',
  ][i],
  imageUrl: i % 2 === 0 ? `https://picsum.photos/seed/${i + 20}/600/400` : undefined,
  likes: Math.floor(Math.random() * 60) + 10,
  comments: Math.floor(Math.random() * 20),
  liked: false,
  postedAt: new Date(Date.now() - i * 3600000 * 4).toISOString(),
}));

const DEPT_COLORS: Record<string, string> = {
  Engineering: '#1a56db',
  Design: '#7c3aed',
  HR: '#059669',
  Finance: '#d97706',
  Marketing: '#dc2626',
  Operations: '#0891b2',
};

const ColleagueFeed: React.FC = () => {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const { posts, loading } = useAppSelector((s) => s.feed);
  const [displayPosts, setDisplayPosts] = useState(DEMO_FEED);
  const [search, setSearch] = useState('');
  const [tabValue, setTabValue] = useState(0);

  useEffect(() => {
    dispatch(setPageTitle('Colleague Feed'));
    dispatch(getFeedPosts()).then((res: any) => {
      if (res.error || !res.payload?.length) setDisplayPosts(DEMO_FEED);
      else setDisplayPosts(res.payload);
    });
  }, [dispatch]);

  const handleLike = (id: number) => {
    dispatch(toggleFeedLike(id));
    setDisplayPosts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 } : p
      )
    );
  };

  const filtered = displayPosts.filter(
    (p) =>
      p.author.toLowerCase().includes(search.toLowerCase()) ||
      p.content.toLowerCase().includes(search.toLowerCase()) ||
      p.department.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box sx={{ maxWidth: 680, mx: 'auto' }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" fontWeight={800}>Colleague Feed</Typography>
        <Typography variant="body2" color="text.secondary">See what your colleagues are up to</Typography>
      </Box>

      {/* Create Post Box */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
            <Avatar sx={{ bgcolor: 'primary.main', width: 36, height: 36, fontSize: '0.8rem', fontWeight: 700 }}>ME</Avatar>
            <TextField
              fullWidth
              placeholder="What's on your mind? Share with your team..."
              variant="outlined"
              size="small"
              sx={{ '& .MuiOutlinedInput-root': { borderRadius: 4 } }}
            />
          </Box>
          <Divider sx={{ my: 1.5 }} />
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button size="small" startIcon={<AddPhotoAlternateIcon />} color="inherit">Photo/Video</Button>
            <Button size="small" variant="contained" sx={{ ml: 'auto' }}>Post</Button>
          </Box>
        </CardContent>
      </Card>

      {/* Search & Tabs */}
      <TextField
        fullWidth
        placeholder="Search feed..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon color="action" /></InputAdornment> }}
        sx={{ mb: 2 }}
        size="small"
      />
      <Tabs value={tabValue} onChange={(_, v) => setTabValue(v)} sx={{ mb: 2 }}>
        <Tab label="All" />
        <Tab label="Following" />
        <Tab label="Trending" />
      </Tabs>

      {/* Feed Posts */}
      {loading
        ? Array.from({ length: 3 }).map((_, i) => (
            <Card key={i} sx={{ mb: 2 }}>
              <CardContent>
                <Box sx={{ display: 'flex', gap: 1.5, mb: 2 }}>
                  <Skeleton variant="circular" width={40} height={40} />
                  <Box sx={{ flex: 1 }}>
                    <Skeleton width="30%" />
                    <Skeleton width="20%" />
                  </Box>
                </Box>
                <Skeleton variant="rectangular" height={200} sx={{ borderRadius: 2, mb: 1 }} />
                <Skeleton width="80%" />
              </CardContent>
            </Card>
          ))
        : filtered.map((post) => {
            const deptColor = DEPT_COLORS[post.department] ?? theme.palette.primary.main;
            return (
              <Card key={post.id} sx={{ mb: 2.5, '&:hover': { boxShadow: '0 8px 24px rgba(0,0,0,0.1)' }, transition: 'box-shadow 0.2s' }}>
                <CardContent sx={{ pb: 1 }}>
                  <Box sx={{ display: 'flex', gap: 1.5, mb: 2 }}>
                    <Avatar
                      sx={{
                        width: 42,
                        height: 42,
                        bgcolor: alpha(deptColor, 0.15),
                        color: deptColor,
                        fontSize: '0.8rem',
                        fontWeight: 700,
                      }}
                    >
                      {post.author.split(' ').map((n) => n[0]).join('')}
                    </Avatar>
                    <Box>
                      <Typography variant="subtitle2" fontWeight={700}>{post.author}</Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                        <Chip
                          label={post.department}
                          size="small"
                          sx={{ height: 18, fontSize: '0.62rem', bgcolor: alpha(deptColor, 0.1), color: deptColor, fontWeight: 700 }}
                        />
                        <Typography variant="caption" color="text.secondary">
                          · {new Date(post.postedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>

                  <Typography variant="body2" sx={{ mb: 2, lineHeight: 1.6 }}>{post.content}</Typography>
                </CardContent>

                {post.imageUrl && (
                  <CardMedia
                    component="img"
                    image={post.imageUrl}
                    alt="Post image"
                    sx={{ maxHeight: 320, objectFit: 'cover' }}
                  />
                )}

                <CardActions sx={{ px: 2, py: 1 }}>
                  <IconButton
                    size="small"
                    onClick={() => handleLike(post.id)}
                    sx={{ color: post.liked ? 'error.main' : 'text.secondary', gap: 0.5 }}
                  >
                    {post.liked ? <FavoriteIcon fontSize="small" /> : <FavoriteBorderIcon fontSize="small" />}
                    <Typography variant="caption" color="inherit">{post.likes}</Typography>
                  </IconButton>
                  <IconButton size="small" sx={{ color: 'text.secondary', gap: 0.5 }}>
                    <CommentOutlinedIcon fontSize="small" />
                    <Typography variant="caption" color="text.secondary">{post.comments}</Typography>
                  </IconButton>
                  <IconButton size="small" sx={{ color: 'text.secondary', ml: 'auto' }}>
                    <ShareOutlinedIcon fontSize="small" />
                  </IconButton>
                </CardActions>
              </Card>
            );
          })}
    </Box>
  );
};

export default ColleagueFeed;
