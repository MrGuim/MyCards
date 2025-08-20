import { EasingFunction } from 'react-native';
import { easeGradient as _easeGradient } from 'react-native-easing-gradient';

interface ColorStop {
  color: string;
  easing?: EasingFunction;
}

interface ColorStops {
  [location: number]: ColorStop;
}

interface GradientParams {
  colorStops: ColorStops;
  extraColorStopsPerTransition?: number;
  easing?: EasingFunction;
}

interface GradientResult {
  colors: [string, string, ...string[]];
  locations: [number, number, ...number[]];
}

export const easeGradient = (params: GradientParams): GradientResult => {
  if (Object.keys(params.colorStops).length < 2) {
    throw new Error("'colorStops' must have at least 2 entries");
  }

  return _easeGradient(params) as GradientResult;
};
