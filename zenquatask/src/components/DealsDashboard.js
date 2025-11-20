// src/components/DealsDashboard.js
import React, { useState, useMemo } from 'react';
import { Box, Typography, Button, TextField, InputAdornment, Container, Paper, CircularProgress } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import DealsTable from './DealsTable';
import DealsListView from './DealsListView'; // 🏆 NEW: Import List View
import { pipelineData as initialPipelineData, totalPipelineRevenue } from '../data/dummyData';

const DealsDashboard = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('Pipeline'); 
  const [viewTab, setViewTab] = useState('My Deals'); 
  const [startDate, setStartDate] = useState('2025-01-01'); // Dummy start date
  const [endDate, setEndDate] = useState('2025-12-31');   // Dummy end date
  
  const isLoading = false; // Always false for now, but controls the blue spinner visibility

  // --- Filtering Logic (simplified for demonstration) ---
  const allDeals = useMemo(() => {
    return initialPipelineData.flatMap(p => p.deals);
  }, []);

  const filteredDeals = useMemo(() => {
    let deals = allDeals;
    
    // 1. Filter by Search Term (Client/Deal Name)
    if (searchTerm) {
        const lowerSearch = searchTerm.toLowerCase();
        deals = deals.filter(
            deal =>
                deal.client.toLowerCase().includes(lowerSearch) ||
                deal.dealName.toLowerCase().includes(lowerSearch)
        );
    }
    
    // 2. Filter by Date (Requires a date property on deal objects, which is missing, 
    // but the filter mechanism is set up for future use.)
    
    return deals;
  }, [searchTerm, allDeals]);
  
  // Re-group filtered deals for the Pipeline view only
  const filteredPipeline = useMemo(() => {
      let data = initialPipelineData.map(group => ({ 
          ...group, 
          // Filter the deals within the group based on the overall filtered list
          deals: filteredDeals.filter(d => d.status === group.status)
      }));
      return data;
  }, [filteredDeals]);

  const totalFilteredDeals = filteredDeals.length;
  const totalFilteredRevenue = filteredDeals.reduce((acc, deal) => acc + deal.dealBudget, 0);


  // --- Rendering ---
  return (
    <Box sx={{ 
        background: 'linear-gradient(to bottom, #eff2fb, #ffffff)', 
        minHeight: '100vh',
        pt: 2, 
    }}>
      <Container maxWidth="xl" sx={{ p: 4 }}>
        
        {/* ... (Top Welcome & Illustration Section remains the same) ... */}

        {/* Deals Dashboard Section (White Box) */}
        <Paper elevation={1} sx={{ p: 0, borderRadius: '8px', overflow: 'hidden' }}>
          
          {/* 1. Top Tabs & Blue Indicator Row */}
          <Box sx={{ display: 'flex', alignItems: 'center', borderBottom: '1px solid #eee', bgcolor: '#fff', px: 2, pt: 2 }}>
            
            {/* Tabs */}
            <Box sx={{ display: 'flex' }}>
                <Button 
                    onClick={() => setViewTab('My Deals')} 
                    // ... (Styling remains the same) ...
                >
                  My Deals
                </Button>
                <Button 
                    onClick={() => setViewTab('All Clients')} 
                    // ... (Styling remains the same) ...
                >
                  All clients
                </Button>
            </Box>

            {/* Blue Circular Indicator */}
            <Box sx={{ flexGrow: 1, position: 'relative', height: '40px' }}>
                <CircularProgress size={0} sx={{ color: '#5C6BC0', position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', opacity: isLoading ? 1 : 1 }} />
            </Box>
            
            <Button size="small" variant="text" sx={{ textTransform: 'none', color: '#d32f2f' }}>
                X Clear
            </Button>

          </Box>

          {/* 2. Filtering and Summary Bar - 🏆 CORRECTED: Date Bias Filter */}
          <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', bgcolor: '#fff' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                
                {/* Pipeline/List Tabs and Summary */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Button onClick={() => setActiveTab('Pipeline')} sx={{ color: activeTab === 'Pipeline' ? '#5C6BC0' : 'text.primary', fontWeight: activeTab === 'Pipeline' ? 'bold' : 'normal', textTransform: 'none' }}>
                        <Box component="span" sx={{ fontSize: '1.2rem', mr: 0.5 }}>▤</Box> Pipeline
                    </Button>
                    <Button onClick={() => setActiveTab('List')} sx={{ color: activeTab === 'List' ? '#5C6BC0' : 'text.primary', fontWeight: activeTab === 'List' ? 'bold' : 'normal', textTransform: 'none' }}>
                        <Box component="span" sx={{ fontSize: '1.2rem', mr: 0.5 }}>☰</Box> List
                    </Button>
                </Box>
                
                <Typography variant="body2" sx={{ fontWeight: 'bold', fontSize: '0.85rem' }}>
                    Total Deals: <span style={{ color: '#5C6BC0' }}>{totalFilteredDeals}</span> & Total Revenue in Pipeline: <span style={{ color: '#5C6BC0' }}>${totalFilteredRevenue.toLocaleString()}</span>
                </Typography>
            </Box>

            {/* Search and Date Filter Inputs */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                
                {/* Search Field */}
                <TextField
                  size="small"
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  sx={{ width: 150 }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon sx={{ color: '#aaa', fontSize: '1.2rem' }} />
                      </InputAdornment>
                    ),
                  }}
                />
                
                {/* Date Bias Filter: From Date */}
                <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.75rem' }}>
                    From:
                </Typography>
                <TextField
                    type="date"
                    size="small"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    sx={{ width: 130 }}
                    InputLabelProps={{ shrink: true }}
                />
                
                {/* Date Bias Filter: To Date */}
                <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.75rem' }}>
                    To:
                </Typography>
                <TextField
                    type="date"
                    size="small"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    sx={{ width: 130 }}
                    InputLabelProps={{ shrink: true }}
                />
                
                <Button size="small" variant="text" sx={{ textTransform: 'none', color: '#5C6BC0', fontWeight: 'bold' }}>
                    Active Deals
                </Button>
            </Box>
          </Box>
          
          {/* 3. Deals Table/Pipeline View */}
          <Box sx={{ p: 1 }}>
            {/* Conditional Rendering based on activeTab */}
            {activeTab === 'Pipeline' && (
              <DealsTable pipelineData={filteredPipeline} />
            )}
            {activeTab === 'List' && (
              <DealsListView deals={filteredDeals} />
            )}
          </Box>
          
        </Paper>
      </Container>
    </Box>
  );
};

export default DealsDashboard;