import React from 'react';
import { View, Text } from 'react-native';

const Copyright = ({ nomEntreprise = "(Votre entreprise ici)", anneeEnCours = new Date().getFullYear(), espaceHaut = 20, espaceBas = 10, style }) => {
  return (
    <View style={{ alignItems: 'center', marginTop: espaceHaut, marginBottom: espaceBas }}>
      <Text style={[{ textAlign: 'center', color: '#0077B5' }, style]}>
        Copyright © {nomEntreprise} {anneeEnCours}
      </Text>
    </View>
  );
};

export default Copyright;
