import React, {useState, useCallback} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from 'react-native';

function App(): React.JSX.Element {
  const [count, setCount] = useState(0);

  const increment = useCallback(() => {
    setCount(prev => prev + 1);
  }, []);

  const decrement = useCallback(() => {
    setCount(prev => prev - 1);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.banner}>
        <Text style={styles.bannerText}>⚛️ React Native Fragment</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>RN Fragment 正常运行中</Text>
        <Text style={styles.subtitle}>
          此 React Native 组件运行在一个{'\n'}
          React Fragment 内，该 Fragment 被嵌入到{'\n'}
          原生 Android Fragment (HostFragment) 中
        </Text>

        <View style={styles.card}>
          <Text style={styles.counterLabel}>计数器演示</Text>
          <Text style={styles.counterValue}>{count}</Text>

          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={[styles.button, styles.decrementButton]}
              onPress={decrement}
              activeOpacity={0.7}>
              <Text style={styles.buttonText}>− 减一</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.incrementButton]}
              onPress={increment}
              activeOpacity={0.7}>
              <Text style={styles.buttonText}>+ 加一</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.footer}>
          React Native 0.82 • Fragment 嵌入模式
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  banner: {
    backgroundColor: '#2196F3',
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  bannerText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#212121',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 14,
    color: '#757575',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 32,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    width: '100%',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 24,
  },
  counterLabel: {
    fontSize: 14,
    color: '#9E9E9E',
    marginBottom: 8,
  },
  counterValue: {
    fontSize: 48,
    fontWeight: '700',
    color: '#212121',
    marginBottom: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  button: {
    paddingHorizontal: 28,
    paddingVertical: 12,
    borderRadius: 8,
    minWidth: 120,
    alignItems: 'center',
  },
  decrementButton: {
    backgroundColor: '#FF5252',
  },
  incrementButton: {
    backgroundColor: '#4CAF50',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    fontSize: 12,
    color: '#BDBDBD',
  },
});

export default App;
