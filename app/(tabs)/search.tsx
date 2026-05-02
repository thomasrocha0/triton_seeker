import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

// useState is a React hook that lets a component "remember" a value between renders.
// Here we use it to track what the user has typed and what was last submitted.
export default function SearchScreen() {
  const [query, setQuery] = useState('');
  const [submitted, setSubmitted] = useState('');

  function handleSubmit() {
    // Trim whitespace so empty/blank submissions are ignored
    if (query.trim() === '') return;
    setSubmitted(query.trim());
  }

  return (
    // View is the basic layout container — like a <div> on the web
    <View style={styles.container}>
      <View style={styles.row}>
        <Text style={styles.label}>Search</Text>

        {/* TextInput is the React Native equivalent of <input type="text">.
            - value + onChangeText together make it a "controlled input":
              the component owns the value and updates it on every keystroke.
            - onSubmitEditing fires when the user presses Return/Enter on the keyboard. */}
        <TextInput
          style={styles.input}
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={handleSubmit}
          placeholder="Type something..."
          // returnKeyType changes the label on the keyboard's return key
          returnKeyType="search"
          // Clears the field with a small X button on iOS
          clearButtonMode="while-editing"
        />

        {/* Pressable is the recommended tap/click handler in React Native.
            It replaces the older TouchableOpacity.
            The style prop accepts a function so you can change appearance when pressed. */}
        <Pressable
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
          onPress={handleSubmit}
        >
          <Text style={styles.buttonText}>Submit</Text>
        </Pressable>
      </View>

      {/* Only render the result line if something has been submitted.
          The && operator is the standard React pattern for conditional rendering. */}
      {submitted !== '' && (
        <Text style={styles.result}>You searched for: {submitted}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  label: {
    fontFamily: 'Raleway-Variable',
    fontSize: 22,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#0a7ea4',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  // Applied on top of `button` while the user's finger/cursor is down
  buttonPressed: {
    opacity: 0.75,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  result: {
    marginTop: 20,
    fontSize: 15,
    color: '#444',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
});
