import { useContext } from 'react';
import { AppContext } from '../models/ItemModel';
import { Alert } from 'react-native';

const ItemController = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('ItemController must be used within an AppProvider');

  const { state, dispatch } = context;

  const addItem = async () => {
    if (!state.form.title || !state.form.description) {
      Alert.alert('Erro', 'Preencha título e descrição!');
      return;
    }

    try {
      const response = await fetch('https://dog.ceo/api/breeds/image/random');
      const data = await response.json();
      if (data.status === 'success') {
        const imageUrl = data.message;
        const breedPath = imageUrl.split('/')[4];
        const breed = breedPath
          .replace(/-/g, ' ')
          .split(' ')
          .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(' ');

        dispatch({
          type: 'ADD_ITEM',
          payload: { title: state.form.title, description: state.form.description, breed, imageUrl },
        });
      } else {
        throw new Error('Falha na API');
      }
    } catch (error) {
      Alert.alert('Erro', 'Falha ao buscar imagem. Tente novamente.');
    }
  };

  const toggleModal = () => dispatch({ type: 'TOGGLE_MODAL' });
  const updateForm = (field: keyof typeof state.form, value: string) =>
    dispatch({ type: 'UPDATE_FORM', field, value });
  const toggleTheme = () => dispatch({ type: 'TOGGLE_THEME' });

  return { addItem, toggleModal, updateForm, toggleTheme };
};

export default ItemController;