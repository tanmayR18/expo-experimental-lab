import { StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  interpolate,
  useAnimatedScrollHandler,
  Extrapolation,
} from "react-native-reanimated";

const ReanimatedScreen = () => {
  const array = new Array(20).fill("#")

  const scrollY = useSharedValue(0);

  const onScroll = useAnimatedScrollHandler({
    onScroll: (e) => {
      scrollY.value = e.contentOffset.y;
    },
  });

  // Exercise 1: header shrinks from 250 to 100 as scrollY goes from 0 to 200
  const headerStyle = useAnimatedStyle(() => ({
    height: interpolate(scrollY.value, [0, 200], [250, 100], Extrapolation.CLAMP),
  }));

  // Exercise 2 (parallax): background moves up at half the content's speed
  // Exercise 3 (stretch): background scales from 1 to 1.5 as scrollY goes from 0 to -200
  const bgStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: -scrollY.value * 0.5 },
      {
        scale: interpolate(
          scrollY.value,
          [-200, 0],
          [1.5, 1],
          Extrapolation.CLAMP
        ),
      },
    ],
  }));

  return (
    <View style={{ flex: 1 }}>
      <Animated.View style={[styles.header, headerStyle]}>
        <Animated.View style={[styles.bg, bgStyle]} />
      </Animated.View>

      <Animated.ScrollView
        onScroll={onScroll}
        scrollEventThrottle={16}
        contentContainerStyle={{ paddingTop: 250 }}
      >
        {Array.from({ length: 30 }).map((_, i) => (
          <View key={i} style={styles.row} />
        ))}
      </Animated.ScrollView>
    </View>
  );
};

export default ReanimatedScreen;

const styles = StyleSheet.create({
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    overflow: 'hidden',
    backgroundColor: '#eee',
    zIndex: 1
  },
  bg: {
    height: 300,
    backgroundColor: 'tomato',
  },
  row: {
    height: 60,
    margin: 8,
    backgroundColor: 'steelblue',
    borderRadius: 8,
  },
  text: {
    fontSize: 24,
    fontWeight: "bold",
  },
  box: {
    width: 100,
    height: 100,
    backgroundColor: "tomato",
    borderRadius: 12,
    margin: 20,
  },
});
