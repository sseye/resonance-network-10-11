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
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react-native';
import tw from 'twrnc';
import { LinearGradient } from 'expo-linear-gradient';
import { Input, Button, GlassPanel } from '../../components/ui';
import { supabase } from '../../src/services/supabase';

const forgotPasswordSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
});

type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPasswordScreen() {
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: '',
    },
  });

  const onSubmit = async (data: ForgotPasswordFormData) => {
    try {
      setLoading(true);

      const { error } = await supabase.auth.resetPasswordForEmail(data.email, {
        redirectTo: 'resonance://reset-password',
      });

      if (error) {
        Alert.alert('Error', error.message);
        return;
      }

      setEmailSent(true);
    } catch (error) {
      Alert.alert(
        'Error',
        error instanceof Error ? error.message : 'An error occurred'
      );
    } finally {
      setLoading(false);
    }
  };

  const Wrapper = ({ children }: { children: React.ReactNode }) => (
    <View style={styles.screen}>
      <LinearGradient
        colors={['#030712', '#050816', '#0f172a']}
        style={StyleSheet.absoluteFill}
      />
      <LinearGradient
        colors={['rgba(59,130,246,0.25)', 'transparent']}
        style={[styles.orb, { top: -80, right: -80 }]}
      />
      <LinearGradient
        colors={['rgba(16,185,129,0.25)', 'transparent']}
        style={[styles.orb, { bottom: -60, left: -80 }]}
      />
      {children}
    </View>
  );

  if (emailSent) {
    return (
      <Wrapper>
        <View style={tw`flex-1 px-6 py-12 justify-center`}>
          <GlassPanel tint="dark" containerClassName="mb-8" className="items-center">
            <View style={tw`w-20 h-20 rounded-full bg-green-400/20 border border-green-300/30 items-center justify-center mb-6`}>
              <CheckCircle size={40} color="#86efac" />
            </View>
            <Text style={tw`text-2xl font-bold text-white mb-3 text-center`}>
              Check Your Email
            </Text>
            <Text style={tw`text-base text-white/70 text-center`}>
              We sent password reset instructions to{' '}
              <Text style={tw`font-semibold text-white`}>
                {getValues('email')}
              </Text>
            </Text>
          </GlassPanel>

          <View style={tw`gap-3`}>
            <Button onPress={() => router.push('/auth/sign-in')}>
              <Text style={tw`text-white font-semibold text-base`}>
                Back to Sign In
              </Text>
            </Button>

            <Button variant="outline" onPress={() => setEmailSent(false)}>
              <Text style={tw`text-blue-300 font-semibold text-base`}>
                Try Another Email
              </Text>
            </Button>
          </View>

          <GlassPanel tint="dark" containerClassName="mt-8">
            <Text style={tw`text-sm text-white font-medium mb-2`}>
              Didn't receive the email?
            </Text>
            <Text style={tw`text-xs text-white/70`}>
              • Check your spam folder{'\n'}
              • Make sure the email address is correct{'\n'}
              • Wait a few minutes and check again
            </Text>
          </GlassPanel>
        </View>
      </Wrapper>
    );
  }

  return (
    <Wrapper>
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
              Need help?
            </Text>
            <Text style={tw`text-3xl font-bold text-white mt-2`}>
              Forgot Password
            </Text>
            <Text style={tw`text-white/70 mt-2`}>
              No worries—enter your email and we’ll send reset instructions.
            </Text>
          </GlassPanel>

          <GlassPanel tint="dark" containerClassName="mb-6">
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
          </GlassPanel>

          <Button
            onPress={handleSubmit(onSubmit)}
            loading={loading}
            disabled={loading}
            style={tw`mb-4`}
          >
            <Text style={tw`text-white font-semibold text-base`}>
              Send Reset Link
            </Text>
          </Button>

          <TouchableOpacity
            onPress={() => router.back()}
            style={tw`items-center py-3`}
          >
            <Text style={tw`text-blue-300 font-semibold`}>
              Back to Sign In
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </Wrapper>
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
