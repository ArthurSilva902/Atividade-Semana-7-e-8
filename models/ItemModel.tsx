import React, { createContext, useReducer, ReactNode } from 'react';

interface Form {
  title: string;
  description: string;
}

interface Item {
  title: string;
  description: string;
  breed: string;
  imageUrl: string;
}

interface State {
  items: Item[];
  modalVisible: boolean;
  form: Form;
  darkMode: boolean;
}

type Action =
  | { type: 'TOGGLE_MODAL' }
  | { type: 'UPDATE_FORM'; field: keyof Form; value: string }
  | { type: 'ADD_ITEM'; payload: Item }
  | { type: 'TOGGLE_THEME' };

const initialState: State = {
  items: [],
  modalVisible: false,
  form: { title: '', description: '' },
  darkMode: false,
};

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'TOGGLE_MODAL':
      return { ...state, modalVisible: !state.modalVisible };
    case 'UPDATE_FORM':
      return { ...state, form: { ...state.form, [action.field]: action.value } };
    case 'ADD_ITEM':
      return {
        ...state,
        items: [...state.items, action.payload],
        form: { title: '', description: '' },
        modalVisible: false,
      };
    case 'TOGGLE_THEME':
      return { ...state, darkMode: !state.darkMode };
    default:
      return state;
  }
};

const AppContext = createContext<{
  state: State;
  dispatch: React.Dispatch<Action>;
} | undefined>(undefined);

const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>;
};

export { AppContext, AppProvider };