import { useEffect, useRef, useState } from 'react';
import { Animated, Text, TextInput, TextInputProps } from 'react-native';
import { colors } from '../theme';

type Props = TextInputProps & {
  label: string;
  error?: string;
  shakeTick?: number; // increase this number to make the input shake
};

export default function AnimatedInput({ label, error, shakeTick = 0, ...rest }: Props) {
  const shake = useRef(new Animated.Value(0)).current;
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (shakeTick === 0 || !error) return;
    Animated.sequence([
      Animated.timing(shake, { toValue: 10, duration: 60, useNativeDriver: true }),
      Animated.timing(shake, { toValue: -10, duration: 60, useNativeDriver: true }),
      Animated.timing(shake, { toValue: 6, duration: 60, useNativeDriver: true }),
      Animated.timing(shake, { toValue: 0, duration: 60, useNativeDriver: true }),
    ]).start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shakeTick]);

  const borderColor = error ? colors.error : focused ? colors.primary : colors.border;

  return (
    <Animated.View style={{ transform: [{ translateX: shake }] }}>
      <Text style={{ color: colors.text, marginBottom: 6, fontWeight: '600' }}>{label}</Text>
      <TextInput
        {...rest}
        onFocus={(e) => { setFocused(true); rest.onFocus?.(e); }}
        onBlur={(e) => { setFocused(false); rest.onBlur?.(e); }}
        style={{
          borderWidth: 2, borderColor, borderRadius: 12,
          padding: 14, fontSize: 16, backgroundColor: 'white',
        }}
      />
      {error ? <Text style={{ color: colors.error, marginTop: 4 }}>{error}</Text> : null}
    </Animated.View>
  );
}