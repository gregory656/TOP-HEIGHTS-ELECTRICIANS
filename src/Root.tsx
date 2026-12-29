import { useEffect } from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import { MotionConfig } from 'framer-motion';
import { useResolvedTheme } from './context/ThemeContextData';
import AppIntro from './components/AppIntro';
import App from './App';
export default function Root() {
  const theme = useResolvedTheme();
  useEffect(() => { document.getElementById('site-startup-loader')?.remove(); }, []);
  return <MuiThemeProvider theme={theme}><MotionConfig skipAnimations><CssBaseline /><App /><AppIntro /></MotionConfig></MuiThemeProvider>;
}
