import * as ExpoImagePicker from 'expo-image-picker';
import React from 'react';
import { StyleSheet, View, TouchableOpacity, Modal, Image } from 'react-native';
import { IconButton } from 'react-native-paper';

import { Button, Text } from '@/components/atoms';
import { useAppTheme } from '@/hooks/useAppTheme';
import { spacing } from '@/theme/spacing';

type ImagePickerProps = {
  onImageSelected?: (imageUri: string) => void;
  selectedImage?: string | null;
};

type ImagePickerModalProps = {
  visible: boolean;
  onClose: () => void;
  onSelectFromGallery: () => void;
  onSelectFromCamera: () => void;
};

const ImagePickerModal = ({
  visible,
  onClose,
  onSelectFromGallery,
  onSelectFromCamera,
}: ImagePickerModalProps) => {
  const { colors } = useAppTheme();

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View
          style={[styles.modalContent, { backgroundColor: colors.surface }]}
        >
          <View style={styles.modalHeader}>
            <Text
              text="Choose Image Source"
              weight="bold"
              style={styles.modalTitle}
            />
            <IconButton
              icon="close"
              size={20}
              onPress={onClose}
              iconColor={colors.onSurface}
            />
          </View>

          <View style={styles.modalBody}>
            <TouchableOpacity
              style={[styles.optionItem, { borderBottomColor: colors.outline }]}
              onPress={onSelectFromGallery}
            >
              <Text text="Choose from Gallery" style={styles.optionText} />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.optionItem, { borderBottomColor: colors.outline }]}
              onPress={onSelectFromCamera}
            >
              <Text text="Take Photo with Camera" style={styles.optionText} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const ImagePicker = ({ onImageSelected, selectedImage }: ImagePickerProps) => {
  const { colors } = useAppTheme();
  const [modalVisible, setModalVisible] = React.useState(false);

  const handleChooseImage = () => {
    setModalVisible(true);
  };

  const handleSelectFromGallery = async () => {
    setModalVisible(false);
    // No permissions request is necessary for launching the image library
    const result = await ExpoImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled && result.assets[0]) {
      onImageSelected?.(result.assets[0].uri);
    }
  };

  const handleSelectFromCamera = async () => {
    setModalVisible(false);
    const { status } = await ExpoImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      alert('Sorry, we need camera permissions to make this work!');
      return;
    }

    const result = await ExpoImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled && result.assets[0]) {
      onImageSelected?.(result.assets[0].uri);
    }
  };

  const handleCloseModal = () => {
    setModalVisible(false);
  };

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.uploadArea,
          {
            backgroundColor: colors.surfaceVariant,
            borderColor: colors.outline,
          },
        ]}
      >
        {selectedImage ? (
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: selectedImage }}
              style={styles.selectedImage}
            />
            <Button
              tx="common.changeImage"
              mode="outlined"
              onPress={handleChooseImage}
              style={styles.changeButton}
            />
          </View>
        ) : (
          <View style={[styles.dashedBorder, { borderColor: colors.outline }]}>
            <Button
              tx="common.chooseImage"
              mode="contained"
              onPress={handleChooseImage}
            />
          </View>
        )}
      </View>

      <ImagePickerModal
        visible={modalVisible}
        onClose={handleCloseModal}
        onSelectFromGallery={handleSelectFromGallery}
        onSelectFromCamera={handleSelectFromCamera}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  uploadArea: {
    padding: spacing.lg,
    borderRadius: 8,
    height: 350,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dashedBorder: {
    borderWidth: 2,
    borderStyle: 'dashed',
    borderRadius: 8,
    padding: spacing.xl,
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageContainer: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedImage: {
    width: '100%',
    height: '80%',
    borderRadius: 8,
    marginBottom: spacing.md,
  },
  changeButton: {
    marginTop: spacing.sm,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '80%',
    borderRadius: 12,
    padding: spacing.lg,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  modalTitle: {
    fontSize: 18,
  },
  modalBody: {
    gap: spacing.sm,
  },
  optionItem: {
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
  },
  optionText: {
    fontSize: 16,
  },
});

export default ImagePicker;
