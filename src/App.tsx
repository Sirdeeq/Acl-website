import { AppRoutes } from './routes'
import { ThemeProvider } from './hooks/useTheme'
import { ServerReadinessProvider } from '@/context/ServerReadinessContext'

export default function App() {
  return (
    <ThemeProvider>
      <ServerReadinessProvider>
        <AppRoutes />
      </ServerReadinessProvider>
    </ThemeProvider>
  )
}
