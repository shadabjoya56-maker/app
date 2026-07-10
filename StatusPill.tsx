import React from 'react';
import { Text, TextStyle } from 'react-native';
import { useColors } from '@/hooks/useColors';
import { formatRupees } from '@/utils/format';

export function AmountText({
  value,
  size = 16,
  color,
  weight = '700',
  style,
}: {
  value: number;
  size?: number;
  color?: string;
  weight?: TextStyle['fontWeight'];
  style?: TextStyle;
}) {
  const colors = useColors();
  return (
    <Text
      style={[
        {
          fontFamily: 'SpaceGrotesk_700Bold',
          fontSize: size,
          color: color ?? colors.foreground,
          fontWeight: weight,
        },
        style,
      ]}
    >
      {formatRupees(value)}
    </Text>
  );
}
