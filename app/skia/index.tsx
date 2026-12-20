import {
  Canvas,
  Fill,
  Circle,
  Group,
  Path,
  Skia,
  vec,
  Text,
  TextPath,
  Paragraph,
  matchFont,
  useFont,
  LinearGradient,
  Shadow,
  BlurMask,
  TextAlign,
} from "react-native-skia";
import {
  useSharedValue,
  useDerivedValue,
  withTiming,
} from "react-native-reanimated";
import { Platform, Pressable } from "react-native";

const SkiaScreen = () => {
  const fontFamily = Platform.select({
    ios: "Helvetica",
    default: "sans-serif",
  });

  const font = matchFont({ fontFamily, fontSize: 40, fontWeight: "bold" });

  const paragraph = (() => {
    const builder = Skia.ParagraphBuilder.Make({ textAlign: TextAlign.Center });
    builder.pushStyle({
      color: Skia.Color("#222"),
      fontSize: 26,
      fontStyle: { weight: 700 },
    });
    builder.addText("Order placed! ");
    builder.pop();
    builder.pushStyle({ color: Skia.Color("#666"), fontSize: 18 });
    builder.addText(
      "Your furniture will arrive in 3–5 days. We'll notify you when it ships.",
    );
    builder.pop();
    return builder.build();
  })();

  return (
    <Canvas style={{ width: 300, height: 300 }}>
      <Fill color="white" />
      <Paragraph paragraph={paragraph} x={20} y={80} width={260} />
    </Canvas>
  );
};

export default SkiaScreen;
