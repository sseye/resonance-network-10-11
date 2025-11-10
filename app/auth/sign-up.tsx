import React, { useState } from 'react';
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
import { User, Mail, Lock, ArrowLeft } from 'lucide-react-native';
import tw from 'twrnc';
import { LinearGradient } from 'expo-linear-gradient';
import { Input, Button, Checkbox, GlassPanel } from '../../components/ui';
import { useAuthStore } from '../../src/stores/useAuthStore';

// Validation schema
const signUpSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
  confirmPassword: z.string(),
  agreedToTerms: z.boolean().refine((val) => val === true, {
    message: 'You must agree to the terms and privacy policy',
  }),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

type SignUpFormData = z.infer<typeof signUpSchema>;

export default function SignUpScreen() {
  const { signUp, loading } = useAuthStore();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      agreedToTerms: false,
    },
  });

  const onSubmit = async (data: SignUpFormData) => {
    const result = await signUp({
      name: data.name,
      email: data.email,
      password: data.password,
    });

    if (result.success) {
      Alert.alert(
        'Welcome to Resonance!',
        'Your account has been created. Please check your email to verify your account.',
        [
          {
            text: 'OK',
            onPress: () => router.push('/onboarding/guidelines'),
          },
        ]
      );
    } else {
      Alert.alert(
        'Sign Up Failed',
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
        colors={['rgba(236,72,153,0.3)', 'transparent']}
        style={[styles.orb, { top: -90, right: -70 }]}
      />
      <LinearGradient
        colors={['rgba(59,130,246,0.3)', 'transparent']}
        style={[styles.orb, { bottom: -50, left: -90 }]}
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
            <Text style={tw`text-xs uppercase tracking-widest text-white/60`}>
              Join Resonance
            </Text>
            <Text style={tw`text-3xl font-bold text-white mt-2`}>
              Create Account
            </Text>
            <Text style={tw`text-white/70 mt-2`}>
              Build your compatibility map and unlock guided connections tailored to introverts.
            </Text>
          </GlassPanel>

          <GlassPanel tint="dark" containerClassName="mb-6">
            <View style={tw`gap-4`}>
              <Controller
                control={control}
                name="name"
                render={({ field: { onChange, onBlur, value } }) => (
                  <Input
                    label="Full Name"
                    placeholder="John Doe"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    error={errors.name?.message}
                    autoCapitalize="words"
                    autoComplete="name"
                    leftIcon={<User size={20} color={tw.color('gray-400')} />}
                  />
                )}
              />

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
                    placeholder="Create a strong password"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    error={errors.password?.message}
                    helperText="At least 8 characters, 1 uppercase, 1 number"
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                    autoComplete="password-new"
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

              <Controller
                control={control}
                name="confirmPassword"
                render={({ field: { onChange, onBlur, value } }) => (
                  <Input
                    label="Confirm Password"
                    placeholder="Re-enter your password"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    error={errors.confirmPassword?.message}
                    secureTextEntry={!showConfirmPassword}
                    autoCapitalize="none"
                    autoComplete="password-new"
                    leftIcon={<Lock size={20} color={tw.color('gray-400')} />}
                    rightIcon={
                      <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                        <Text style={tw`text-sm text-blue-300 font-medium`}>
                          {showConfirmPassword ? 'Hide' : 'Show'}
                        </Text>
                      </TouchableOpacity>
                    }
                  />
                )}
              />

              <Controller
                control={control}
                name="agreedToTerms"
                render={({ field: { onChange, value } }) => (
                  <Checkbox
                    checked={value}
                    onChange={onChange}
                    error={errors.agreedToTerms?.message}
                    label={
                      <View style={tw`flex-row flex-wrap`}>
                        <Text style={tw`text-white/80`}>I agree to the </Text>
                        <TouchableOpacity>
                          <Text style={tw`text-blue-300 font-medium`}>Terms of Service</Text>
                        </TouchableOpacity>
                        <Text style={tw`text-white/80`}> and </Text>
                        <TouchableOpacity>
                          <Text style={tw`text-blue-300 font-medium`}>Privacy Policy</Text>
                        </TouchableOpacity>
                      </View>
                    }
                  />
                )}
              />
            </View>
          </GlassPanel>

          <Button
            onPress={handleSubmit(onSubmit)}
            loading={loading}
            disabled={loading}
            style={tw`mb-4`}
          >
            <Text style={tw`text-white font-semibold text-base`}>
              Create Account
            </Text>
          </Button>

          <View style={tw`flex-row justify-center items-center gap-1`}>
            <Text style={tw`text-white/70`}>
              Already have an account?
            </Text>
            <TouchableOpacity onPress={() => router.push('/auth/sign-in')}>
              <Text style={tw`text-blue-300 font-semibold`}>
                Sign In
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
