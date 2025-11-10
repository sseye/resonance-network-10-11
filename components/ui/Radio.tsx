import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';
import tw from 'twrnc';

export interface RadioOption {
  label: string;
  value: string | number;
  description?: string;
}

export interface RadioGroupProps {
  label?: string;
  options: RadioOption[];
  value?: string | number;
  onChange: (value: string | number) => void;
  error?: string;
  containerStyle?: ViewStyle;
  direction?: 'vertical' | 'horizontal';
}

export const RadioGroup: React.FC<RadioGroupProps> = ({
  label,
  options,
  value,
  onChange,
  error,
  containerStyle,
  direction = 'vertical',
}) => {
  const hasError = Boolean(error);

  return (
    <View style={[tw`mb-4`, containerStyle]}>
      {label && (
        <Text style={tw`text-sm font-medium text-gray-700 dark:text-gray-200 mb-3`}>
          {label}
        </Text>
      )}

      <View
        style={[
          direction === 'horizontal'
            ? tw`flex-row flex-wrap gap-3`
            : tw`flex-col gap-2`,
        ]}
      >
        {options.map((option) => (
          <RadioItem
            key={option.value}
            option={option}
            selected={value === option.value}
            onSelect={() => onChange(option.value)}
            direction={direction}
          />
        ))}
      </View>

      {error && (
        <Text style={tw`text-sm text-red-600 dark:text-red-400 mt-2`}>
          {error}
        </Text>
      )}
    </View>
  );
};

interface RadioItemProps {
  option: RadioOption;
  selected: boolean;
  onSelect: () => void;
  direction: 'vertical' | 'horizontal';
}

const RadioItem: React.FC<RadioItemProps> = ({
  option,
  selected,
  onSelect,
  direction,
}) => {
  return (
    <TouchableOpacity
      onPress={onSelect}
      style={[
        tw`flex-row items-start`,
        direction === 'horizontal' && tw`flex-1 min-w-32`,
      ]}
      activeOpacity={0.7}
    >
      <View
        style={[
          tw`w-5 h-5 rounded-full border-2 items-center justify-center mr-3 mt-0.5`,
          selected
            ? tw`border-blue-600 dark:border-blue-400`
            : tw`border-gray-300 dark:border-gray-600`,
        ]}
      >
        {selected && (
          <View
            style={tw`w-2.5 h-2.5 rounded-full bg-blue-600 dark:bg-blue-400`}
          />
        )}
      </View>

      <View style={tw`flex-1`}>
        <Text
          style={[
            tw`text-base`,
            selected
              ? tw`text-gray-900 dark:text-gray-100 font-medium`
              : tw`text-gray-700 dark:text-gray-300`,
          ]}
        >
          {option.label}
        </Text>

        {option.description && (
          <Text style={tw`text-sm text-gray-500 dark:text-gray-400 mt-1`}>
            {option.description}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
};
