import React, {useCallback, useMemo, useState} from 'react';
import {KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View} from 'react-native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {Button} from '../../components/common/Button';
import {Theme} from '../../constants/theme';
import {useAppDispatch, useAppSelector} from '../../redux/hooks';
import {clearAuthError, signupUser} from '../../redux/slices/authSlice';
import {AuthStackParamList} from '../../types/navigation';
import {validateEmail, validateName, validatePassword, validatePhone} from '../../utils/validation';
import {fontScale, moderateScale} from '../../utils/responsive';

type Props = NativeStackScreenProps<AuthStackParamList, 'Signup'>;

export const SignupScreen = ({navigation}: Props) => {
  const dispatch = useAppDispatch();
  const {loading, error} = useAppSelector(state => state.auth);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [touched, setTouched] = useState(false);

  const validations = useMemo(
    () => ({
      name: validateName(name),
      email: validateEmail(email),
      phone: validatePhone(phone),
      password: validatePassword(password),
    }),
    [email, name, password, phone],
  );

  const formValid = validations.name && validations.email && validations.phone && validations.password;

  const onSignup = useCallback(async () => {
    setTouched(true);
    if (!formValid) {
      return;
    }

    await dispatch(signupUser({name, email, phone, password}));
  }, [dispatch, email, formValid, name, password, phone]);

  const onBack = useCallback(() => {
    dispatch(clearAuthError());
    navigation.goBack();
  }, [dispatch, navigation]);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}>
      <Text style={styles.title}>Create Account</Text>
      <Text style={styles.subtitle}>Start ordering daily groceries</Text>

      <View style={styles.form}>
        <TextInput value={name} onChangeText={setName} placeholder="Name" style={styles.input} />
        {touched && !validations.name ? <Text style={styles.error}>Name is too short.</Text> : null}

        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="Email"
          autoCapitalize="none"
          keyboardType="email-address"
          style={styles.input}
        />
        {touched && !validations.email ? <Text style={styles.error}>Enter a valid email.</Text> : null}

        <TextInput
          value={phone}
          onChangeText={setPhone}
          placeholder="Phone"
          keyboardType="phone-pad"
          maxLength={10}
          style={styles.input}
        />
        {touched && !validations.phone ? <Text style={styles.error}>Enter 10-digit phone number.</Text> : null}

        <TextInput
          value={password}
          onChangeText={setPassword}
          placeholder="Password"
          secureTextEntry
          style={styles.input}
        />
        {touched && !validations.password ? (
          <Text style={styles.error}>Password should be at least 6 characters.</Text>
        ) : null}

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <Button title="Create Account" onPress={onSignup} loading={loading} />

        <Pressable onPress={onBack}>
          <Text style={styles.link}>Already have an account? Login</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: Theme.colors.background,
    padding: Theme.spacing.xl,
  },
  title: {
    fontSize: fontScale(Theme.typography.h1),
    fontWeight: '800',
    color: Theme.colors.primary,
  },
  subtitle: {
    marginTop: Theme.spacing.xs,
    color: Theme.colors.textSecondary,
  },
  form: {
    marginTop: Theme.spacing.xl,
  },
  input: {
    height: moderateScale(48),
    borderWidth: 1,
    borderColor: Theme.colors.border,
    borderRadius: Theme.radius.md,
    paddingHorizontal: Theme.spacing.md,
    backgroundColor: Theme.colors.surface,
    marginBottom: Theme.spacing.sm,
    color: Theme.colors.textPrimary,
  },
  error: {
    color: Theme.colors.danger,
    marginBottom: Theme.spacing.sm,
    fontSize: Theme.typography.small,
  },
  link: {
    textAlign: 'center',
    color: Theme.colors.primary,
    marginTop: Theme.spacing.sm,
    fontWeight: '600',
  },
});
