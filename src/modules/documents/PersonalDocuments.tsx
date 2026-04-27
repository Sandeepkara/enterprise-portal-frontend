import React, { useEffect, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  Button,
  TextField,
  InputAdornment,
  Avatar,
  Tooltip,
  LinearProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  useTheme,
  alpha,
} from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import SearchIcon from '@mui/icons-material/Search';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import ImageIcon from '@mui/icons-material/Image';
import DescriptionIcon from '@mui/icons-material/Description';
import { setPageTitle } from '../../store/slices/uiSlice';
import { useAppDispatch } from '../../store/hooks';

interface Document {
  id: number;
  name: string;
  type: string;
  category: string;
  size: string;
  uploadedAt: string;
  status: 'VERIFIED' | 'PENDING' | 'REJECTED';
}

const DEMO_DOCS: Document[] = [
  { id: 1, name: 'Employment_Contract_2024.pdf', type: 'PDF', category: 'Contract', size: '245 KB', uploadedAt: '2024-01-15', status: 'VERIFIED' },
  { id: 2, name: 'ID_Proof_Passport.jpg', type: 'Image', category: 'Identity', size: '1.2 MB', uploadedAt: '2024-01-16', status: 'VERIFIED' },
  { id: 3, name: 'Address_Proof_2024.pdf', type: 'PDF', category: 'Address', size: '380 KB', uploadedAt: '2024-02-01', status: 'PENDING' },
  { id: 4, name: 'Educational_Certificate.pdf', type: 'PDF', category: 'Education', size: '512 KB', uploadedAt: '2024-01-20', status: 'VERIFIED' },
  { id: 5, name: 'Salary_Certificate.pdf', type: 'PDF', category: 'Finance', size: '180 KB', uploadedAt: '2024-03-05', status: 'VERIFIED' },
  { id: 6, name: 'Tax_Declaration_FY2025.xlsx', type: 'Spreadsheet', category: 'Tax', size: '92 KB', uploadedAt: '2025-04-01', status: 'REJECTED' },
  { id: 7, name: 'NDA_Agreement_2024.pdf', type: 'PDF', category: 'Legal', size: '210 KB', uploadedAt: '2024-01-18', status: 'VERIFIED' },
];

const FILE_ICON: Record<string, React.ReactNode> = {
  PDF: <PictureAsPdfIcon sx={{ color: '#dc2626' }} />,
  Image: <ImageIcon sx={{ color: '#1a56db' }} />,
  Spreadsheet: <DescriptionIcon sx={{ color: '#059669' }} />,
};

const STATUS_COLORS: Record<string, 'success' | 'warning' | 'error'> = {
  VERIFIED: 'success',
  PENDING: 'warning',
  REJECTED: 'error',
};

const PersonalDocuments: React.FC = () => {
  const dispatch = useAppDispatch();
  const theme = useTheme();
  const [search, setSearch] = useState('');
  const [uploadOpen, setUploadOpen] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState('All');

  useEffect(() => {
    dispatch(setPageTitle('My Documents'));
  }, [dispatch]);

  const categories = ['All', ...Array.from(new Set(DEMO_DOCS.map((d) => d.category)))];

  const filtered = DEMO_DOCS.filter(
    (d) =>
      (categoryFilter === 'All' || d.category === categoryFilter) &&
      d.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h5" fontWeight={800}>My Documents</Typography>
          <Typography variant="body2" color="text.secondary">Manage and view your personal documents</Typography>
        </Box>
        <Button variant="contained" startIcon={<UploadFileIcon />} onClick={() => setUploadOpen(true)}>
          Upload Document
        </Button>
      </Box>

      {/* Stats */}
      <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
        {[
          { label: 'Total', value: DEMO_DOCS.length, color: '#1a56db' },
          { label: 'Verified', value: DEMO_DOCS.filter((d) => d.status === 'VERIFIED').length, color: '#059669' },
          { label: 'Pending', value: DEMO_DOCS.filter((d) => d.status === 'PENDING').length, color: '#d97706' },
          { label: 'Rejected', value: DEMO_DOCS.filter((d) => d.status === 'REJECTED').length, color: '#dc2626' },
        ].map((s) => (
          <Card key={s.label} sx={{ flex: '1 1 120px', minWidth: 120 }}>
            <CardContent sx={{ p: '12px 16px !important', textAlign: 'center' }}>
              <Typography variant="h5" fontWeight={800} sx={{ color: s.color }}>{s.value}</Typography>
              <Typography variant="caption" color="text.secondary">{s.label}</Typography>
            </CardContent>
          </Card>
        ))}
      </Box>

      <Card>
        <CardContent sx={{ p: 0 }}>
          <Box sx={{ px: 3, py: 2.5, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <TextField
              placeholder="Search documents..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              size="small"
              InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon color="action" fontSize="small" /></InputAdornment> }}
              sx={{ flex: '1 1 200px' }}
            />
            <FormControl size="small" sx={{ minWidth: 140 }}>
              <InputLabel>Category</InputLabel>
              <Select value={categoryFilter} label="Category" onChange={(e) => setCategoryFilter(e.target.value as string)}>
                {categories.map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
              </Select>
            </FormControl>
          </Box>
          <Divider />
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Document</TableCell>
                  <TableCell>Category</TableCell>
                  <TableCell>Size</TableCell>
                  <TableCell>Uploaded</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filtered.map((doc) => (
                  <TableRow key={doc.id} hover sx={{ '&:last-child td': { border: 0 } }}>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Avatar sx={{ width: 36, height: 36, bgcolor: alpha('#1a56db', 0.08), borderRadius: 1.5 }} variant="square">
                          {FILE_ICON[doc.type] ?? <DescriptionIcon />}
                        </Avatar>
                        <Box>
                          <Typography variant="body2" fontWeight={600} sx={{ maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {doc.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">{doc.type}</Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip label={doc.category} size="small" variant="outlined" sx={{ fontSize: '0.72rem' }} />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.secondary">{doc.size}</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.secondary">
                        {new Date(doc.uploadedAt).toLocaleDateString()}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip label={doc.status} color={STATUS_COLORS[doc.status]} size="small" sx={{ fontWeight: 700, fontSize: '0.7rem' }} />
                    </TableCell>
                    <TableCell align="right">
                      <Tooltip title="Preview">
                        <IconButton size="small"><VisibilityOutlinedIcon fontSize="small" /></IconButton>
                      </Tooltip>
                      <Tooltip title="Download">
                        <IconButton size="small"><DownloadIcon fontSize="small" /></IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Upload Dialog */}
      <Dialog open={uploadOpen} onClose={() => setUploadOpen(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
        <DialogTitle fontWeight={700}>Upload Document</DialogTitle>
        <Divider />
        <DialogContent>
          <Box
            sx={{
              border: '2px dashed',
              borderColor: 'divider',
              borderRadius: 2,
              p: 4,
              textAlign: 'center',
              cursor: 'pointer',
              my: 2,
              '&:hover': { borderColor: 'primary.main', bgcolor: alpha(theme.palette.primary.main, 0.03) },
            }}
          >
            <UploadFileIcon sx={{ fontSize: 40, color: 'text.secondary', mb: 1 }} />
            <Typography fontWeight={600}>Drop files here or click to upload</Typography>
            <Typography variant="caption" color="text.secondary">PDF, JPG, PNG, DOC up to 10 MB</Typography>
          </Box>
          <FormControl fullWidth margin="normal">
            <InputLabel>Category</InputLabel>
            <Select label="Category" defaultValue="">
              {categories.filter((c) => c !== 'All').map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setUploadOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={() => setUploadOpen(false)}>Upload</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default PersonalDocuments;
