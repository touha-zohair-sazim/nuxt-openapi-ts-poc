<script setup lang="ts">
import { useFilter } from 'reka-ui';
import type { RuleExpression } from 'vee-validate';
import type { HTMLAttributes } from 'vue';

const props = defineProps<{
  label: string;
  name: string;
  placeholder?: string;
  description?: string;
  multiple?: boolean;
  options: Array<{ label: string; value: string | number }>;
  class?: HTMLAttributes['class'];
  wrapperClass?: HTMLAttributes['class'];
  rules?: RuleExpression<unknown>;
}>();

const searchTerm = ref('');

const { contains } = useFilter({ sensitivity: 'base' });
const filteredOptions = computed(() => props.options.filter((p) => contains(p.label, searchTerm.value)));

const getOptionLabel = (val: string | string[]): string => {
  if (props.multiple && Array.isArray(val)) {
    return val.map((v) => getOptionLabel(v)).join(', ');
  }
  const option = props.options.find(({ value }) => (typeof value === 'number' ? value === Number(val) : value === val));
  return option?.label ?? '';
};
</script>

<template>
  <!-- eslint-disable-next-line vue/no-unused-vars -->
  <UiFormField v-slot="{ componentField }" :name :rules>
    <UiFormItem class="block gap-0" :class="wrapperClass">
      <UiFormLabel class="pb-3.5">{{ label }}</UiFormLabel>
      <UiCombobox
        class="w-full"
        ignore-filter
        :multiple
        :model-value="componentField.modelValue"
        @update:model-value="componentField.onChange"
      >
        <UiFormControl>
          <UiComboboxAnchor class="border-input h-10.5 w-full rounded-sm border">
            <div class="relative w-full items-center">
              <UiComboboxInput
                v-model="searchTerm"
                class="px-4 text-base leading-none"
                :display-value="getOptionLabel"
                :placeholder
                @blur="componentField.onBlur"
              />
              <UiComboboxTrigger class="absolute inset-y-0 end-1.5 flex h-10.5 items-center justify-center px-3">
                <Icon name="ph:caret-down-fill" class="text-muted-foreground size-4" />
              </UiComboboxTrigger>
            </div>
          </UiComboboxAnchor>
        </UiFormControl>
        <UiComboboxList align="start" class="max-h-76 w-64 overflow-hidden rounded-sm" @focus-outside.prevent>
          <UiComboboxEmpty>
            <span class="text-gray-400">No options</span>
          </UiComboboxEmpty>
          <UiComboboxViewport class="max-h-76">
            <UiComboboxVirtualizer
              v-slot="{ option }"
              :options="filteredOptions"
              :text-content="(v) => v.label"
              :estimate-size="36"
            >
              <UiComboboxItem :value="option.value" class="w-full rounded-sm">
                <span class="truncate">
                  {{ option.label }}
                </span>
                <UiComboboxItemIndicator>
                  <Icon name="ph:check" class="ml-auto size-4" />
                </UiComboboxItemIndicator>
              </UiComboboxItem>
            </UiComboboxVirtualizer>
          </UiComboboxViewport>
        </UiComboboxList>
      </UiCombobox>
      <div class="h-5 pt-2">
        <UiFormMessage class="text-xs leading-none" />
        <UiFormDescription v-if="description" class="hidden text-xs text-gray-100 only:block">
          {{ description }}
        </UiFormDescription>
      </div>
    </UiFormItem>
  </UiFormField>
</template>
