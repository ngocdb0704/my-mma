import React, { createContext, ReactNode, useReducer } from "react";

type Props = {
    children: ReactNode;
};

type User = {
    name: string;
} | null;

type Theme = 'light' | 'dark';

type State = {
    user: User;
    theme: Theme;
};

type Action =
    | { type: 'UPDATE_USER'; payload: User }
    | { type: 'TOGGLE_THEME' };

type AppContextType = {
    state: State;
    dispatch: React.Dispatch<Action>;
};

const initialState: State = {
    user: null,
    theme: 'light'
};

const appReducer = (state: State, action: Action): State => {
    switch (action.type) {
        case 'UPDATE_USER':
            return { ...state, user: action.payload };
        case 'TOGGLE_THEME':
            return { ...state, theme: state.theme === 'light' ? 'dark' : 'light' };
        default:
            return state;
    }
};

export const AppContext = createContext<AppContextType | undefined>(undefined);
export const AppProvider = ({ children }: Props) => {
    const [state, dispatch] = useReducer(appReducer, initialState);

    return (
        <AppContext.Provider value={{ state, dispatch }}>
            {children}
        </AppContext.Provider>
    )
}