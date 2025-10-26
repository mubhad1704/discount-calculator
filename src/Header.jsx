import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';





function Header() {
    return (
        <div>
            <Box sx={{ flexGrow: 1 }}>
                <AppBar position="static" sx={{ backgroundColor: "#dda59aff" }}>
                    <Toolbar>
                        <IconButton
                            size="large"
                            edge="start"
                            color="inherit"
                            aria-label="menu"
                            sx={{ mr: 2 }}
                        >

                            <img width='50px' src="https://i.postimg.cc/3J9ZnyPw/Gemini-Generated-Image-14ig7914ig7914ig.png" alt="" />
                        </IconButton>
                        <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold', fontSize: '25px', color: 'black' }}>
                            Discount Calculator
                        </Typography>
                        
                    </Toolbar>
                </AppBar>
            </Box>
        </div>
    )
}

export default Header

