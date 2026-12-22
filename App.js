import { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';

export default function App() {
  const [photo, setPhoto] = useState(null);
  const [name, setName] = useState('');

  const pickPhoto = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
    });

    if (!result.canceled) {
      setPhoto(result.assets[0].uri);
    }
  };

  const removePhoto = () => {
    Alert.alert('Прибрати фото?', 'Аватар повернеться до стандартного вигляду.', [
      { text: 'Скасувати', style: 'cancel' },
      {
        text: 'Прибрати',
        style: 'destructive',
        onPress: () => setPhoto(null),
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.circle}>
        {photo ? (
          <Image source={{ uri: photo }} style={styles.image} />
        ) : (
          <Text style={styles.placeholder}>Немає фото</Text>
        )}
      </View>

      <TextInput
        style={styles.input}
        placeholder="Введіть ваше ім'я"
        value={name}
        onChangeText={setName}
      />

      <View style={styles.buttons}>
        <TouchableOpacity style={styles.btn} onPress={pickPhoto}>
          <Text style={styles.btnText}>Вибрати фото</Text>
        </TouchableOpacity>

        {photo && (
          <TouchableOpacity style={[styles.btn, styles.removeBtn]} onPress={removePhoto}>
            <Text style={styles.removeBtnText}>Прибрати фото</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#b9c9a5',
    padding: 20,
  },
  circle: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: '#dbd9da',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    marginBottom: 20,
  },
  image: {
    width: 160,
    height: 160,
  },
  placeholder: {
    color: '#b6b2a3',
    fontSize: 16,
  },
  input: {
    width: 220,
    borderBottomWidth: 1,
    borderBottomColor: '#b3a2a2',
    textAlign: 'center',
    fontSize: 18,
    paddingVertical: 6,
    marginBottom: 24,
  },
  buttons: {
    gap: 10,
    width: 220,
  },
  btn: {
    backgroundColor: '#6f8596',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  btnText: {
    color: '#fff',
    fontSize: 16,
  },
  removeBtn: {
    backgroundColor: '#eee',
  },
  removeBtnText: {
    color: '#942f2f',
    fontSize: 16,
  },
});
