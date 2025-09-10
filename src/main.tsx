import { createRoot } from 'react-dom/client';
import { ChakraProvider, ColorModeScript, extendTheme } from '@chakra-ui/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import App from './App';
import { mountBackground } from './background/mountBackground';
import './styles.css';

const queryClient = new QueryClient();

const theme = extendTheme({
  config: {
    initialColorMode: 'dark',
    useSystemColorMode: false,
  },
});

// 強制的に Chakra のカラーモードをダークに固定（過去の保存値を上書き）
try {
  localStorage.setItem('chakra-ui-color-mode', 'dark');
} catch {}

createRoot(document.getElementById('root')!).render(
  <QueryClientProvider client={queryClient}>
    <ChakraProvider theme={theme}>
      <ColorModeScript initialColorMode={theme.config.initialColorMode} />
      <App />
    </ChakraProvider>
  </QueryClientProvider>
);

// 背景は #bg-layer にマウント（アプリ本体と重なり順を完全分離）
mountBackground();
