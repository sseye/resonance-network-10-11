import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import { Camera, MapPin, User } from 'lucide-react-native';
import tw from 'twrnc';
import { Input, Button } from '../../components/ui';
import { useAuthStore } from '../../src/stores/useAuthStore';

const profileSetupSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  location_name: z.string().optional(),
});

type ProfileSetupFormData = z.infer<typeof profileSetupSchema>;

export default function ProfileSetupScreen() {
  const { profile, updateProfile, loading } = useAuthStore();
  const [photo, setPhoto] = useState<string | null>(profile?.photo_url || null);
  const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(
    profile?.location || null
  );

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ProfileSetupFormData>({
    resolver: zodResolver(profileSetupSchema),
    defaultValues: {
      name: profile?.name || '',
      location_name: profile?.location_name || '',
    },
  });

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== 'granted') {
      Alert.alert(
        'Permission Required',
        'We need camera roll permissions to let you choose a photo.'
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setPhoto(result.assets[0].uri);
    }
  };

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();

    if (status !== 'granted') {
      Alert.alert(
        'Permission Required',
        'We need camera permissions to let you take a photo.'
      );
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setPhoto(result.assets[0].uri);
    }
  };

  const requestLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== 'granted') {
      Alert.alert(
        'Permission Required',
        'We need location permissions to help you find nearby matches.'
      );
      return;
    }

    try {
      const currentLocation = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      setLocation({
        latitude: currentLocation.coords.latitude,
        longitude: currentLocation.coords.longitude,
      });

      // Reverse geocode to get location name
      const geocode = await Location.reverseGeocodeAsync({
        latitude: currentLocation.coords.latitude,
        longitude: currentLocation.coords.longitude,
      });

      if (geocode[0]) {
        const locationName = `${geocode[0].city || geocode[0].subregion}, ${
          geocode[0].region || geocode[0].country
        }`;
        setValue('location_name', locationName);
      }
    } catch (error) {
      Alert.alert('Error', 'Unable to get your location. Please try again.');
    }
  };

  const onSubmit = async (data: ProfileSetupFormData) => {
    const result = await updateProfile({
      name: data.name,
      photo_url: photo || undefined,
      location: location || undefined,
      location_name: data.location_name || undefined,
    });

    if (result.success) {
      // Navigate to assessments
      router.push('/(tabs)');
    } else {
      Alert.alert(
        'Update Failed',
        result.error?.message || 'Failed to update profile. Please try again.'
      );
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={tw`flex-1 bg-white dark:bg-gray-900`}
    >
      <ScrollView
        contentContainerStyle={tw`flex-grow px-6 py-12`}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={tw`mb-8`}>
          <Text style={tw`text-3xl font-bold text-gray-900 dark:text-white mb-2`}>
            Complete Your Profile
          </Text>
          <Text style={tw`text-base text-gray-600 dark:text-gray-400`}>
            Add a photo and location to help others recognize you
          </Text>
        </View>

        {/* Photo Upload */}
        <View style={tw`items-center mb-8`}>
          <TouchableOpacity
            onPress={() =>
              Alert.alert('Add Photo', 'Choose an option', [
                { text: 'Take Photo', onPress: takePhoto },
                { text: 'Choose from Library', onPress: pickImage },
                { text: 'Cancel', style: 'cancel' },
              ])
            }
            style={tw`relative`}
          >
            <View
              style={tw`w-32 h-32 rounded-full bg-gray-100 dark:bg-gray-800 items-center justify-center overflow-hidden border-4 border-white dark:border-gray-700 shadow-lg`}
            >
              {photo ? (
                <Image
                  source={{ uri: photo }}
                  style={tw`w-full h-full`}
                  resizeMode="cover"
                />
              ) : (
                <User size={48} color={tw.color('gray-400')} />
              )}
            </View>

            <View
              style={tw`absolute bottom-0 right-0 w-10 h-10 bg-blue-600 rounded-full items-center justify-center border-4 border-white dark:border-gray-900`}
            >
              <Camera size={20} color={tw.color('white')} />
            </View>
          </TouchableOpacity>

          <Text style={tw`text-sm text-gray-500 dark:text-gray-400 mt-3`}>
            Tap to add a profile photo
          </Text>
        </View>

        {/* Form */}
        <View style={tw`gap-4 mb-6`}>
          <Controller
            control={control}
            name="name"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Display Name"
                placeholder="How should others see your name?"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errors.name?.message}
                autoCapitalize="words"
              />
            )}
          />

          <View>
            <Text style={tw`text-sm font-medium text-gray-700 dark:text-gray-200 mb-2`}>
              Location (Optional)
            </Text>

            <TouchableOpacity
              onPress={requestLocation}
              style={[
                tw`w-full px-4 py-3 rounded-lg border bg-white dark:bg-gray-800 flex-row items-center gap-3`,
                location
                  ? tw`border-green-500`
                  : tw`border-gray-300 dark:border-gray-600`,
              ]}
            >
              <MapPin
                size={20}
                color={
                  location
                    ? tw.color('green-600')
                    : tw.color('gray-400')
                }
              />
              <Text
                style={[
                  tw`flex-1`,
                  location
                    ? tw`text-gray-900 dark:text-gray-100`
                    : tw`text-gray-400`,
                ]}
              >
                {location
                  ? 'Location added'
                  : 'Tap to add your location'}
              </Text>
            </TouchableOpacity>

            {location && (
              <Controller
                control={control}
                name="location_name"
                render={({ field: { value } }) => (
                  <Text style={tw`text-sm text-gray-600 dark:text-gray-400 mt-2`}>
                    {value || 'Location detected'}
                  </Text>
                )}
              />
            )}

            <Text style={tw`text-xs text-gray-500 dark:text-gray-400 mt-2`}>
              Your exact location is never shared. Only approximate distance to matches.
            </Text>
          </View>
        </View>

        {/* Info Card */}
        <View style={tw`bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 mb-6`}>
          <Text style={tw`text-sm text-blue-900 dark:text-blue-100`}>
            💡 You can update these details anytime from your profile settings
          </Text>
        </View>

        {/* Submit Button */}
        <View style={tw`gap-3`}>
          <Button
            onPress={handleSubmit(onSubmit)}
            loading={loading}
            disabled={loading}
          >
            <Text style={tw`text-white font-semibold text-base`}>
              Complete Setup
            </Text>
          </Button>

          <Button
            variant="ghost"
            onPress={() => router.push('/(tabs)')}
          >
            <Text style={tw`text-gray-600 dark:text-gray-400 font-semibold text-base`}>
              Skip for Now
            </Text>
          </Button>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
