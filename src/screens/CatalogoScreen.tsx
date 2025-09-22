import React from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { DADOS_PRODUTOS } from '../data/produtos';
import type { DrawerScreenProps } from '@react-navigation/drawer';
import { DrawerParamList } from '../navigations/NavegacaoDrawer';
import { Produto } from '../navigations/NavegacaoDrawer';



type Props = DrawerScreenProps<DrawerParamList, 'Catalogo'>;

export function CatalogoScreen({ navigation }: Props) {
  
  const renderItem = ({ item }: { item: Produto }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('Detalhes', { produto: item })}
    >
      <Image source={item.imagem} style={styles.imagem}  />
      <View style={styles.info}>
        <Text style={styles.nome}>{item.nome}</Text>
        <Text style={styles.preco}>{item.preco}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList<Produto>
        data={DADOS_PRODUTOS}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={{ padding: 10 }}
      />
    </View>
  );
}
// Estilos continuam os mesmos...
const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f5f5' },
    card: { backgroundColor: 'white', marginBottom: 10, borderRadius: 8, elevation: 3, flexDirection: 'row', padding: 10, },
    imagem: { width: 80, height: 80, borderRadius: 8 },
    info: { flex: 1, marginLeft: 10, justifyContent: 'center' },
    nome: { fontSize: 16, fontWeight: 'bold' },
    preco: { fontSize: 14, color: 'green', marginTop: 5 },
});