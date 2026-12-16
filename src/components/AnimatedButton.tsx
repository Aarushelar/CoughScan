import { useRef } from 'react';
import { ActivityIndicator, Animated, Pressable, Text } from 'react-native';
import { colors } from '../theme';

type Props = {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: 'solid' | 'outline';
};

export default function AnimatedButton({
  title, onPress, loading = false, disabled = false, variant = 'solid',
}: Props) {
  const scale = useRef(new Animated.Value(1)).current;
  const animateTo = (value: number) =>
    Animated.spring(scale, { toValue: value, useNativeDriver: true }).start();
  const solid = variant === 'solid';
  const off = disabled || loading;

  return (
    <Pressable
      disabled={off}
      onPress={onPress}
      onPressIn={() => animateTo(0.94)}
      onPressOut={() => animateTo(1)}
    >
      <Animated.View
        style={{
          transform: [{ scale }],
          backgroundColor: solid ? colors.primary : 'transparent',
          borderWidth: 2,
          borderColor: colors.primary,
          opacity: off ? 0.6 : 1,
          padding: 16,
          borderRadius: 14,
          alignItems: 'center',
        }}
      >
        {loading ? (
          <ActivityIndicator color={solid ? 'white' : colors.primary} />
        ) : (
          <Text style={{ color: solid ? 'white' : colors.primary, fontSize: 18, fontWeight: '600' }}>
            {title}
          </Text>
        )}
      </Animated.View>
    </Pressable>
  );
}