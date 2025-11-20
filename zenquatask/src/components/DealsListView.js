// src/components/DealsListView.js
import React from 'react';
import { Box, Grid, Typography } from '@mui/material';
import DealRow from './DealRow'; // Reuse the DealRow component

const DealsListView = ({ deals }) => {
  return (
    <Box>
      {/* 🏆 List View Header: Simple column titles matching the pipeline header */}
      <Grid container sx={{ 
          py: 1, 
          color: 'text.secondary', 
          fontSize: '0.7rem', 
          px: 2, 
          textTransform: 'uppercase',
          // The list view header should look identical to the pipeline table header
      }}>
        <Grid item xs={5}>Client</Grid>
        <Grid item xs={3}>Deal Name</Grid>
        <Grid item xs={2}>Deal Budget</Grid>
        <Grid item xs={1}>Assignee</Grid>
        <Grid item xs={1}></Grid>
      </Grid>
      
      {/* Render all filtered deals */}
      <Box sx={{ pl: 2, pr: 1 }}>
        {deals.map((deal) => (
          // DealRow is used here, and it correctly renders the four main columns plus the action button.
          <DealRow key={deal.id} deal={deal} />
        ))}
        {deals.length === 0 && (
            <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'center', py: 4, fontSize: '0.8rem' }}>
                No deals match the current filter criteria.
            </Typography>
        )}
      </Box>
    </Box>
  );
};

export default DealsListView;