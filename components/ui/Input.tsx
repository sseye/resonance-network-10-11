import React, { forwardRef } from 'react';
import {
  TextInput,
  View,
  Text,
  TextInputProps,
  ViewStyle,
} from 'react-native';
import tw from 'twrnc';

export interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  helperText?: string;
  containerStyle?: ViewStyle;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input = forwardRef<TextInput, InputProps>(
  (
    {
      label,
      error,
      helperText,
      containerStyle,
      leftIcon,
      rightIcon,
      style,
      ...props
    },
    ref
  ) => {
    const hasError = Boolean(error);

    return (
      <View style={[tw`mb-4`, containerStyle]}>
        {label && (
          <Text style={tw`text-sm font-medium text-gray-700 dark:text-gray-200 mb-2`}>
            {label}
          </Text>
        )}

        <View style={tw`relative`}>
          {leftIcon && (
            <View style={tw`absolute left-3 top-0 bottom-0 justify-center z-10`}>
              {leftIcon}
            </View>
          )}

          <TextInput
            ref={ref}
            style={[
              tw`w-full px-4 py-3 rounded-lg border bg-white dark:bg-gray-800`,
              tw`text-gray-900 dark:text-gray-100`,
              hasError
                ? tw`border-red-500 focus:border-red-600`
                : tw`border-gray-300 dark:border-gray-600 focus:border-blue-500`,
              leftIcon && tw`pl-12`,
              rightIcon && tw`pr-12`,
              style,
            ]}
            placeholderTextColor={tw.color('gray-400')}
            {...props}
          />

          {rightIcon && (
            <View style={tw`absolute right-3 top-0 bottom-0 justify-center z-10`}>
              {rightIcon}
            </View>
          )}
        </View>

        {error && (
          <Text style={tw`text-sm text-red-600 dark:text-red-400 mt-1`}>
            {error}
          </Text>
        )}

        {helperText && !error && (
          <Text style={tw`text-sm text-gray-500 dark:text-gray-400 mt-1`}>
            {helperText}
          </Text>
        )}
      </View>
    );
  }
);

Input.displayName = 'Input';
