// src/components/PipelineSummary.js
import React from 'react';
import { Box, Typography } from '@mui/material';

const PipelineSummary = ({ totalRevenue }) => {
  return (
    <Box sx={{ display: 'flex', gap: 3, my: 1 }}>
      <Box>
        <Typography variant="caption" color="text.secondary">Total Costs</Typography>
        <Typography variant="body1" sx={{ fontWeight: 'bold' }}>$0</Typography>
      </Box>
      <Box>
        <Typography variant="caption" color="text.secondary">Total Revenue in Pipeline</Typography>
        <Typography variant="body1" sx={{ fontWeight: 'bold' }}>${totalRevenue.toLocaleString()}</Typography>
      </Box>
    </Box>
  );
};

export default PipelineSummary;