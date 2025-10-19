import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Dimensions,  // Pour responsive sur tous appareils
  Platform,    // Pour adaptations plateforme (web/mobile)
} from 'react-native';

const StartupDetails = ({ route }) => {
  const { startup } = route.params || {};  // Ajout d'un fallback si route.params est undefined sur web

  if (!startup) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Aucune startup sélectionnée.</Text>
      </View>
    );
  }

  // Responsive : Détection de la taille d'écran pour mobile/tablette/ordinateur
  const { width } = Dimensions.get('window');
  const isMobile = width < 600;
  const isTablet = width >= 600 && width < 1024;
  const isDesktop = width >= 1024;

  const getDynamicStyles = () => ({
    containerWidth: isDesktop ? '70%' : isTablet ? '90%' : '100%',
    fontSizeTitle: isDesktop ? 28 : isTablet ? 24 : 22,
    padding: isDesktop ? 32 : isTablet ? 24 : 16,
    imageSize: isDesktop ? 150 : isTablet ? 120 : 100,
    startupImageHeight: isDesktop ? 400 : isTablet ? 300 : 200,
    infoFlexDirection: isDesktop ? 'row' : 'column',
  });

  const dynamicStyles = getDynamicStyles();

  const renderImage = (image) => {
    if (!image) return null;
    if (typeof image === 'string') return { uri: image };  // Simplifié pour web (URI strings)
    return image;  // Pour require() ou numbers
  };

  const handleSiteWeb = () => {
    if (startup.site_web) {
      Linking.openURL(startup.site_web).catch(err => console.error('Erreur ouverture URL:', err));  // Gestion d'erreur pour web
    }
  };

  const handleFichier = () => {
    if (startup.fichier_url) {
      Linking.openURL(startup.fichier_url).catch(err => console.error('Erreur ouverture URL:', err));
    }
  };

  return (
    <ScrollView 
      contentContainerStyle={[
        styles.container, 
        { 
          padding: dynamicStyles.padding, 
          width: dynamicStyles.containerWidth, 
          alignSelf: 'center',
          backgroundColor: '#f0f2f5',  // Fond pour test visibilité sur web
        }
      ]}
    >
      <View style={styles.header}>
        {startup.imageProfil && (
          <Image
            source={renderImage(startup.imageProfil)}
            style={[
              styles.profileImage,
              { width: dynamicStyles.imageSize, height: dynamicStyles.imageSize },
            ]}
            resizeMode="contain"
          />
        )}
        <View style={styles.headerText}>
          <Text style={[styles.title, { fontSize: dynamicStyles.fontSizeTitle }]}>{startup.nom}</Text>
          <Text style={styles.description}>{startup.description}</Text>
        </View>
      </View>

      {startup.imageStartup && (
        <Image
          source={renderImage(startup.imageStartup)}
          style={[
            styles.startupImage,
            { height: dynamicStyles.startupImageHeight },
          ]}
          resizeMode="contain"
        />
      )}

      <View style={[
        styles.infoSection,
        { flexDirection: dynamicStyles.infoFlexDirection },
      ]}>
        <View style={{ flex: isDesktop ? 1 : null, marginRight: isDesktop ? 20 : 0 }}>
          <Text style={styles.label}>Date de création :</Text>
          <Text style={styles.value}>{startup.date_creation}</Text>

          <Text style={styles.label}>Problématique :</Text>
          <Text style={styles.value}>{startup.problematique}</Text>
        </View>

        <View style={{ flex: isDesktop ? 1 : null }}>
          <Text style={styles.label}>Solution :</Text>
          <Text style={styles.value}>{startup.solution}</Text>

          <Text style={styles.label}>Site web :</Text>
          <TouchableOpacity onPress={handleSiteWeb}>
            <Text style={[styles.value, styles.link]}>{startup.site_web}</Text>
          </TouchableOpacity>

          {startup.fichier_url && (
            <>
              <Text style={styles.label}>Document :</Text>
              <TouchableOpacity onPress={handleFichier}>
                <Text style={[styles.value, styles.link]}>Voir le document</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
    </ScrollView>
  );
};

export default StartupDetails;

const styles = StyleSheet.create({
  // Styles simplifiés sans :hover pour éviter bugs web
  container: {
    paddingBottom: 30,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    color: 'red',
    fontSize: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e4e6eb',
  },
  headerText: {
    flex: 1,
    marginLeft: 16,
  },
  title: {
    fontWeight: '600',
    color: '#181818',
    marginBottom: 4,
  },
  description: {
    fontSize: 16,
    color: '#666',
  },
  profileImage: {
    borderRadius: 50,
  },
  startupImage: {
    width: '100%',
    borderRadius: 10,
    marginBottom: 20,
  },
  infoSection: {
    marginBottom: 20,
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e4e6eb',
  },
  label: {
    fontWeight: '600',
    marginTop: 10,
    color: '#333',
  },
  value: {
    fontSize: 15,
    marginTop: 4,
    color: '#666',
  },
  link: {
    color: '#0077B5',
    textDecorationLine: 'underline',
  },
});
