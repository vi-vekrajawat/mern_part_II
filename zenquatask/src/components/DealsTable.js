// src/components/DealsTable.js
import React, { useState } from 'react';
import { Box, Typography, Grid, Collapse } from '@mui/material';
import DealRow from './DealRow';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';

const DealsTable = ({ pipelineData }) => {
  // 🏆 STATE: Manages the open/closed state for each status, defaulting Negotiating and Kickback to open.
  const [openStatus, setOpenStatus] = useState({ 
      'Negotiating': true, 
      'Kickback': true 
  }); 

  // Function to toggle the open/closed state of a status group
  const handleToggle = (status) => {
    setOpenStatus(prev => ({ 
        ...prev, 
        [status]: !prev[status] 
    }));
  };

  return (
    <Box>
      
      {/* Table Header Row (Client, Deal Name, etc.) - Unchanged */}
      <Grid container sx={{ py: 1, color: 'text.secondary', fontSize: '0.7rem', px: 2, textTransform: 'uppercase' }}>
        <Grid item xs={5}>Client</Grid>
        <Grid item xs={3}>Deal Name</Grid>
        <Grid item xs={2}>Deal Budget</Grid>
        <Grid item xs={1}>Assignee</Grid>
        <Grid item xs={1}></Grid>
      </Grid>
      
      {/* Pipeline Status Groups */}
      {pipelineData.map((group) => {
        const isOpen = openStatus[group.status] !== false; // Default behavior is open if not in state
        const totalRevenue = group.deals.reduce((acc, deal) => acc + deal.dealBudget, 0);

        return (
          <Box key={group.status} sx={{ mt: 1.5, mb: 1 }}>
            
            {/* Status Header (The clickable bar) */}
            <Box 
              onClick={() => handleToggle(group.status)}
              sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                py: 0.5, 
                cursor: 'pointer', 
                backgroundColor: group.deals.length > 0 ? group.color : '#fcfcfc', 
                borderBottom: '1px solid #e0e0e0',
                px: 2, 
              }}
            >
              {/* Status Name and Counts */}
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 'bold', fontSize: '0.85rem' }}>
                    {group.status}
                  </Typography>
                  <Box sx={{ ml: 1, px: 1 }}>
                    <Typography variant="body2" sx={{ color: '#333', fontSize: '0.7rem', fontWeight: 'bold' }}>
                        {group.deals.length}
                    </Typography>
                  </Box>
                  
                  <Typography 
                    variant="body2" 
                    sx={{ 
                        ml: 2, 
                        color: 'text.secondary', 
                        fontSize: '0.75rem',
                        fontWeight: 'bold',
                    }}
                  >
                    ${totalRevenue.toLocaleString()}
                  </Typography>
              </Box>
              
              <Box sx={{ flexGrow: 1 }} />
              
              {/* Arrow Icon to indicate Fold/Unfold state */}
              {isOpen ? (
                <KeyboardArrowUpIcon sx={{ color: 'text.secondary', fontSize: '1.2rem' }} />
              ) : (
                <KeyboardArrowDownIcon sx={{ color: 'text.secondary', fontSize: '1.2rem' }} />
              )}
            </Box>
            
            {/* 🏆 COLLAPSE WRAPPER: Makes the rows foldable */}
            <Collapse in={isOpen} timeout="auto" unmountOnExit>
              <Box sx={{ pl: 2, pr: 1 }}>
                {group.deals.map((deal) => (
                  // DealRow must be correctly configured (from previous steps)
                  <DealRow key={deal.id} deal={deal} />
                ))}
                {group.deals.length === 0 && (
                    <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'center', py: 2, fontSize: '0.8rem' }}>
                        No deals found in this stage.
                    </Typography>
                )}
              </Box>
            </Collapse>
          </Box>
        );
      })}
    </Box>
  );
};

export default DealsTable;