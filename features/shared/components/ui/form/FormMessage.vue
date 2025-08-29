<script lang="ts" setup>
import { ErrorMessage } from 'vee-validate';
import { type HTMLAttributes, toValue } from 'vue';
import { cn } from '~/features/shared/utils/css';
import { useFormField } from './useFormField';

const props = defineProps<{
  class?: HTMLAttributes['class'];
}>();

const { name, formMessageId } = useFormField();
</script>

<template>
  <ErrorMessage :id="formMessageId" v-slot="{ message }" data-slot="form-message" :name="toValue(name)">
    <p :class="cn('text-destructive-foreground text-sm', props.class)">
      <Icon name="ph:warning-fill" class="inline size-3 mr-1 fill-destructive" />
      {{ message }}
    </p>
  </ErrorMessage>
</template>
