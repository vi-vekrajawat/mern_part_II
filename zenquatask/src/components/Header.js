// src/components/Header.js
import React from 'react';
import { AppBar, Toolbar, Typography, Box, Avatar, IconButton } from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import GridViewIcon from '@mui/icons-material/GridView';

// 🚀 MODIFIED: Added hasDropdown: true to all items except 'Dashboard'
const navItems = [
    { name: 'Dashboard', active: false },
    { name: 'Roster', active: false, hasDropdown: true },
    { name: 'Communications', active: false, hasDropdown: true },
    { name: 'CRM', active: true, hasDropdown: true },
    { name: 'Contracts', active: false, hasDropdown: true },
    { name: 'Settings', active: false, hasDropdown: true },
    { name: 'More', active: false, hasDropdown: true },
];

const Header = () => {
    return (
        <AppBar
            position="static"
            color="default"
            elevation={0}
            sx={{
                bgcolor: 'white',
                height: '64px',
                borderBottom: '1px solid #e0e0e0' // Subtle bottom separator
            }}
        >
            <Toolbar sx={{ justifyContent: 'space-between', alignItems: 'center', height: '100%' }}>

                {/* Left Section: Logo (ROSTER GRID) */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', lineHeight: 1 }}>
                        <Typography
                            variant="body2"
                            sx={{ fontWeight: 'normal', color: 'text.primary', fontSize: '0.85rem', mb: '-2px' }}
                        >
                            ROSTER
                        </Typography>
                        <Typography
                            variant="body2"
                            sx={{ fontWeight: 'bold', color: '#5C6BC0', fontSize: '0.9rem' }}
                        >
                            GRID
                        </Typography>
                    </Box>
                </Box>

                {/* Center Section: Navigation with Pill Style */}
                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        bgcolor: '#f0f0f0', // Light gray background for the entire nav bar
                        borderRadius: '25px', // Rounded edges for the navigation bar
                        p: 0.5 // Padding inside the gray box
                    }}
                >
                    {navItems.map((item) => (
                        <Box
                            key={item.name}
                            sx={{
                                // Note: Using your color #2442edff for the active blue pill
                                bgcolor: item.active ? '#2442edff' : 'transparent', 
                                color: item.active ? 'white' : 'text.primary',
                                fontWeight: 'normal',
                                fontSize: '0.875rem',
                                padding: '6px 16px',
                                borderRadius: '25px',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                whiteSpace: 'nowrap'
                            }}
                        >
                            {item.name}
                            {/* Conditional rendering of the arrow based on the navItems property */}
                            {(item.hasDropdown) && <KeyboardArrowDownIcon sx={{ ml: 0.5, fontSize: 16 }} />}
                        </Box>
                    ))}
                </Box>

                {/* Right Section: Bell Icon and User Profile */}
                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        borderRadius: '20px',
                        height: '40px',
                        padding: '0 8px',
                    }}
                >

                    <IconButton size="small" sx={{ color: 'action.active' }}>
                        <NotificationsNoneIcon />
                    </IconButton>

                    <Typography variant="body2" sx={{ color: 'text.primary', mr: 0.5 }}>
                        Michael
                    </Typography>
                    <Avatar
                        sx={{ bgcolor: '#d32f2f', width: 28, height: 28, fontSize: '0.8rem' }}
                    >
                        M
                    </Avatar>
                </Box>
            </Toolbar>
        </AppBar>
    );
};

export default Header;