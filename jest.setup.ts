jest.mock(
  'react-native-safe-area-context',
  () => require('react-native-safe-area-context/jest/mock').default,
);
jest.mock('react-native-worklets', () => require('react-native-worklets/src/mock'));
// Reanimated 4.7's own Jest setup throws while it initialises, so the
// tests use a stand-in that renders plain views and settles at once.
jest.mock('react-native-reanimated', () => {
  const { View } = require('react-native');
  const chain: object = new Proxy({}, { get: () => () => chain });
  return {
    __esModule: true,
    default: { View },
    ReduceMotion: { System: 'system', Always: 'always', Never: 'never' },
    useSharedValue: (v: number) => ({ get: () => v, set: () => {} }),
    useAnimatedStyle: (fn: () => object) => fn(),
    withSpring: (v: number) => v,
    FadeIn: chain,
  };
});
