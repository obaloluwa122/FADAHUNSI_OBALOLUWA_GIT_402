import { Text, View, Button, StyleSheet } from 'react-native';
import { useState } from 'react';

export default function Index() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      
      <Text style={styles.title}>
        Hello, my name is FADAHUNSI OBALOLUWA
      </Text>

      <Text style={styles.subtitle}>
        This is my first React Native App 🚀
      </Text>

      <Text style={styles.counter}>
        You clicked {count} times
      </Text>

      <Button 
        title="Click Me"
        onPress={() => setCount(count + 1)}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f2f2f2',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
  },
  counter: {
    fontSize: 18,
    marginBottom: 10,
    color: 'blue',
  },
});