import { NavigationProp, useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { StyleSheet } from 'react-native';

import { Button, Card, Screen, Text } from '@/components/atoms';
import { OTPInput } from '@/components/organisms';
import { useAppTheme } from '@/hooks';
import { AppStackParamList } from '@/navigators/AppNavigator';
import { spacing } from '@/theme';

const OTPScreen = () => {
  const [otpCode, setOtpCode] = useState('');
  const { colors } = useAppTheme();
  const navigation = useNavigation<NavigationProp<AppStackParamList>>();

  const handleVerifyOTP = () => {
    // navigation.navigate('TabNavigation', { screen: 'Dashboard' });
    navigation.navigate('PersonalInformation');
  };

  return (
    <Screen preset="scroll" contentContainerStyle={styles.container}>
      <Card>
        <Text tx="authScreen.welcomeBack" weight="bold" style={styles.title} />

        <Text
          tx="authScreen.otpDescription"
          txOptions={{ email: 'test@test.com' }}
          style={[styles.description, { color: colors.textTertiary }]}
          weight="normal"
        />

        <OTPInput
          value={otpCode}
          onChangeText={setOtpCode}
          cellCount={6}
          testID="otp-input"
        />

        <Button
          tx="common.continue"
          mode="contained"
          onPress={handleVerifyOTP}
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
    width: '80%',
    alignSelf: 'center',
  },
  title: {
    fontSize: 24,
    lineHeight: 32,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    paddingHorizontal: spacing.lg,
  },
});

export default OTPScreen;
