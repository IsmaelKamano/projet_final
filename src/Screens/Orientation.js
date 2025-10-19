import React, { useRef, useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Dimensions,
  Platform,
  SafeAreaView,
} from 'react-native';
import Header from '../components/Header';
import { useFonts, Poppins_400Regular, Poppins_700Bold } from '@expo-google-fonts/poppins';
import ProfilAccueil from '../components/ProfilAccueil';
import NousContacterAccueil from '../components/NousContacterAccueil';
import NotificationAccueil from '../components/NotificationAccueil';
import Profilperson from '../components/Profilperson';

const domainesMetiersEntreprises = [
  {
    domaine: 'Informatique',
    logo: 'https://cdn-icons-png.flaticon.com/512/1055/1055687.png',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=60',
    metiers: [
      'Développeur logiciel',
      'Administrateur réseau',
      'Data scientist',
      'Chef de projet informatique',
    ],
    entreprises: [
      { name: 'Google', link: 'https://careers.google.com', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg' },
      { name: 'Microsoft', link: 'https://careers.microsoft.com', logo: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg' },
      { name: 'IBM', link: 'https://www.ibm.com/careers', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg' },
    ],
  },
  {
    domaine: 'Marketing',
    logo: 'https://cdn-icons-png.flaticon.com/512/3062/3062634.png',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=60',
    metiers: [
      'Chargé de communication',
      'Chef de produit',
      'Community manager',
      'Responsable marketing digital',
    ],
    entreprises: [
      { name: 'Publicis Groupe', link: 'https://www.publicisgroupe.com/en/careers', logo: 'https://upload.wikimedia.org/wikipedia/fr/thumb/3/3f/Publicis_Logo.svg/1200px-Publicis_Logo.svg.png' },
      { name: 'Havas', link: 'https://www.havasgroup.com/careers/', logo: 'https://upload.wikimedia.org/wikipedia/commons/f/f3/Havas_Group_Logo.svg' },
    ],
  },
  {
    domaine: 'Génie Civil',
    logo: 'https://cdn-icons-png.flaticon.com/512/1995/1995574.png',
    image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=800&q=60',
    metiers: [
      'Ingénieur travaux',
      'Conducteur de chantier',
      'Architecte',
      'Technicien bureau d’études',
    ],
    entreprises: [
      { name: 'Vinci', link: 'https://www.vinci.com/vinci.nsf/en/job_offers.htm', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/5a/Vinci_logo.svg' },
      { name: 'Bouygues Construction', link: 'https://www.bouygues-construction.com/en/careers', logo: 'https://upload.wikimedia.org/wikipedia/commons/6/6f/Bouygues_Construction_logo.svg' },
    ],
  },
];

export default function OrientationMetiersPage() {
  const flatListRef = useRef(null);
  const [width, setWidth] = useState(Dimensions.get('window').width);
  const isMobile = width < 600;
  const isTablet = width >= 600 && width < 1024;
  const isDesktop = width >= 1024;

  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_700Bold,
  });

  useEffect(() => {
    const updateDimensions = () => {
      setWidth(Dimensions.get('window').width);
    };
    const subscription = Dimensions.addEventListener('change', updateDimensions);
    return () => subscription?.remove();
  }, []);

  useEffect(() => {
    console.log('Fonts loaded:', fontsLoaded);
    console.log('Platform:', Platform.OS);
    console.log('Width:', width);
    console.log('Domaines loaded:', domainesMetiersEntreprises.length);
  }, [fontsLoaded, width]);

  useEffect(() => {
    if (Platform.OS === 'web' && flatListRef.current && domainesMetiersEntreprises.length > 0) {
      flatListRef.current.scrollToEnd({ animated: false });
      console.log('Scrolled to end on web');
    }
  }, []);

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ fontFamily: 'Poppins_400Regular' }}>
          Chargement des fonts... (Vérifie si @expo-google-fonts/poppins est installé)
        </Text>
      </View>
    );
  }

  const getDynamicStyles = () => ({
    fontSizeTitle: isDesktop ? 26 : isTablet ? 22 : 20,
    fontSizeSubHeader: isDesktop ? 20 : isTablet ? 18 : 16,
    fontSizeText: isDesktop ? 20 : isTablet ? 18 : 14,
    paddingHorizontal: isDesktop ? 20 : isTablet ? 15 : 10,
    cardWidth: isDesktop ? '85%' : isTablet ? '85%' : '95%',
    maxCardWidth: isDesktop ? 900 : isTablet ? 700 : 500,
    imageHeight: isDesktop ? 300 : isTablet ? 250 : 200,
    logoSize: isDesktop ? 60 : isTablet ? 50 : 40,
    buttonWidth: isDesktop ? '70%' : isTablet ? '80%' : '90%',
    buttonMinWidth: isDesktop ? 300 : isTablet ? 250 : 200,
  });

  const dynamicStyles = getDynamicStyles();

  const renderItem = ({ item }) => (
    <View style={[styles.card, { width: dynamicStyles.cardWidth, maxWidth: dynamicStyles.maxCardWidth, alignSelf: 'center' }]}>
      <View style={[styles.headerCard, { paddingHorizontal: dynamicStyles.paddingHorizontal }]}>
        <Image source={{ uri: item.logo }} style={[styles.logo, { width: dynamicStyles.logoSize, height: dynamicStyles.logoSize }]} />
        <View style={styles.domaineContainer}>
          <Text style={[styles.domaine, { fontSize: dynamicStyles.fontSizeTitle, fontFamily: 'Poppins_700Bold' }]}>{item.domaine}</Text>
          <View style={styles.underline} />
        </View>
      </View>

      <Image source={{ uri: item.image }} style={[styles.image, { height: dynamicStyles.imageHeight }]} />

      <Text style={[styles.subHeader, { fontSize: dynamicStyles.fontSizeSubHeader, fontFamily: 'Poppins_700Bold', paddingHorizontal: dynamicStyles.paddingHorizontal }]}>Métiers clés :</Text>
      {item.metiers.map((metier, i) => (
        <Text key={i} style={[styles.textItem, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_400Regular', paddingHorizontal: dynamicStyles.paddingHorizontal }]}>• {metier}</Text>
      ))}

      <Text style={[styles.subHeader, { fontSize: dynamicStyles.fontSizeSubHeader, fontFamily: 'Poppins_700Bold', paddingHorizontal: dynamicStyles.paddingHorizontal, marginTop: 18 }]}>Entreprises :</Text>

      <View style={[styles.entreprisesContainer, { paddingHorizontal: dynamicStyles.paddingHorizontal, flexWrap: 'wrap' }]}>
        {item.entreprises.map((entreprise, i) => (
          <TouchableOpacity
            key={i}
            onPress={() => Linking.openURL(entreprise.link)}
            style={[styles.button, { width: dynamicStyles.buttonWidth, minWidth: dynamicStyles.buttonMinWidth }]}
            activeOpacity={0.8}
            accessibilityLabel={`Visiter le site de ${entreprise.name}`}
          >
            <Image source={{ uri: entreprise.logo }} style={[styles.entrepriseLogo, { width: dynamicStyles.logoSize / 2, height: dynamicStyles.logoSize / 2 }]} />
            <Text style={[styles.buttonText, { fontSize: dynamicStyles.fontSizeText, fontFamily: 'Poppins_700Bold' }]}>{entreprise.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f0f2f5', marginVertical: 10, marginHorizontal: isMobile ? 10 : 0 }}>
      <View style={{
        flex: 1,
        flexDirection: isDesktop ? 'row' : 'column',
        justifyContent: 'flex-start',
        alignItems: 'stretch',
      }}>
        {isDesktop && (
          <View style={[styles.sidebar, { width: '19%', flex: 1, flexGrow: 1, alignSelf: 'stretch', height: '100%' }]}>
            <Profilperson />
            <NotificationAccueil style={{ flex: 1, flexGrow: 1, width: '100%', height: '100%' }} />
          </View>
        )}
        <View style={{ width: isDesktop ? '60%' : undefined, flex: isDesktop ? undefined : 1 }}>
          <Header utiliserBoutonCreer={false} />
          <FlatList
            ref={flatListRef}
            data={domainesMetiersEntreprises}
            renderItem={renderItem}
            keyExtractor={(item, index) => index.toString()}
            contentContainerStyle={[styles.container, { paddingHorizontal: dynamicStyles.paddingHorizontal, paddingVertical: 10 }]}
            inverted={Platform.OS === 'web'}
            key={isDesktop ? 'desktop' : isTablet ? 'tablet' : 'mobile'}
          />
        </View>
        {isDesktop && (
          <View style={[styles.sidebar, { width: '19%', flexDirection: 'column', alignSelf: 'stretch', height: '100%' }]}>
            <View style={{ flex: 0.6 }}>
              <ProfilAccueil />
            </View>
            <View style={{ flex: 0.4 }}>
              <NousContacterAccueil />
            </View>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    backgroundColor: '#f6f7f9',
    flexGrow: 1,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#e4e6eb',
    ...(Platform.OS === 'web' ? {
      transitionProperty: 'transform, shadowOpacity',
      transitionDuration: '200ms',
      transitionTimingFunction: 'ease-in-out',
      ':hover': {
        transform: [{ scale: 1.02 }],
        shadowOpacity: 0.2,
      },
    } : {}),
  },
  headerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  logo: {
    marginRight: 14,
    resizeMode: 'contain',
  },
  domaineContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  domaine: {
    fontWeight: '700',
    color: '#181818',
  },
  underline: {
    marginTop: 4,
    height: 3,
    width: 60,
    backgroundColor: '#0077B5',
    borderRadius: 2,
  },
  image: {
    width: '100%',
    borderRadius: 8,
    marginBottom: 18,
  },
  subHeader: {
    fontWeight: '600',
    color: '#0077B5',
    marginBottom: 10,
  },
  textItem: {
    color: '#666',
    marginLeft: 14,
    marginBottom: 6,
    lineHeight: 22,
  },
  entreprisesContainer: {
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f6f7f9',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 15,
    marginVertical: 8,
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: '#e4e6eb',
    ...(Platform.OS === 'web' ? {
      transitionProperty: 'backgroundColor, transform',
      transitionDuration: '200ms',
      transitionTimingFunction: 'ease-in-out',
      ':hover': {
        backgroundColor: '#e4e6eb',
        transform: [{ scale: 1.05 }],
      },
    } : {}),
  },
  buttonText: {
    marginLeft: 10,
    color: '#0077B5',
    fontWeight: '600',
  },
  entrepriseLogo: {
    resizeMode: 'contain',
    borderRadius: 4,
  },
  sidebar: {
    backgroundColor: '#f6f7f9',
    borderColor: '#e4e6eb',
    borderWidth: 1,
  },
});