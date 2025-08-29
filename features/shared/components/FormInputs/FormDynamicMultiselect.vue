<script setup lang="ts">
import { useIntersectionObserver } from '@vueuse/core';
import type { RuleExpression } from 'vee-validate';
import { useField } from 'vee-validate';
import type { HTMLAttributes } from 'vue';

const props = defineProps<{
  label: string;
  name: string;
  placeholder?: string;
  description?: string;
  searchTerm: string;
  options: Array<{ label: string; value: string | number }>;
  minSearchLength?: number;
  loading?: boolean;
  class?: HTMLAttributes['class'];
  wrapperClass?: HTMLAttributes['class'];
  rules?: RuleExpression<Array<string | number>>;
}>();
const emits = defineEmits<{ 'update:searchTerm': [value: string]; listScrolled: [] }>();
const field = useField<Array<string | number>>(props.name, props.rules);
const selectedOptions = ref<typeof props.options>([]);
const unSelectedOptions = computed(() => {
  const selectedValueSet = new Set(selectedOptions.value.map((item) => item.value));
  return props.options.filter((option) => !selectedValueSet.has(option.value));
});

const target = useTemplateRef<HTMLDivElement>('target');
useIntersectionObserver(target, ([entry]) => {
  if (entry?.isIntersecting) {
    emits('listScrolled');
  }
});

const searchTermValue = computed({
  get: () => props.searchTerm,
  set: (val) => emits('update:searchTerm', val),
});

watch(
  selectedOptions,
  (newVal) => {
    field.setValue(newVal.map((item) => item.value));
  },
  { deep: true },
);

const getOptionLabel = (val: string | string[]): string => {
  if (Array.isArray(val)) {
    return val.map((v) => getOptionLabel(v)).join(', ');
  }
  const option = props.options.find(({ value }) => (typeof value === 'number' ? value === Number(val) : value === val));
  return option?.label ?? '';
};

const handleSelect = (val: (typeof props.options)[number]) => {
  selectedOptions.value.push({ ...val });
  searchTermValue.value = '';
};

const handleRemove = (val: string | number) => {
  selectedOptions.value = selectedOptions.value.filter((item) => item.value !== val);
};
const handleBackspace = () => {
  if (searchTermValue.value.length === 0) {
    selectedOptions.value = selectedOptions.value.slice(0, -1);
  }
};
</script>

<template>
  <div :class="wrapperClass">
    <UiLabel class="pb-3.5">{{ label }}</UiLabel>
    <UiCombobox class="w-full" ignore-filter>
      <div class="border-input relative flex min-h-10.5 w-full items-center rounded-sm border py-2">
        <div class="flex flex-1 flex-wrap items-center gap-2 pl-4">
          <UiBadge
            v-for="item in selectedOptions"
            :key="item.value"
            class="border-primary/60 bg-primary/10 text-foreground flex h-6.5 items-center gap-0 rounded border-[0.5px] p-0 pl-2"
          >
            {{ item.label }}
            <UiButton
              type="button"
              variant="ghost"
              class="hover:bg-primary/10 ml-auto size-6"
              @click="handleRemove(item.value)"
            >
              <Icon name="ph:x" class="size-4" />
            </UiButton>
          </UiBadge>

          <UiComboboxAnchor class="h-6.5 min-w-32 flex-1 [&>div]:h-6.5">
            <UiComboboxInput
              v-model="searchTermValue"
              class="h-6.5 px-0.5 py-0 text-base leading-none"
              :display-value="getOptionLabel"
              :placeholder
              @keydown.backspace="handleBackspace"
            />
          </UiComboboxAnchor>
        </div>
        <UiComboboxTrigger class="flex items-center justify-center px-3">
          <Icon name="ph:caret-down-fill" class="text-muted-foreground size-4" />
        </UiComboboxTrigger>
      </div>

      <UiComboboxList align="start" class="max-h-76 w-120 overflow-hidden rounded-sm" @focus-outside.prevent>
        <UiComboboxEmpty>
          <div v-if="loading" class="flex flex-col gap-2 px-6">
            <UiSkeleton v-for="i in 5" :key="i" class="h-6.5" />
          </div>
          <span v-else-if="searchTermValue.trim().length >= (minSearchLength ?? 0)" class="text-gray-400">
            No options
          </span>
          <span v-else class="text-gray-400">
            {{ minSearchLength ? `Type at least ${minSearchLength} characters to search` : 'Start typing to search' }}
          </span>
        </UiComboboxEmpty>
        <UiComboboxViewport class="max-h-84">
          <UiComboboxVirtualizer
            v-slot="{ option }"
            :options="unSelectedOptions"
            :text-content="(v) => v.label"
            :estimate-size="36"
          >
            <UiComboboxItem :value="option.value" class="w-full truncate rounded-sm" @select="handleSelect(option)">
              {{ option.label }}
            </UiComboboxItem>
          </UiComboboxVirtualizer>
          <div ref="target" class="h-1"></div>
        </UiComboboxViewport>
      </UiComboboxList>
    </UiCombobox>
    <div class="h-5 pt-2">
      <p v-if="field.errorMessage" class="text-destructive text-xs leading-none">
        {{ field.errorMessage }}
      </p>
      <p v-else-if="description" class="text-xs leading-none text-gray-100">
        {{ description }}
      </p>
    </div>
  </div>
</template>
