// src/components/DealRow.js
import React from 'react';
import { Grid, Typography, IconButton, Avatar, Box } from '@mui/material';
import SquareIcon from '@mui/icons-material/Square'; 

// Function to map status to a specific border color (as previously defined)
const getStatusBorderColor = (status) => {
    switch (status) {
        case 'Negotiating':
            return '#E0B0FF'; // Light purple/pink
        case 'Kickback':
            return '#FFD580'; // Light orange/peach
        case 'Drafting':
            return '#ADD8E6'; // Light blue
        default:
            return '#E0E0E0'; 
    }
};

const DealRow = ({ deal }) => {
    const borderColor = getStatusBorderColor(deal.status);
    
    return (
        <Grid 
            container 
            sx={{ 
                py: 1, 
                borderBottom: '1px solid #eee', 
                alignItems: 'center',
                borderLeft: `4px solid ${borderColor}`, 
                pl: 1, 
                '&:hover': { backgroundColor: '#f9f9f9' } 
            }}
        >
            
            {/* 1. Client Column (5/12 width) - Must match parent headers */}
            <Grid item xs={5} sx={{ display: 'flex', alignItems: 'center' }}>
                <Avatar sx={{ bgcolor: '#FF7043', width: 20, height: 20, fontSize: '0.65rem', mr: 1 }}>
                    {deal.clientInitials}
                </Avatar>
                <Box>
                    <Typography variant="body2" sx={{ fontWeight: 'bold', fontSize: '0.8rem' }}>
                        {deal.client}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.7rem' }}>
                        {deal.assignee.split(' ')[0].toLowerCase()}
                    </Typography>
                </Box>
            </Grid>
            
            {/* 2. Deal Name Column (3/12 width) */}
            <Grid item xs={3}>
                <Typography variant="body2" sx={{ fontSize: '0.8rem' }}>
                    {deal.dealName}
                </Typography>
            </Grid>
            
            {/* 3. Deal Budget Column (2/12 width) */}
            <Grid item xs={2}>
                <Typography variant="body2" sx={{ fontSize: '0.8rem' }}>
                    ${deal.dealBudget.toLocaleString()}
                </Typography>
            </Grid>
            
            {/* 4. Assignee Column (1/12 width for Avatar) */}
            <Grid item xs={1} sx={{ display: 'flex', alignItems: 'center' }}>
                <Avatar sx={{ bgcolor: '#7986CB', width: 20, height: 20, fontSize: '0.65rem', mr: 1 }}>
                    {deal.assigneeInitials}
                </Avatar>
                {/* Full name is rendered next to the avatar for complete visibility */}
                <Typography variant="body2" sx={{ fontSize: '0.8rem' }}>
                    {deal.assignee}
                </Typography>
            </Grid>
            
            {/* 5. Actions Column (1/12 width) */}
            <Grid item xs={1} sx={{ textAlign: 'center' }}>
                <IconButton size="small" sx={{ p: 0.5 }}>
                    <SquareIcon fontSize="small" sx={{ color: '#aaa', transform: 'scale(0.8)' }} />
                </IconButton>
            </Grid>
        </Grid>
    );
};

export default DealRow;