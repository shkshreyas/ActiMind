import { Animated, Easing } from 'react-native';

export const createSpringAnimation = (
  animatedValue: Animated.Value,
  toValue: number,
  config?: Partial<Animated.SpringAnimationConfig>
): Animated.CompositeAnimation => {
  return Animated.spring(animatedValue, {
    toValue,
    useNativeDriver: true,
    tension: 300,
    friction: 8,
    ...config,
  });
};

export const createTimingAnimation = (
  animatedValue: Animated.Value,
  toValue: number,
  duration: number = 300,
  easing?: (value: number) => number
): Animated.CompositeAnimation => {
  return Animated.timing(animatedValue, {
    toValue,
    duration,
    easing: easing || Easing.out(Easing.cubic),
    useNativeDriver: true,
  });
};

export const createPulseAnimation = (
  animatedValue: Animated.Value,
  minScale: number = 1,
  maxScale: number = 1.1,
  duration: number = 1000
): Animated.CompositeAnimation => {
  return Animated.loop(
    Animated.sequence([
      Animated.timing(animatedValue, {
        toValue: maxScale,
        duration: duration / 2,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(animatedValue, {
        toValue: minScale,
        duration: duration / 2,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }),
    ])
  );
};

export const createSlideInAnimation = (
  animatedValue: Animated.Value,
  fromValue: number = -100,
  toValue: number = 0,
  duration: number = 500
): Animated.CompositeAnimation => {
  animatedValue.setValue(fromValue);
  return Animated.timing(animatedValue, {
    toValue,
    duration,
    easing: Easing.out(Easing.cubic),
    useNativeDriver: true,
  });
};

export const createFadeAnimation = (
  animatedValue: Animated.Value,
  fromValue: number = 0,
  toValue: number = 1,
  duration: number = 300
): Animated.CompositeAnimation => {
  animatedValue.setValue(fromValue);
  return Animated.timing(animatedValue, {
    toValue,
    duration,
    easing: Easing.out(Easing.ease),
    useNativeDriver: true,
  });
};

export const createSequenceAnimation = (
  animations: Animated.CompositeAnimation[]
): Animated.CompositeAnimation => {
  return Animated.sequence(animations);
};

export const createParallelAnimation = (
  animations: Animated.CompositeAnimation[]
): Animated.CompositeAnimation => {
  return Animated.parallel(animations);
};

export const createStaggerAnimation = (
  animatedValues: Animated.Value[],
  toValue: number,
  staggerTime: number = 100,
  duration: number = 300
): Animated.CompositeAnimation => {
  return Animated.stagger(
    staggerTime,
    animatedValues.map((value) =>
      Animated.timing(value, {
        toValue,
        duration,
        useNativeDriver: true,
      })
    )
  );
};