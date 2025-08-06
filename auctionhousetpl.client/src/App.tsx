/**
 * 設定 UI theme 資源與其他全域組態。
 */
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";
import AppRouter from "./AppRouter";

/**
 * 自訂 Theme。使用 useColorScheme() 指令切換。* 
 */
const customTheme = createTheme(
  {
    colorSchemes: { light: true, dark: true }, // 啟用 light 與 dark 模式
    cssVariables: {
      colorSchemeSelector: 'class' // 使用 class 作為色彩方案選擇器
    },
    palette: {
      primary: { main: '#BF4690' },
      secondary: { main: '#CA87B0' },
      mode: 'light',
    },
  },
);

export default function App() {
  return (
    <ThemeProvider theme={customTheme} >
      <CssBaseline />
      <AppRouter />
    </ThemeProvider>
  )
}
