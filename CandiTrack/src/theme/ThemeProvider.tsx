import {
    createContext,
    useContext,
    useState,
    useEffect,
    useCallback,
    useMemo,
    type PropsWithChildren,
} from 'react';

import {
    ThemeProvider as StyledThemeProvider,
} from 'styled-components';

import { theme as appTheme } from './theme';


export type ThemeMode = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';

interface ThemeContextValue {
    mode: ThemeMode;
    resolvedTheme: ResolvedTheme;
    setMode: (mode: ThemeMode) => void;
    toggleTheme: () => void;
}

const STORAGE_KEY = 'canditrack-theme';
const MEDIA_QUERY = '(prefers-color-scheme: dark)';


function getStoredMode(): ThemeMode {
    try {
        const value = localStorage.getItem(STORAGE_KEY);

        return value === 'light' || value === 'dark' || value === 'system'
            ? value
            : 'system';
    } catch {
        return 'system';
    }
}

function getSystemTheme(): ResolvedTheme {
    return window.matchMedia(MEDIA_QUERY).matches ? 'dark' : 'light';
}


const ThemeContext = createContext<ThemeContextValue | undefined>(
    undefined
);


export function ThemeProvider({ children }: PropsWithChildren) {
    const [mode, setModeState] = useState<ThemeMode>(getStoredMode);

    const [systemTheme, setSystemTheme] = useState<ResolvedTheme>(
        getSystemTheme
    );

    const resolvedTheme: ResolvedTheme =
        mode === 'system' ? systemTheme : mode;


    // Atualiza a preferência do usuário.
    const setMode = useCallback((nextMode: ThemeMode) => {
        setModeState(nextMode);

        try {
            localStorage.setItem(STORAGE_KEY, nextMode);
        } catch {
            // A aplicação continua funcionando sem persistência.
        }

        if (nextMode === 'system') {
            setSystemTheme(getSystemTheme());
        }
    }, []);


    // Acompanha alterações no tema do sistema operacional.
    useEffect(() => {
        if (mode !== 'system') return;

        const media = window.matchMedia(MEDIA_QUERY);

        const handleChange = (event: MediaQueryListEvent) => {
            setSystemTheme(event.matches ? 'dark' : 'light');
        };

        setSystemTheme(media.matches ? 'dark' : 'light');

        media.addEventListener('change', handleChange);

        return () => {
            media.removeEventListener('change', handleChange);
        };
    }, [mode]);


    // Aplica o tema no documento HTML.
    useEffect(() => {
        const root = document.documentElement;

        root.dataset.theme = resolvedTheme;
        root.style.colorScheme = resolvedTheme;
    }, [resolvedTheme]);


    // Alterna manualmente entre claro e escuro.
    const toggleTheme = useCallback(() => {
        setMode(resolvedTheme === 'dark' ? 'light' : 'dark');
    }, [resolvedTheme, setMode]);


    const contextValue = useMemo(
        () => ({
            mode,
            resolvedTheme,
            setMode,
            toggleTheme,
        }),
        [mode, resolvedTheme, setMode, toggleTheme]
    );


    return (
        <ThemeContext.Provider value={contextValue}>
            <StyledThemeProvider theme={appTheme}>
                {children}
            </StyledThemeProvider>
        </ThemeContext.Provider>
    );
}


// Hook para acessar o sistema de temas.
export function useTheme() {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error(
            'useTheme deve ser utilizado dentro de ThemeProvider.'
        );
    }

    return context;
}