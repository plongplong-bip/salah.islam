import React, { useEffect, useState } from 'react';
import { Text } from 'react-native';
import { getCountdownText } from '../utils/time';

interface Props {
  targetTime: string;
  color: string;
}

export const CountdownTimer = ({ targetTime, color }: Props) => {
  const [countdown, setCountdown] = useState(getCountdownText(targetTime));

  useEffect(() => {
    const id = setInterval(() => {
      setCountdown(getCountdownText(targetTime));
    }, 1000);

    return () => clearInterval(id);
  }, [targetTime]);

  return <Text style={{ fontSize: 22, fontWeight: '700', color }}>{countdown}</Text>;
};
