import React, { forwardRef } from 'react';
import {
  TextInput,
  View,
  Text,
  TextInputProps,
  ViewStyle,
} from 'react-native';
import tw from 'twrnc';

export interface TextareaProps extends TextInputProps {
  label?: string;
  error?: string;
  helperText?: string;
  containerStyle?: ViewStyle;
  rows?: number;
}

export const Textarea = forwardRef<TextInput, TextareaProps>(
  (
    {
      label,
      error,
      helperText,
      containerStyle,
      rows = 4,
      style,
      ...props
    },
    ref
  ) => {
    const hasError = Boolean(error);
    const minHeight = rows * 24; // Approximate line height

    return (
      <View style={[tw`mb-4`, containerStyle]}>
        {label && (
          <Text style={tw`text-sm font-medium text-gray-700 dark:text-gray-200 mb-2`}>
            {label}
          </Text>
        )}

        <TextInput
          ref={ref}
          multiline
          textAlignVertical="top"
          style={[
            tw`w-full px-4 py-3 rounded-lg border bg-white dark:bg-gray-800`,
            tw`text-gray-900 dark:text-gray-100`,
            hasError
              ? tw`border-red-500 focus:border-red-600`
              : tw`border-gray-300 dark:border-gray-600 focus:border-blue-500`,
            { minHeight },
            style,
          ]}
          placeholderTextColor={tw.color('gray-400')}
          {...props}
        />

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

Textarea.displayName = 'Textarea';
