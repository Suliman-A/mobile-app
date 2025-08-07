import React from 'react';
import { StyleSheet, View } from 'react-native';

import { Text } from '@/components/atoms';
import { Button } from '@/components/atoms';
import { ImagePicker } from '@/components/atoms';
import { Screen } from '@/components/atoms/Screen';
import { spacing } from '@/theme/spacing';

const Signature = () => {
  const [isLoading, setIsLoading] = React.useState(false);
  const [selectedImage, setSelectedImage] = React.useState<string | null>(null);

  const handleImageSelected = (imageUri: string) => {
    setSelectedImage(imageUri);
    console.log('Selected image:', imageUri);
  };

  const handleNext = async () => {
    if (!selectedImage) {
      // Show error or alert that image is required
      console.log('Please select an image first');
      return;
    }

    setIsLoading(true);
    try {
      console.log('Processing signature image:', selectedImage);
      // Handle form submission
      await new Promise((resolve) => setTimeout(resolve, 1000));
    } catch (error) {
      console.error('Error processing signature:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Screen preset="scroll" contentContainerStyle={styles.container}>
      <View style={styles.content}>
        <Text text="Signature" weight="bold" style={styles.header} />

        <Text
          text="Please upload an image of your specimen signature. Use black ink on white paper or white background, and make sure your photo is clear and well-lit."
          style={styles.instructions}
        />

        <ImagePicker
          onImageSelected={handleImageSelected}
          selectedImage={selectedImage}
        />

        <Button
          tx="common.next"
          mode="contained"
          onPress={handleNext}
          loading={isLoading}
          style={styles.button}
          disabled={!selectedImage}
        />
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: spacing.xl,
    paddingTop: spacing.xxxl,
    flexGrow: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  header: {
    textAlign: 'center',
    marginBottom: spacing.sm,
    fontSize: 24,
  },
  instructions: {
    textAlign: 'center',
    marginBottom: spacing.xxl,
    lineHeight: 20,
    fontSize: 19,
  },
  button: {
    marginTop: spacing.xl,
  },
});

export default Signature;
