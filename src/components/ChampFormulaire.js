import React, { useState } from 'react';  // Ajout de useState pour le toggle
import { View, Text, TextInput, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import couleur from '../utils/couleurs/couleurs';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const ChampFormulaire = ({
  labelChamp = 'Saisie ici',
  obligatoire = true,
  _recupererValeurChamp = () => {},
  valeurs = "",  // Valeur actuelle (passée depuis parent)
  typeClavier = 'default',
  securise = false,  // Si true, ajoute toggle pour visibilité
  largeurMax = '100%',
}) => {
  const [isVisible, setIsVisible] = useState(false);  // State pour toggle visibilité (false = masqué)

  return (
    <View style={[styles.champFormulaire, { width: largeurMax }]}>
      <Text style={{ margin: 5, color: '#0077B5' }}>{labelChamp}</Text>
      <View style={styles.containerChampInput}>
        <TextInput
          style={styles.inputChamp}
          placeholder={labelChamp}
          onChangeText={_recupererValeurChamp}
          value={valeurs}  // Affiche la valeur saisie
          keyboardType={typeClavier}
          secureTextEntry={securise && !isVisible}  // Masque seulement si securise=true et !isVisible
        />
        {obligatoire && <Text style={{ fontSize: 16, color: 'red', margin: 5 }}>*</Text>}
        {securise && (  // Ajoute l'icône toggle seulement si securise=true
          <TouchableOpacity onPress={() => setIsVisible(!isVisible)} style={styles.toggleIcon}>
            <Ionicons name={isVisible ? 'eye-off' : 'eye'} size={24} color="#0077B5" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  champFormulaire: {
    flexDirection: 'column',
    marginVertical: 10,
  },
  inputChamp: {
    flex: 1,
    height: 38,
    backgroundColor: couleur.bleuTransparentBoutton || '#0077B533',
    padding: 7,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#4CAF50',
    shadowColor: '#0077B5',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  containerChampInput: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',  // Pour positionner l'icône toggle
  },
  toggleIcon: {  // Style pour l'icône toggle
    position: 'absolute',
    right: 10,
    height: '100%',
    justifyContent: 'center',
  },
});

export default ChampFormulaire;
