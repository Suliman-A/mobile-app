import { yupResolver } from '@hookform/resolvers/yup';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { StyleSheet } from 'react-native';
import * as yup from 'yup';

import { Button, Card, Screen, Text } from '@/components/atoms';
import { RoundedField } from '@/components/atoms/RoundedField/RoundedField';
import { AppStackParamList } from '@/navigators/AppNavigator';
import { spacing } from '@/theme';

const SettingsSchema = yup.object().shape({
  pinCode: yup
    .string()
    .required('PIN code is required')
    .matches(/^\d{6}$/, 'PIN code must be exactly 6 digits')
    .min(6, 'PIN code must be exactly 6 digits')
    .max(6, 'PIN code must be exactly 6 digits'),
  contactPerson: yup.string().required('Contact person is required'),
});

type FormData = yup.InferType<typeof SettingsSchema>;

const SettingsScreen = () => {
  const [isLoading, setIsLoading] = useState(false);
  const navigation = useNavigation<NavigationProp<AppStackParamList>>();

  const { control, handleSubmit } = useForm<FormData>({
    defaultValues: {
      pinCode: '',
      contactPerson: '',
    },
    resolver: yupResolver(SettingsSchema),
  });

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    try {
      // Handle form submission here
      console.log('Form data:', data);
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      navigation.navigate('OTP');
    } catch (error) {
      console.error('Error saving settings:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Screen preset="scroll" contentContainerStyle={styles.container}>
      <Card style={styles.card}>
        <Text text="Branch Details Setup" weight="bold" style={styles.title} />

        <RoundedField.Text
          control={control}
          name="pinCode"
          labelTx="settings.pinCode"
          placeholderTx="settings.enterPinCode"
          secureText
          hideButton
        />

        <RoundedField.Text
          control={control}
          name="contactPerson"
          labelTx="settings.contactPerson"
          placeholderTx="settings.enterContactPerson"
        />

        <Button
          tx="common.save"
          mode="contained"
          onPress={handleSubmit(onSubmit)}
          loading={isLoading}
          style={styles.button}
        />
      </Card>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.lg,
    justifyContent: 'center',
  },
  card: {
    width: '100%',
    alignSelf: 'center',
  },
  title: {
    fontSize: 20,
    lineHeight: 28,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  button: {
    marginTop: spacing.md,
  },
});

export default SettingsScreen;
