import React, { PropsWithChildren } from 'react';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Box, 
  Button, 
  Avatar, 
  IconButton, 
  Menu, 
  MenuItem,
  Stack
} from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { useAppSelector } from '../hooks/useAppSelector';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { authActions } from '../store/authSlice';

export function Layout(props: PropsWithChildren) {
  const userInfo = useAppSelector((state) => state.auth.userInfo);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    dispatch(authActions.setUserInfo(undefined));
    handleClose();
    navigate('/login');
  };

  return (
    <Stack sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="static">
        <Toolbar>
          <Typography 
            variant="h6" 
            component={Link} 
            to="/" 
            sx={{ flexGrow: 1, fontWeight: 'bold', color: 'inherit', textDecoration: 'none' }}
          >
            Post List App
          </Typography>
          
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            {userInfo ? (
              <>
                <Typography variant="body2" sx={{ mr: 2, display: { xs: 'none', sm: 'block' } }}>
                  Halo, {userInfo.name}
                </Typography>
                <IconButton onClick={handleMenu} color="inherit">
                  <Avatar sx={{ width: 32, height: 32, bgcolor: 'secondary.main' }}>
                    {userInfo.name.charAt(0).toUpperCase()}
                  </Avatar>
                </IconButton>
                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleClose}
                >
                  <MenuItem onClick={handleClose}>Profil</MenuItem>
                  <MenuItem onClick={handleLogout}>Logout</MenuItem>
                </Menu>
              </>
            ) : (
              <Button color="inherit" component={Link} to="/login">
                Login
              </Button>
            )}
          </Box>
        </Toolbar>
      </AppBar>
      <Box sx={{ flexGrow: 1, py: 4 }}>
        {props.children}
      </Box>
      <Box component="footer" sx={{ py: 3, textAlign: 'center', bgcolor: 'white', borderTop: '1px solid #ddd' }}>
        <Typography variant="caption" color="text.secondary">
          1121026 - Peter &copy; 2026
        </Typography>
      </Box>
    </Stack>
  );
}
