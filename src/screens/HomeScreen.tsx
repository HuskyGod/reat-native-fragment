import React, {useState, useCallback} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

const ANIMALS = ['🐶 狗', '🐱 猫', '🐰 兔', '🐼 熊猫', '🦊 狐狸'];

function HomeScreen(): React.JSX.Element {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = useCallback((animal: string) => {
    setSelected(animal);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerIcon}>🏠</Text>
        <Text style={styles.headerTitle}>Home 页</Text>
        <Text style={styles.headerSubtitle}>React Native Fragment - Home Tab</Text>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentInner}>
        <Text style={styles.sectionTitle}>选择一个动物</Text>

        <View style={styles.grid}>
          {ANIMALS.map(animal => (
            <TouchableOpacity
              key={animal}
              style={[
                styles.card,
                selected === animal && styles.cardSelected,
              ]}
              onPress={() => handleSelect(animal)}
              activeOpacity={0.7}>
              <Text style={styles.cardText}>{animal}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {selected && (
          <View style={styles.resultCard}>
            <Text style={styles.resultLabel}>你选择了:</Text>
            <Text style={styles.resultValue}>{selected}</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#2196F3',
    paddingVertical: 20,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  headerIcon: {
    fontSize: 36,
    marginBottom: 8,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 4,
  },
  content: {
    flex: 1,
  },
  contentInner: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#424242',
    marginBottom: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 20,
    paddingHorizontal: 16,
    minWidth: '30%',
    flex: 1,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  cardSelected: {
    backgroundColor: '#E3F2FD',
    borderColor: '#2196F3',
    borderWidth: 2,
  },
  cardText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#424242',
  },
  resultCard: {
    marginTop: 24,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  resultLabel: {
    fontSize: 14,
    color: '#9E9E9E',
    marginBottom: 4,
  },
  resultValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2196F3',
  },
});

export default HomeScreen;
