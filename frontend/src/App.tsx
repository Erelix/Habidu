import { useState } from 'react'
import { Box, CssBaseline } from '@mui/material'
import HomeFilledIcon from '@mui/icons-material/HomeFilled';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter'
import StarIcon from '@mui/icons-material/Star'
import PersonIcon from '@mui/icons-material/Person'
import GroupIcon from '@mui/icons-material/Group';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import LeaderboardIcon from '@mui/icons-material/Leaderboard';

import DashboardLayout from './components/layout/DashboardLayout'
import { HomePage, HabitsPage, GoalsPage, ProfilePage, FriendsPage, CalendarPage, AchievementsPage, LeaderboardPage } from './pages/ExportPages'
import type { Navigation } from './types/navigation'

const NAVIGATION: Navigation[] = [
  {
    segment: 'home',
    title: 'Home',
    icon: <HomeFilledIcon />,
  },
  {
    segment: 'habits',
    title: 'Habits',
    icon: <FitnessCenterIcon />,
  },
  {
    segment: 'goals',
    title: 'Goals',
    icon: <StarIcon />,
  },
  {
    segment: 'profile',
    title: 'Profile',
    icon: <PersonIcon />,
  },
  {
    segment: 'friends',
    title: 'Friends',
    icon: <GroupIcon />,
  },
  {
    segment: 'calendar',
    title: 'Calendar',
    icon: <CalendarMonthIcon />,
  },
  {
    segment: 'achievements',
    title: 'Achievements',
    icon: <EmojiEventsIcon />,
  },
  {
    segment: 'leaderboard',
    title: 'Leaderboard',
    icon: <LeaderboardIcon />,
  },
]

function PageContent({ segment }: { segment: string }) {
  switch (segment) {
    case 'home':
      return <HomePage />
    case 'habits':
      return <HabitsPage />
    case 'goals':
      return <GoalsPage />
    case 'profile':
      return <ProfilePage />
    case 'friends':
      return <FriendsPage />
    case 'calendar':
      return <CalendarPage />
    case 'achievements':
      return <AchievementsPage />
    case 'leaderboard':
      return <LeaderboardPage />
    default:
      return <HomePage />
  }
}

export default function App() {
  const [currentSegment, setCurrentSegment] = useState('home')

  return (
      <Box sx={{ display: 'flex' }}>
        <CssBaseline />
        <DashboardLayout
          navigation={NAVIGATION}
          currentSegment={currentSegment}
          onNavigate={setCurrentSegment}
        >
          <PageContent segment={currentSegment} />
        </DashboardLayout>
      </Box>
  )
}
