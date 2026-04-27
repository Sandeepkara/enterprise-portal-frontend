import React, { useEffect, useState } from 'react';
import {
  Grid,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Typography,
  Box,
  Avatar,
  Chip,
  IconButton,
  Button,
  Skeleton,
  TextField,
  InputAdornment,
  Divider,
  Pagination,
  useTheme,
  alpha,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import CommentOutlinedIcon from '@mui/icons-material/CommentOutlined';
import SearchIcon from '@mui/icons-material/Search';
import AddIcon from '@mui/icons-material/Add';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { getBlogPosts, togglePostLike } from '../../store/slices/blogSlice';
import { setPageTitle } from '../../store/slices/uiSlice';

// Fallback demo data when backend is not connected
const DEMO_POSTS = Array.from({ length: 8 }, (_, i) => ({
  id: i + 1,
  title: ['Building Scalable Microservices', 'Remote Work Best Practices', 'Q1 Financial Highlights', 'Team Building Activities 2026', 'Tech Stack Modernization', 'Employee Wellness Program', 'Agile Sprint Retrospective', 'New Leave Policy Updates'][i],
  summary: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  content: '',
  author: ['Alice Johnson', 'Bob Williams', 'Carol Martinez', 'David Lee', 'Emma Wilson', 'Frank Brown', 'Grace Davis', 'Henry Clark'][i],
  authorAvatar: '',
  category: ['Technology', 'Culture', 'Finance', 'HR', 'Technology', 'HR', 'Agile', 'Policy'][i],
  tags: [['react', 'backend'], ['remote', 'productivity'], ['finance'], ['team'], ['devops'], ['wellness'], ['agile'], ['hr']][i],
  imageUrl: `https://picsum.photos/seed/${i + 10}/600/300`,
  publishedAt: new Date(Date.now() - i * 86400000 * 2).toISOString(),
  likes: Math.floor(Math.random() * 40) + 5,
  comments: Math.floor(Math.random() * 15),
  liked: false,
}));

const CATEGORY_COLORS: Record<string, string> = {
  Technology: '#1a56db',
  Finance: '#059669',
  HR: '#7c3aed',
  Culture: '#d97706',
  Policy: '#dc2626',
  Agile: '#0891b2',
};

const BlogList: React.FC = () => {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const { posts, loading, totalPages, page } = useAppSelector((s) => s.blog);
  const [search, setSearch] = useState('');
  const [createOpen, setCreateOpen] = useState(false);
  const [displayPosts, setDisplayPosts] = useState(DEMO_POSTS);

  useEffect(() => {
    dispatch(setPageTitle('Blog'));
    dispatch(getBlogPosts(0)).then((res: any) => {
      // If API fails, keep using demo data
      if (res.error) setDisplayPosts(DEMO_POSTS);
      else setDisplayPosts(res.payload?.content ?? DEMO_POSTS);
    });
  }, [dispatch]);

  const filtered = displayPosts.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.author.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleLike = (id: number) => {
    dispatch(togglePostLike(id));
    setDisplayPosts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 } : p
      )
    );
  };

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h5" fontWeight={800}>Company Blog</Typography>
          <Typography variant="body2" color="text.secondary">
            Stay up to date with company news, tech articles, and announcements
          </Typography>
        </Box>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => setCreateOpen(true)}>
          New Post
        </Button>
      </Box>

      {/* Search */}
      <TextField
        fullWidth
        placeholder="Search posts, authors, categories..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        InputProps={{
          startAdornment: <InputAdornment position="start"><SearchIcon color="action" /></InputAdornment>,
        }}
        sx={{ mb: 3 }}
      />

      {/* Posts Grid */}
      <Grid container spacing={3}>
        {loading
          ? Array.from({ length: 6 }).map((_, i) => (
              <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={i}>
                <Card>
                  <Skeleton variant="rectangular" height={180} />
                  <CardContent>
                    <Skeleton variant="text" width="30%" sx={{ mb: 1 }} />
                    <Skeleton variant="text" width="90%" />
                    <Skeleton variant="text" width="70%" />
                  </CardContent>
                </Card>
              </Grid>
            ))
          : filtered.map((post) => {
              const catColor = CATEGORY_COLORS[post.category] ?? theme.palette.primary.main;
              return (
                <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={post.id}>
                  <Card
                    sx={{
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      transition: 'transform 0.2s, box-shadow 0.2s',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        boxShadow: '0 12px 32px rgba(0,0,0,0.12)',
                      },
                    }}
                  >
                    {post.imageUrl && (
                      <CardMedia
                        component="img"
                        height="180"
                        image={post.imageUrl}
                        alt={post.title}
                        sx={{ objectFit: 'cover' }}
                      />
                    )}
                    <CardContent sx={{ flex: 1, p: 2.5 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                        <Chip
                          label={post.category}
                          size="small"
                          sx={{ bgcolor: alpha(catColor, 0.1), color: catColor, fontWeight: 700, fontSize: '0.7rem' }}
                        />
                        <Typography variant="caption" color="text.secondary">
                          {new Date(post.publishedAt).toLocaleDateString()}
                        </Typography>
                      </Box>

                      <Typography variant="subtitle1" fontWeight={700} gutterBottom sx={{ lineHeight: 1.3 }}>
                        {post.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                        {post.summary}
                      </Typography>

                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
                        {post.tags.slice(0, 3).map((tag) => (
                          <Chip key={tag} label={`#${tag}`} size="small" variant="outlined" sx={{ fontSize: '0.65rem', height: 20 }} />
                        ))}
                      </Box>

                      <Divider sx={{ mb: 1.5 }} />

                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Avatar sx={{ width: 28, height: 28, bgcolor: alpha(catColor, 0.15), color: catColor, fontSize: '0.7rem', fontWeight: 700 }}>
                          {post.author.split(' ').map((n) => n[0]).join('')}
                        </Avatar>
                        <Typography variant="caption" fontWeight={600} color="text.secondary">
                          {post.author}
                        </Typography>
                      </Box>
                    </CardContent>

                    <CardActions sx={{ px: 2.5, pb: 2, pt: 0 }}>
                      <IconButton size="small" onClick={() => handleLike(post.id)} sx={{ color: post.liked ? 'error.main' : 'text.secondary' }}>
                        {post.liked ? <FavoriteIcon fontSize="small" /> : <FavoriteBorderIcon fontSize="small" />}
                      </IconButton>
                      <Typography variant="caption" color="text.secondary" sx={{ mr: 1 }}>{post.likes}</Typography>
                      <IconButton size="small" sx={{ color: 'text.secondary' }}>
                        <CommentOutlinedIcon fontSize="small" />
                      </IconButton>
                      <Typography variant="caption" color="text.secondary">{post.comments}</Typography>
                      <Button size="small" sx={{ ml: 'auto' }} variant="text">
                        Read more
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>
              );
            })}
      </Grid>

      {totalPages > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <Pagination
            count={totalPages}
            page={page + 1}
            onChange={(_, p) => dispatch(getBlogPosts(p - 1))}
            color="primary"
            shape="rounded"
          />
        </Box>
      )}

      {/* Create Post Dialog */}
      <Dialog open={createOpen} onClose={() => setCreateOpen(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
        <DialogTitle fontWeight={700}>Create New Blog Post</DialogTitle>
        <Divider />
        <DialogContent sx={{ pt: 2 }}>
          <TextField fullWidth label="Title" margin="normal" />
          <TextField fullWidth label="Category" margin="normal" />
          <TextField fullWidth label="Summary" margin="normal" multiline rows={2} />
          <TextField fullWidth label="Content" margin="normal" multiline rows={5} />
          <TextField fullWidth label="Tags (comma separated)" margin="normal" />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setCreateOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={() => setCreateOpen(false)}>Publish</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default BlogList;
