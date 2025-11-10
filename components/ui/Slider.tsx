import React, { useState } from 'react';
import {
  View,
  Text,
  ViewStyle,
  PanResponder,
  Animated,
} from 'react-native';
import tw from 'twrnc';

export interface SliderProps {
  label?: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  showValue?: boolean;
  showLabels?: boolean;
  minLabel?: string;
  maxLabel?: string;
  error?: string;
  containerStyle?: ViewStyle;
  formatValue?: (value: number) => string;
}

export const Slider: React.FC<SliderProps> = ({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  showValue = true,
  showLabels = false,
  minLabel,
  maxLabel,
  error,
  containerStyle,
  formatValue,
}) => {
  const [sliderWidth, setSliderWidth] = useState(0);
  const hasError = Boolean(error);

  const normalizedValue = Math.min(Math.max(value, min), max);
  const percentage = ((normalizedValue - min) / (max - min)) * 100;

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderGrant: (evt) => {
      updateValue(evt.nativeEvent.locationX);
    },
    onPanResponderMove: (evt) => {
      updateValue(evt.nativeEvent.locationX);
    },
  });

  const updateValue = (locationX: number) => {
    if (sliderWidth === 0) return;

    const newPercentage = Math.min(Math.max(locationX / sliderWidth, 0), 1);
    const rawValue = min + newPercentage * (max - min);
    const steppedValue = Math.round(rawValue / step) * step;
    const clampedValue = Math.min(Math.max(steppedValue, min), max);

    if (clampedValue !== value) {
      onChange(clampedValue);
    }
  };

  const displayValue = formatValue
    ? formatValue(normalizedValue)
    : normalizedValue.toString();

  return (
    <View style={[tw`mb-4`, containerStyle]}>
      {/* Header */}
      <View style={tw`flex-row justify-between items-center mb-3`}>
        {label && (
          <Text style={tw`text-sm font-medium text-gray-700 dark:text-gray-200`}>
            {label}
          </Text>
        )}

        {showValue && (
          <Text style={tw`text-sm font-semibold text-blue-600 dark:text-blue-400`}>
            {displayValue}
          </Text>
        )}
      </View>

      {/* Slider Track */}
      <View
        onLayout={(event) => {
          const { width } = event.nativeEvent.layout;
          setSliderWidth(width);
        }}
        {...panResponder.panHandlers}
        style={tw`relative h-10 justify-center`}
      >
        {/* Background Track */}
        <View
          style={[
            tw`h-2 rounded-full`,
            hasError
              ? tw`bg-red-200 dark:bg-red-900`
              : tw`bg-gray-200 dark:bg-gray-700`,
          ]}
        />

        {/* Active Track */}
        <View
          style={[
            tw`absolute h-2 rounded-full`,
            hasError
              ? tw`bg-red-500`
              : tw`bg-blue-600 dark:bg-blue-500`,
            { width: `${percentage}%` },
          ]}
        />

        {/* Thumb */}
        <View
          style={[
            tw`absolute w-5 h-5 rounded-full border-2 border-white shadow-md`,
            hasError
              ? tw`bg-red-500`
              : tw`bg-blue-600 dark:bg-blue-500`,
            {
              left: `${percentage}%`,
              marginLeft: -10, // Half of thumb width
            },
          ]}
        />
      </View>

      {/* Min/Max Labels */}
      {showLabels && (minLabel || maxLabel) && (
        <View style={tw`flex-row justify-between mt-1`}>
          <Text style={tw`text-xs text-gray-500 dark:text-gray-400`}>
            {minLabel || min}
          </Text>
          <Text style={tw`text-xs text-gray-500 dark:text-gray-400`}>
            {maxLabel || max}
          </Text>
        </View>
      )}

      {error && (
        <Text style={tw`text-sm text-red-600 dark:text-red-400 mt-2`}>
          {error}
        </Text>
      )}
    </View>
  );
};

// Alternative: Stepped Slider with visible marks
export interface SteppedSliderProps extends Omit<SliderProps, 'step' | 'showLabels'> {
  steps: number[];
  stepLabels?: string[];
}

export const SteppedSlider: React.FC<SteppedSliderProps> = ({
  label,
  value,
  onChange,
  steps,
  stepLabels,
  showValue = true,
  error,
  containerStyle,
}) => {
  const currentIndex = steps.indexOf(value);
  const validIndex = currentIndex >= 0 ? currentIndex : 0;
  const percentage = (validIndex / (steps.length - 1)) * 100;

  return (
    <View style={[tw`mb-4`, containerStyle]}>
      {/* Header */}
      <View style={tw`flex-row justify-between items-center mb-3`}>
        {label && (
          <Text style={tw`text-sm font-medium text-gray-700 dark:text-gray-200`}>
            {label}
          </Text>
        )}

        {showValue && (
          <Text style={tw`text-sm font-semibold text-blue-600 dark:text-blue-400`}>
            {stepLabels ? stepLabels[validIndex] : value}
          </Text>
        )}
      </View>

      {/* Steps */}
      <View style={tw`flex-row justify-between items-center`}>
        {steps.map((stepValue, index) => {
          const isActive = index <= validIndex;
          const isSelected = index === validIndex;

          return (
            <View key={stepValue} style={tw`flex-1 items-center`}>
              {/* Connector Line (except for last item) */}
              {index < steps.length - 1 && (
                <View
                  style={[
                    tw`absolute left-1/2 right-0 h-0.5 top-2`,
                    isActive
                      ? tw`bg-blue-600 dark:bg-blue-500`
                      : tw`bg-gray-200 dark:bg-gray-700`,
                  ]}
                />
              )}

              {/* Step Circle */}
              <View
                onTouchEnd={() => onChange(stepValue)}
                style={[
                  tw`w-4 h-4 rounded-full border-2 z-10`,
                  isSelected
                    ? tw`bg-blue-600 dark:bg-blue-500 border-blue-600 dark:border-blue-500 w-5 h-5`
                    : isActive
                    ? tw`bg-blue-600 dark:bg-blue-500 border-blue-600 dark:border-blue-500`
                    : tw`bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600`,
                ]}
              />

              {/* Step Label */}
              {stepLabels && stepLabels[index] && (
                <Text
                  style={[
                    tw`text-xs mt-2 text-center`,
                    isSelected
                      ? tw`text-gray-900 dark:text-gray-100 font-medium`
                      : tw`text-gray-500 dark:text-gray-400`,
                  ]}
                >
                  {stepLabels[index]}
                </Text>
              )}
            </View>
          );
        })}
      </View>

      {error && (
        <Text style={tw`text-sm text-red-600 dark:text-red-400 mt-2`}>
          {error}
        </Text>
      )}
    </View>
  );
};
