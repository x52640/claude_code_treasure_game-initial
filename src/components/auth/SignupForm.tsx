import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '../ui/form';
import { authApi } from '../../lib/api';
import { useAuth } from '../../context/AuthContext';

interface FormValues {
  username: string;
  password: string;
  confirmPassword: string;
}

interface SignupFormProps {
  onSuccess: () => void;
}

export function SignupForm({ onSuccess }: SignupFormProps) {
  const { login } = useAuth();
  const [serverError, setServerError] = useState('');
  const form = useForm<FormValues>({ defaultValues: { username: '', password: '', confirmPassword: '' } });

  const onSubmit = async (values: FormValues) => {
    setServerError('');
    try {
      const { user, token } = await authApi.signup(values.username, values.password);
      login(user, token);
      onSuccess();
    } catch (e) {
      setServerError(e instanceof Error ? e.message : 'Signup failed');
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="username"
          rules={{ required: 'Username is required', minLength: { value: 3, message: 'At least 3 characters' } }}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Username</FormLabel>
              <FormControl>
                <Input placeholder="Choose a username" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          rules={{ required: 'Password is required', minLength: { value: 6, message: 'At least 6 characters' } }}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input type="password" placeholder="Choose a password" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="confirmPassword"
          rules={{
            required: 'Please confirm your password',
            validate: (value) => value === form.getValues('password') || 'Passwords do not match',
          }}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Confirm Password</FormLabel>
              <FormControl>
                <Input type="password" placeholder="Confirm password" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        {serverError && <p className="text-sm text-red-500">{serverError}</p>}
        <Button type="submit" className="w-full bg-amber-600 hover:bg-amber-700 text-white" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? 'Creating account...' : 'Sign Up'}
        </Button>
      </form>
    </Form>
  );
}
