import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';
import { Check } from 'lucide-react-native';
import tw from 'twrnc';

export interface CheckboxProps {
  label?: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  error?: string;
  containerStyle?: ViewStyle;
  disabled?: boolean;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  label,
  description,
  checked,
  onChange,
  error,
  containerStyle,
  disabled = false,
}) => {
  const hasError = Boolean(error);

  return (
    <View style={[tw`mb-4`, containerStyle]}>
      <TouchableOpacity
        onPress={() => !disabled && onChange(!checked)}
        style={tw`flex-row items-start`}
        activeOpacity={0.7}
        disabled={disabled}
      >
        <View
          style={[
            tw`w-5 h-5 rounded border-2 items-center justify-center mr-3 mt-0.5`,
            checked
              ? tw`bg-blue-600 dark:bg-blue-500 border-blue-600 dark:border-blue-500`
              : hasError
              ? tw`border-red-500`
              : tw`border-gray-300 dark:border-gray-600`,
            disabled && tw`opacity-50`,
          ]}
        >
          {checked && (
            <Check
              size={14}
              color={tw.color('white')}
              strokeWidth={3}
            />
          )}
        </View>

        <View style={tw`flex-1`}>
          {label && (
            <Text
              style={[
                tw`text-base text-gray-900 dark:text-gray-100`,
                disabled && tw`opacity-50`,
              ]}
            >
              {label}
            </Text>
          )}

          {description && (
            <Text
              style={[
                tw`text-sm text-gray-500 dark:text-gray-400 mt-1`,
                disabled && tw`opacity-50`,
              ]}
            >
              {description}
            </Text>
          )}
        </View>
      </TouchableOpacity>

      {error && (
        <Text style={tw`text-sm text-red-600 dark:text-red-400 mt-2 ml-8`}>
          {error}
        </Text>
      )}
    </View>
  );
};

export interface CheckboxGroupOption {
  label: string;
  value: string | number;
  description?: string;
}

export interface CheckboxGroupProps {
  label?: string;
  options: CheckboxGroupOption[];
  value: (string | number)[];
  onChange: (value: (string | number)[]) => void;
  error?: string;
  containerStyle?: ViewStyle;
  max?: number; // Maximum number of selections
}

export const CheckboxGroup: React.FC<CheckboxGroupProps> = ({
  label,
  options,
  value,
  onChange,
  error,
  containerStyle,
  max,
}) => {
  const handleToggle = (optionValue: string | number) => {
    const isSelected = value.includes(optionValue);

    if (isSelected) {
      onChange(value.filter((v) => v !== optionValue));
    } else {
      if (max && value.length >= max) {
        // If max is set and reached, don't add more
        return;
      }
      onChange([...value, optionValue]);
    }
  };

  return (
    <View style={[tw`mb-4`, containerStyle]}>
      {label && (
        <Text style={tw`text-sm font-medium text-gray-700 dark:text-gray-200 mb-3`}>
          {label}
          {max && (
            <Text style={tw`text-gray-500 dark:text-gray-400 font-normal`}>
              {' '}
              (Select up to {max})
            </Text>
          )}
        </Text>
      )}

      <View style={tw`flex-col gap-2`}>
        {options.map((option) => {
          const isSelected = value.includes(option.value);
          const isDisabled =
            !isSelected && max !== undefined && value.length >= max;

          return (
            <Checkbox
              key={option.value}
              label={option.label}
              description={option.description}
              checked={isSelected}
              onChange={() => handleToggle(option.value)}
              disabled={isDisabled}
            />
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
