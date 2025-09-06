import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

type Props = {
  size?: number;
  stroke?: number;
  percent: number; // 0..100
  color?: string;
  trackColor?: string;
  children?: React.ReactNode; // centered content
};

export default function CircleGauge({ size = 220, stroke = 16, percent, color = '#1F7A3A', trackColor = '#EDEFF1', children }: Props) {
  const [animated, setAnimated] = React.useState(percent);
  const prevRef = React.useRef(percent);

  React.useEffect(() => {
    const from = prevRef.current;
    const to = percent;
    const duration = 600;
    const start = Date.now();
    let raf: number;

    const step = () => {
      const t = Math.min(1, (Date.now() - start) / duration);
      const val = from + (to - from) * t;
      setAnimated(val);
      if (t < 1) raf = requestAnimationFrame(step);
    };
    step();
    prevRef.current = percent;
    return () => cancelAnimationFrame(raf);
  }, [percent]);

  const clamped = Math.max(0, Math.min(100, animated));
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;
  return (
    <View style={[styles.wrap, { width: size, height: size, borderRadius: size / 2 }]}> 
      <Svg width={size} height={size}>
        <Circle
          stroke={trackColor}
          fill="none"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={stroke}
        />
        <Circle
          stroke={color}
          fill="none"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={stroke}
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
      <View style={styles.center}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', justifyContent: 'center', backgroundColor: '#F2F4F6' },
  center: { position: 'absolute', alignItems: 'center', justifyContent: 'center' }
});
