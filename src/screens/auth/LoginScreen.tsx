import React, {useCallback, useMemo, useState} from 'react';
import {KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View} from 'react-native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {Button} from '../../components/common/Button';
import {Theme} from '../../constants/theme';
import {useAppDispatch, useAppSelector} from '../../redux/hooks';
import {clearAuthError, loginUser} from '../../redux/slices/authSlice';
import {AuthStackParamList} from '../../types/navigation';
import {validateEmail, validatePassword} from '../../utils/validation';
import {fontScale, moderateScale} from '../../utils/responsive';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export const LoginScreen = ({navigation}: Props) => {
  const dispatch = useAppDispatch();
  const {loading, error} = useAppSelector(state => state.auth);

  const [email, setEmail] = useState('emma@example.com');
  const [password, setPassword] = useState('password1');
  const [touched, setTouched] = useState(false);

  const emailValid = useMemo(() => validateEmail(email), [email]);
  const passwordValid = useMemo(() => validatePassword(password), [password]);
  const formValid = emailValid && passwordValid;

  const onLogin = useCallback(async () => {
    setTouched(true);
    if (!formValid) {
      return;
    }
    await dispatch(loginUser({email, password}));
  }, [dispatch, email, formValid, password]);

  const goSignup = useCallback(() => {
    dispatch(clearAuthError());
    navigation.navigate('Signup');
  }, [dispatch, navigation]);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}>
      <Text style={styles.title}>FoodAtHome</Text>
      <Text style={styles.subtitle}>Login to continue</Text>

      <View style={styles.form}>
        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="Email"
          autoCapitalize="none"
          keyboardType="email-address"
          style={styles.input}
        />
        {touched && !emailValid ? <Text style={styles.error}>Enter a valid email.</Text> : null}

        <TextInput
          value={password}
          onChangeText={setPassword}
          placeholder="Password"
          secureTextEntry
          style={styles.input}
        />
        {touched && !passwordValid ? (
          <Text style={styles.error}>Password should be at least 6 characters.</Text>
        ) : null}

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <Button title="Login" onPress={onLogin} loading={loading} />

        <Pressable onPress={goSignup}>
          <Text style={styles.link}>No account? Signup</Text>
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
    marginTop: Theme.spacing.xxxl,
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
