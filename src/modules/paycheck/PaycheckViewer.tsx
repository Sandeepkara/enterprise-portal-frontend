import React, { useEffect, useState } from 'react';
import {
  Box, Card, CardContent, Typography, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Chip, Button, Select, MenuItem,
  FormControl, InputLabel, Grid, Divider, Avatar, useTheme, alpha, Paper,
} from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import { setPageTitle } from '../../store/slices/uiSlice';
import { useAppDispatch } from '../../store/hooks';

interface Paycheck {
  id: number;
  month: string;
  year: number;
  grossSalary: number;
  deductions: number;
  netSalary: number;
  status: 'PAID' | 'PROCESSING' | 'PENDING';
  payDate: string;
}

const DEMO_PAYCHECKS: Paycheck[] = [
  { id: 1, month: 'January', year: 2026, grossSalary: 8500, deductions: 1850, netSalary: 6650, status: 'PAID', payDate: '2026-01-31' },
  { id: 2, month: 'February', year: 2026, grossSalary: 8500, deductions: 1850, netSalary: 6650, status: 'PROCESSING', payDate: '2026-02-28' },
  { id: 3, month: 'December', year: 2025, grossSalary: 9200, deductions: 2050, netSalary: 7150, status: 'PAID', payDate: '2025-12-31' },
  { id: 4, month: 'November', year: 2025, grossSalary: 8500, deductions: 1850, netSalary: 6650, status: 'PAID', payDate: '2025-11-30' },
  { id: 5, month: 'October', year: 2025, grossSalary: 8500, deductions: 1850, netSalary: 6650, status: 'PAID', payDate: '2025-10-31' },
  { id: 6, month: 'September', year: 2025, grossSalary: 8500, deductions: 1850, netSalary: 6650, status: 'PAID', payDate: '2025-09-30' },
];

const PaycheckViewer: React.FC = () => {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const [yearFilter, setYearFilter] = useState('2026');

  useEffect(() => {
    dispatch(setPageTitle('Paycheck & Paystub'));
  }, [dispatch]);

  const filtered = DEMO_PAYCHECKS.filter((p) => p.year === parseInt(yearFilter));
  const totalYearEarnings = filtered.filter((p) => p.status === 'PAID').reduce((s, p) => s + p.netSalary, 0);

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" fontWeight={800}>Paycheck & Paystub Viewer</Typography>
        <Typography variant="body2" color="text.secondary">View your salary details and download paystubs</Typography>
      </Box>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        {[
          { icon: <AccountBalanceWalletIcon />, label: 'YTD Net Earnings', value: `$${totalYearEarnings.toLocaleString()}`, color: '#059669' },
          { icon: <ReceiptLongIcon />, label: 'Current Gross', value: '$8,500', color: '#1a56db' },
          { icon: <TrendingUpIcon />, label: 'Annual Package', value: '$102,000', color: '#7c3aed' },
        ].map((s) => (
          <Grid size={{ xs: 12, sm: 4 }} key={s.label}>
            <Card>
              <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar sx={{ bgcolor: alpha(s.color, 0.12), color: s.color, borderRadius: 2, width: 48, height: 48 }}>
                  {s.icon}
                </Avatar>
                <Box>
                  <Typography variant="caption" color="text.secondary">{s.label}</Typography>
                  <Typography variant="h5" fontWeight={800} sx={{ color: s.color }}>{s.value}</Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Card>
        <CardContent sx={{ p: 0 }}>
          <Box sx={{ px: 3, py: 2.5, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
            <Typography variant="h6" fontWeight={700}>Payslip History</Typography>
            <FormControl size="small" sx={{ minWidth: 120 }}>
              <InputLabel>Year</InputLabel>
              <Select value={yearFilter} label="Year" onChange={(e) => setYearFilter(e.target.value as string)}>
                {['2026', '2025', '2024'].map((y) => <MenuItem key={y} value={y}>{y}</MenuItem>)}
              </Select>
            </FormControl>
          </Box>
          <Divider />
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Pay Period</TableCell>
                  <TableCell align="right">Gross Salary</TableCell>
                  <TableCell align="right">Deductions</TableCell>
                  <TableCell align="right">Net Pay</TableCell>
                  <TableCell>Pay Date</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="right">Download</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filtered.map((p) => (
                  <TableRow key={p.id} hover sx={{ '&:last-child td': { border: 0 } }}>
                    <TableCell>
                      <Typography variant="body2" fontWeight={600}>{p.month} {p.year}</Typography>
                    </TableCell>
                    <TableCell align="right">
                      <Typography variant="body2">${p.grossSalary.toLocaleString()}</Typography>
                    </TableCell>
                    <TableCell align="right">
                      <Typography variant="body2" color="error.main">-${p.deductions.toLocaleString()}</Typography>
                    </TableCell>
                    <TableCell align="right">
                      <Typography variant="body2" fontWeight={700} color="success.main">
                        ${p.netSalary.toLocaleString()}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.secondary">
                        {new Date(p.payDate).toLocaleDateString()}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={p.status}
                        size="small"
                        color={p.status === 'PAID' ? 'success' : p.status === 'PROCESSING' ? 'warning' : 'default'}
                        sx={{ fontWeight: 700, fontSize: '0.7rem' }}
                      />
                    </TableCell>
                    <TableCell align="right">
                      <Button
                        size="small"
                        startIcon={<DownloadIcon />}
                        disabled={p.status !== 'PAID'}
                        variant="outlined"
                        sx={{ fontSize: '0.75rem' }}
                      >
                        PDF
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          {/* Deductions Breakdown */}
          <Box sx={{ px: 3, py: 2.5, borderTop: `1px solid ${theme.palette.divider}` }}>
            <Typography variant="subtitle2" fontWeight={700} gutterBottom>Deductions Breakdown (Current Month)</Typography>
            <Grid container spacing={1.5} sx={{ mt: 0.5 }}>
              {[
                { label: 'Federal Tax', value: '$850' },
                { label: 'State Tax', value: '$425' },
                { label: 'Social Security', value: '$340' },
                { label: 'Medicare', value: '$85' },
                { label: '401(k)', value: '$150' },
              ].map((d) => (
                <Grid size={{ xs: 6, sm: 4, md: 2.4 }} key={d.label}>
                  <Paper sx={{ p: 1.5, textAlign: 'center', bgcolor: alpha(theme.palette.error.main, 0.04), border: `1px solid ${alpha(theme.palette.error.main, 0.12)}` }}>
                    <Typography variant="caption" color="text.secondary" display="block">{d.label}</Typography>
                    <Typography variant="body2" fontWeight={700} color="error.main">{d.value}</Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default PaycheckViewer;
