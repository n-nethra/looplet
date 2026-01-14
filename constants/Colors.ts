/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

const tintColorLight = "hsl(138, 37.50%, 15.70%)";
const tintColorDark = "rgb(163, 211, 132)";  // Light soft green for dark mode

export const Colors = {
  light: {
    text: "rgb(29, 82, 29)",
    background: "rgb(211, 243, 195)",
    headerBackground: "rgb(242, 255, 230)",
    tint: tintColorLight,
    icon: "rgb(0, 129, 17)",
    tabIconDefault: "rgb(108, 163, 92)",
    tabIconSelected: tintColorLight
  },

  dark: {
  text: "rgb(224, 241, 214)",
  background: "rgb(27, 36, 26)",
  headerBackground: "rgb(42, 66, 42)",
  tint: tintColorDark,
  icon: "rgb(9, 20, 1)",
  tabIconDefault: "rgb(62, 140, 76)",
  tabIconSelected: tintColorDark
}

};
