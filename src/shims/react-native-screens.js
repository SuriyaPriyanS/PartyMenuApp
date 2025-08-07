/**
 * This is a shim for react-native-screens to disable native components on web.
 * It exports no-op components to avoid native component errors during web bundling.
 */

import React from 'react';

const Noop = (props) => {
  return React.createElement('div', props, props.children);
};

export const enableScreens = () => {};

export const ScreenStack = Noop;
export const ScreenStackHeaderConfig = Noop;
export const ScreenStackHeaderSubview = Noop;
export const Screen = Noop;
export const NativeScreen = Noop;
export const NativeScreenContainer = Noop;
export const ScreenContainer = Noop;
export const NativeScreenNavigationContainer = Noop;

export default {
  enableScreens,
  ScreenStack,
  ScreenStackHeaderConfig,
  ScreenStackHeaderSubview,
  Screen,
  NativeScreen,
  NativeScreenContainer,
  ScreenContainer,
  NativeScreenNavigationContainer,
};
