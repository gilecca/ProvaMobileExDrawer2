import { createDrawerNavigator } from '@react-navigation/drawer';
import { CatalogoScreen } from '../screens/CatalogoScreen';
import { DetalhesScreen } from '../screens/DetalhesScreen';
import { ImageSourcePropType } from 'react-native'; 

export type Produto = {
  id: string;
  nome: string;
  preco: string;
  imagem: ImageSourcePropType;
  detalhes: string;
}


export type DrawerParamList = {
  Catalogo: undefined;
  Detalhes: { produto: Produto };
};

const Drawer = createDrawerNavigator<DrawerParamList>();

export function NavegacaoDrawer() {
  return (
    <Drawer.Navigator>
      <Drawer.Screen name="Catalogo" component={CatalogoScreen} />
      <Drawer.Screen
        name="Detalhes"
        component={DetalhesScreen}
      />
    </Drawer.Navigator>
  );
}