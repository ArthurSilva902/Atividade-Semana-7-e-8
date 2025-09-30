import React from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  Button,
  Modal,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useContext } from 'react';
import { AppContext } from '../models/ItemModel';
import ItemController from '../controllers/ItemController';

const ItemView: React.FC = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('ItemView must be used within an AppProvider');

  const { state } = context;
  const { items, modalVisible, form, darkMode } = state;
  const { addItem, toggleModal, updateForm, toggleTheme } = ItemController();

  const renderItem = ({ item }: { item: typeof items[0] }) => (
    <View style={[styles.item, { backgroundColor: darkMode ? '#333' : '#fff' }]}>
      <Text style={[styles.title, { color: darkMode ? '#fff' : '#000' }]}>{item.title}</Text>
      <Text style={[styles.description, { color: darkMode ? '#ccc' : '#666' }]}>{item.description}</Text>
      <Text style={[styles.breed, { color: darkMode ? '#fff' : '#007bff' }]}>Raça: {item.breed}</Text>
      <Image source={{ uri: item.imageUrl }} style={styles.image} />
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: darkMode ? '#000' : '#f5f5f5' }]}>
      <View style={styles.header}>
        <Text style={[styles.headerText, { color: darkMode ? '#fff' : '#000' }]}>
          Favoritos de Cães ({items.length})
        </Text>
        <View style={styles.themeToggle}>
          <Text style={{ color: darkMode ? '#fff' : '#000', marginRight: 10 }}>Dark Mode</Text>
          <Button title={darkMode ? 'Off' : 'On'} onPress={toggleTheme} color={darkMode ? '#ccc' : '#007bff'} />
        </View>
      </View>

      <FlatList
        data={items}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={styles.list}
      />

      <TouchableOpacity style={[styles.addButton, { backgroundColor: darkMode ? '#555' : '#007bff' }]} onPress={toggleModal}>
        <Text style={styles.addButtonText}>Adicionar Item</Text>
      </TouchableOpacity>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={toggleModal}
      >
        <View style={[styles.modalView, { backgroundColor: darkMode ? '#333' : 'white' }]}>
          <TextInput
            style={[styles.input, { color: darkMode ? '#fff' : '#000', borderColor: darkMode ? '#555' : 'gray' }]}
            placeholder={darkMode ? "Título (modo escuro)" : "Título"}
            value={form.title}
            onChangeText={(value) => updateForm('title', value)}
          />
          <TextInput
            style={[styles.input, { color: darkMode ? '#fff' : '#000', borderColor: darkMode ? '#555' : 'gray' }]}
            placeholder={darkMode ? "Descrição (modo escuro)" : "Descrição"}
            value={form.description}
            onChangeText={(value) => updateForm('description', value)}
          />
          <Button title="Adicionar (com API)" onPress={addItem} />
          <Button title="Cancelar" onPress={toggleModal} color="gray" />
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 10 },
  headerText: { fontSize: 18, fontWeight: 'bold' },
  themeToggle: { flexDirection: 'row', alignItems: 'center' },
  list: { padding: 10, flexGrow: 1 },
  item: { marginBottom: 10, padding: 10, borderRadius: 5, borderBottomWidth: 1, borderBottomColor: '#ccc' },
  title: { fontSize: 16, fontWeight: 'bold', marginBottom: 5 },
  description: { fontSize: 14, color: '#666', marginBottom: 5 },
  breed: { fontSize: 14, fontStyle: 'italic', marginBottom: 10 },
  image: { width: '100%', height: 200, resizeMode: 'contain', borderRadius: 5 },
  addButton: { position: 'absolute', bottom: 20, left: 20, right: 20, padding: 15, borderRadius: 5, alignItems: 'center' },
  addButtonText: { color: '#fff', fontSize: 16 },
  modalView: {
    margin: 20,
    marginTop: 100,
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  input: { height: 40, borderColor: 'gray', borderWidth: 1, marginBottom: 10, padding: 10, width: '80%', borderRadius: 5 },
});

export default ItemView;