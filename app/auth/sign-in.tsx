import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';
import { router } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, Lock, ArrowLeft } from 'lucide-react-native';
import tw from 'twrnc';
import { LinearGradient } from 'expo-linear-gradient';
import { Input, Button, GlassPanel } from '../../components/ui';
import { useAuthStore } from '../../src/stores/useAuthStore';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Validation schema
const signInSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type SignInFormData = z.infer<typeof signInSchema>;

const LAST_EMAIL_KEY = 'resonance:last_sign_in_email';
const LAST_PASSWORD_KEY = 'resonance:last_sign_in_password';

export default function SignInScreen() {
  const { signIn, loading } = useAuthStore();
  const [showPassword, setShowPassword] = useState(false);

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<SignInFormData>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  useEffect(() => {
    let isMounted = true;

    const hydrateFromStorage = async () => {
      try {
        const [savedEmail, savedPassword] = await Promise.all([
          AsyncStorage.getItem(LAST_EMAIL_KEY),
          AsyncStorage.getItem(LAST_PASSWORD_KEY),
        ]);

        if (isMounted) {
          if (savedEmail) setValue('email', savedEmail);
          if (savedPassword) setValue('password', savedPassword);
        }
      } catch (error) {
        console.warn('Unable to load saved credentials', error);
      }
    };

    hydrateFromStorage();

    return () => {
      isMounted = false;
    };
  }, [setValue]);

  const onSubmit = async (data: SignInFormData) => {
    const result = await signIn(data);

    if (result.success) {
      try {
        await AsyncStorage.multiSet([
          [LAST_EMAIL_KEY, data.email],
          [LAST_PASSWORD_KEY, data.password],
        ]);
      } catch (error) {
        console.warn('Unable to persist credentials', error);
      }

      // Navigate to main app
      router.replace('/(tabs)');
    } else {
      Alert.alert(
        'Sign In Failed',
        result.error?.message || 'An error occurred. Please try again.'
      );
    }
  };

  return (
    <View style={styles.screen}>
      <LinearGradient
        colors={['#030712', '#050816', '#0f172a']}
        style={StyleSheet.absoluteFill}
      />
      <LinearGradient
        colors={['rgba(79,70,229,0.35)', 'transparent']}
        style={[styles.orb, { top: -80, right: -80 }]}
      />
      <LinearGradient
        colors={['rgba(6,182,212,0.25)', 'transparent']}
        style={[styles.orb, { bottom: -60, left: -70 }]}
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={tw`flex-1`}
      >
        <ScrollView
          contentContainerStyle={tw`flex-grow px-6 py-12`}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <TouchableOpacity
            onPress={() => router.back()}
            style={tw`mb-8 w-10 h-10 rounded-full bg-white/10 border border-white/20 items-center justify-center`}
            activeOpacity={0.8}
          >
            <ArrowLeft size={22} color="#ffffff" />
          </TouchableOpacity>

          <GlassPanel tint="dark" containerClassName="mb-5">
            <Text style={tw`text-sm uppercase tracking-widest text-white/60`}>
              Resonance Network
            </Text>
            <Text style={tw`text-3xl font-bold text-white mt-2`}>
              Welcome Back
            </Text>
            <Text style={tw`text-white/70 mt-2`}>
              Sign in to continue your journey. We’ll keep your answers synced securely.
            </Text>
          </GlassPanel>

          <GlassPanel tint="dark" containerClassName="mb-6">
            <View style={tw`gap-4`}>
              <Controller
                control={control}
                name="email"
                render={({ field: { onChange, onBlur, value } }) => (
                  <Input
                    label="Email"
                    placeholder="your@email.com"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    error={errors.email?.message}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoComplete="email"
                    leftIcon={<Mail size={20} color={tw.color('gray-400')} />}
                  />
                )}
              />

              <Controller
                control={control}
                name="password"
                render={({ field: { onChange, onBlur, value } }) => (
                  <Input
                    label="Password"
                    placeholder="Enter your password"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    error={errors.password?.message}
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                    autoComplete="password"
                    leftIcon={<Lock size={20} color={tw.color('gray-400')} />}
                    rightIcon={
                      <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                        <Text style={tw`text-sm text-blue-300 font-medium`}>
                          {showPassword ? 'Hide' : 'Show'}
                        </Text>
                      </TouchableOpacity>
                    }
                  />
                )}
              />

              <TouchableOpacity
                onPress={() => router.push('/auth/forgot-password')}
                style={tw`self-end`}
              >
                <Text style={tw`text-sm text-blue-300 font-medium`}>
                  Forgot Password?
                </Text>
              </TouchableOpacity>
            </View>
          </GlassPanel>

          <Button
            onPress={handleSubmit(onSubmit)}
            loading={loading}
            disabled={loading}
            style={tw`mb-4`}
          >
            <Text style={tw`text-white font-semibold text-base`}>
              Sign In
            </Text>
          </Button>

          <View style={tw`flex-row justify-center items-center gap-1`}>
            <Text style={tw`text-white/70`}>
              Don't have an account?
            </Text>
            <TouchableOpacity onPress={() => router.push('/auth/sign-up')}>
              <Text style={tw`text-blue-300 font-semibold`}>
                Sign Up
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#030712',
  },
  orb: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 130,
  },
});
