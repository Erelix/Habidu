import { useState } from 'react'
import { Box, Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Typography, IconButton, Avatar, Menu, MenuItem, } from '@mui/material'
import PersonIcon from '@mui/icons-material/Person'
import LogoutIcon from '@mui/icons-material/Logout'

import MenuIcon from '@mui/icons-material/Menu';
import MenuOpenIcon from '@mui/icons-material/MenuOpen';

import type { Navigation } from '../../types/navigation'

import './DashboardLayout.css'

const DRAWER_WIDTH_EXPANDED = 250
const DRAWER_WIDTH_COLLAPSED = 80

interface DashboardLayoutProps {
  children: React.ReactNode
  navigation: Navigation[]
  currentSegment: string
  onNavigate: (segment: string) => void
}

export default function DashboardLayout({
  children,
  navigation,
  currentSegment,
  onNavigate,
}: DashboardLayoutProps) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const [isCollapsed, setIsCollapsed] = useState(false)

  const drawerWidth = isCollapsed ? DRAWER_WIDTH_COLLAPSED : DRAWER_WIDTH_EXPANDED

  const handleCollapseToggle = () => {
    setIsCollapsed(!isCollapsed)
  }

  const handleProfileClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget)
  }

  const handleProfileClose = () => {
    setAnchorEl(null)
  }

  const handleLogout = () => {
    handleProfileClose()
    onNavigate('home')
  }

  const handleNavigate = (segment: string) => {
    onNavigate(segment)
  }

  const drawerContent = (
    <Box className="drawer-content">
      <Box
        className={`drawer-header ${isCollapsed ? 'collapsed' : ''}`}
        sx={{
          borderBottom: '1px solid #e0e0e0',
        }}
      >
        {!isCollapsed && (
          <>
            <Typography variant="h6" className="drawer-title">
              HabitTracker
            </Typography>
          </>
        )}
        <IconButton
          size="small"
          onClick={handleCollapseToggle}
          className={`drawer-collapse-btn ${isCollapsed ? 'collapsed' : ''}`}
        >
          {isCollapsed ? <MenuIcon /> : <MenuOpenIcon />}
        </IconButton>
      </Box>


      <List className={`drawer-nav-list ${isCollapsed ? 'collapsed' : ''}`}>
        {navigation.map((item) => {
          const isActive = currentSegment === item.segment
          return (
            <ListItem
              key={item.segment}
              className={`nav-item ${isCollapsed ? 'collapsed' : ''}`}
              disablePadding
            >
              <ListItemButton
                onClick={() => handleNavigate(item.segment)}
                title={isCollapsed ? item.title : undefined}
                className={`nav-item-button ${isActive ? 'active' : ''} ${isCollapsed ? 'collapsed' : ''}`}
                sx={{
                  borderRadius: '8px',
                  '&:hover': {
                    backgroundColor: 'rgba(25, 118, 210, 0.05)',
                  },
                }}
              >
                {item.icon && (
                  <ListItemIcon
                    className={`nav-item-icon ${isActive ? 'active' : ''} ${isCollapsed ? 'collapsed' : ''}`}
                    sx={{
                      color: isActive ? '#1976d2' : 'inherit',
                    }}
                  >
                    {item.icon}
                  </ListItemIcon>
                )}
                {!isCollapsed && (
                  <ListItemText
                    primary={item.title}
                    className={`nav-item-text ${isActive ? 'active' : ''}`}
                    slotProps={{
                      primary: {
                        sx: {
                          fontWeight: isActive ? 600 : 500,
                        },
                      },
                    }}
                  />
                )}
              </ListItemButton>
            </ListItem>
          )
        })}
      </List>


      <Box className={`drawer-user-section ${isCollapsed ? 'collapsed' : ''}`}>
        <Box
          className={`user-profile-button ${isCollapsed ? 'collapsed' : ''}`}
          onClick={handleProfileClick}
        >
          <Avatar className="user-avatar">
            U
          </Avatar>
          {!isCollapsed && (
            <Box className="user-info">
              <Typography
                variant="body2"
                className="user-name"
              >
                User
              </Typography>
              <Typography
                variant="caption"
                className="user-email"
              >
                user@example.com
              </Typography>
            </Box>
          )}
        </Box>
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleProfileClose}
          anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
          transformOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
          <MenuItem onClick={() => { handleNavigate('profile'); handleProfileClose() }}>
            <PersonIcon sx={{ mr: 1 }} />
            Profile
          </MenuItem>
          <MenuItem onClick={handleLogout}>
            <LogoutIcon sx={{ mr: 1 }} />
            Logout
          </MenuItem>
        </Menu>
      </Box>
    </Box>
  )

  return (
    <Box className="dashboard-container">
      <Box component="nav" className="dashboard-nav">
        <Drawer
          variant="permanent"
          className="desktop-drawer"
          sx={{
            display: { xs: 'none', sm: 'block' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: drawerWidth,
              backgroundColor: '#fafafa',
              borderRight: '1px solid #e0e0e0',
              transition: 'width 0.3s ease',
              position: 'fixed',
              height: '100vh',
              zIndex: 1100,
            },
          }}
          open
        >
          {drawerContent}
        </Drawer>
      </Box>

      <Box component="main" className="dashboard-main">
        <Box className="dashboard-content">
          {children}
        </Box>
      </Box>
    </Box>
  )
}
