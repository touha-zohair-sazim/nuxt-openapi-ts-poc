<script lang="ts" setup>
import { useForm } from 'vee-validate';
import { toast } from 'vue-sonner';
import { loginFormSchema } from './LoginForm.helpers';

const form = useForm({
  validationSchema: loginFormSchema,
  initialValues: {
    email: '',
    password: '',
  },
});
const { mutate: login, isPending } = useLoginMutation();
const onSubmit = form.handleSubmit((values) =>
  login(values, {
    onSuccess: () => {
      navigateTo(PAGE_URLS.HOME);
      toast.success('Login successful');
    },
    onError: (error) => {
      toast.error(error.message);
    },
  }),
);
</script>

<template>
  <UiCard class="gap-0 px-8 pt-8 pb-10">
    <UiCardHeader>
      <UiCardTitle class="pb-6 text-center text-2xl leading-none font-bold">Welcome to Dashboard!</UiCardTitle>
    </UiCardHeader>
    <form @submit="onSubmit">
      <UiCardContent class="space-y-6 px-0 pt-10">
        <FormTextfield label="Email" name="email" type="email" placeholder="Enter your email" />
        <FormTextfield label="Password" name="password" type="password" placeholder="Enter your password" />
      </UiCardContent>
      <UiCardFooter class="px-0 pt-10">
        <UiButton size="2xl" class="h-15 w-full gap-2.5" :disabled="isPending">
          {{ isPending ? 'Logging in...' : 'Login' }}
          <Icon v-show="!isPending" name="custom:arrow-right" class="size-6" />
        </UiButton>
      </UiCardFooter>
    </form>
  </UiCard>
</template>
