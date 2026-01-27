import React, { useState } from 'react';
import { 
  View, 
  Text, 
  Button, 
  StyleSheet, 
  Alert, 
  SafeAreaView,
  StatusBar 
} from 'react-native';

const App = () => {
  const [count, setCount] = useState(0);

  const handlePress = () => {
    const newCount = count + 1;
    setCount(newCount);
    Alert.alert('Ça marche !', `Tu as cliqué ${newCount} fois 🎯`);
  };

  console.log('📱 App affichée, compteur:', count);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      
      <View style={styles.container}>
        <Text style={styles.title}>SecureControlMobile</Text>
        <Text style={styles.subtitle}>Version JavaScript</Text>
        
        <View style={styles.card}>
          <Text style={styles.count}>Compteur: {count}</Text>
          
          <Button
            title={`CLIQUE ICI (${count})`}
            onPress={handlePress}
            color="#FF3B30"
          />
          
          <Text style={styles.tip}>
            Si ce bouton fonctionne, React Native est opérationnel ! ✅
          </Text>
        </View>
        
        <View style={styles.debugBox}>
          <Text style={styles.debugText}>Fichier: App.js</Text>
          <Text style={styles.debugText}>Platform: Android</Text>
          <Text style={styles.debugText}>Status: En test</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#1C1C1E',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    color: '#8E8E93',
    marginBottom: 50,
  },
  card: {
    backgroundColor: 'white',
    padding: 30,
    borderRadius: 20,
    width: '100%',
    maxWidth: 350,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
  },
  count: {
    fontSize: 32,
    fontWeight: '700',
    color: '#FF3B30',
    marginBottom: 30,
  },
  tip: {
    marginTop: 30,
    fontSize: 16,
    color: '#C7C7CC',
    fontStyle: 'italic',
    textAlign: 'center',
  },
  debugBox: {
    marginTop: 50,
    padding: 15,
    backgroundColor: '#E5E5EA',
    borderRadius: 10,
    width: '100%',
    maxWidth: 350,
  },
  debugText: {
    fontSize: 14,
    color: '#48484A',
    marginVertical: 2,
  },
});

export default App;