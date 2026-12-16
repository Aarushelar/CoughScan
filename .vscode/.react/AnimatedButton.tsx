import { useRef } from 'react';
import { Animated, Pressable, Text } from 'react-native';

type Props = {
  title: string;
  onPress: () => void;
};

export default function AnimatedButton({ title, onPress }: Props) {
  const scale = useRef(new Animated.Value(1)).current;

  const animateTo = (value: number) => {
    Animated.spring(scale, {
      toValue: value,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => animateTo(0.94)}
      onPressOut={() => animateTo(1)}
    >
      <Animated.View
        style={{
          transform: [{ scale }],
          backgroundColor: '#0F766E',
          padding: 16,
          borderRadius: 14,
          alignItems: 'center',
        }}
      >
        <Text style={{ color: 'white', fontSize: 18, fontWeight: '600' }}>
          {title}
        </Text>
      </Animated.View>
    </Pressable>
  );
}