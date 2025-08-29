<script setup lang="ts">
import { CalendarDate } from '@internationalized/date';
import { format } from 'date-fns';
import type { CalendarRootProps } from 'reka-ui';
import type { RuleExpression } from 'vee-validate';
import type { HTMLAttributes } from 'vue';

const props = defineProps<{
  label: string;
  name: string;
  placeholder?: string;
  description?: string;
  class?: HTMLAttributes['class'];
  inputClass?: HTMLAttributes['class'];
  rules?: RuleExpression<unknown>;
  isDateDisabled?: CalendarRootProps['isDateDisabled'];
  numberOfMonths?: CalendarRootProps['numberOfMonths'];
}>();

function getDateObj(date: string | undefined) {
  if (!date) return undefined;
  const [year, month, day] = date.split('-');
  return new CalendarDate(Number(year), Number(month), Number(day));
}
</script>

<template>
  <UiFormField v-slot="{ componentField }" :name :rules>
    <UiFormItem class="block gap-0" :class="props.class">
      <UiFormLabel class="pb-3.5 text-gray-400">{{ label }}</UiFormLabel>
      <UiPopover>
        <UiPopoverTrigger as-child>
          <UiFormControl>
            <UiButton
              variant="outline"
              class="border-input data-[state=open]:ring-ring/50 h-10.5 w-full cursor-text rounded-sm bg-transparent px-4 font-normal transition-shadow hover:bg-transparent data-[state=open]:ring-2 md:text-base"
              :class="[
                componentField.modelValue ? '' : 'text-muted-foreground hover:text-muted-foreground',
                inputClass,
              ]"
            >
              <span>
                {{ componentField.modelValue ? format(componentField.modelValue, 'dd/MM/yyyy') : placeholder }}
              </span>
              <Icon name="ph:calendar-fill" class="text-primary-900/40 ml-auto size-5" />
            </UiButton>
            <input hidden />
          </UiFormControl>
        </UiPopoverTrigger>
        <UiPopoverContent class="w-auto p-0" align="start">
          <UiCalendar
            initial-focus
            :calendar-label="label"
            :is-date-disabled
            :number-of-months
            :model-value="getDateObj(componentField.modelValue)"
            @update:model-value="componentField.onChange($event?.toString())"
          />
        </UiPopoverContent>
      </UiPopover>
      <div class="h-5 pt-2">
        <UiFormMessage class="text-xs leading-none" />
        <UiFormDescription v-if="description" class="hidden text-xs text-gray-100 only:block">
          {{ description }}
        </UiFormDescription>
      </div>
    </UiFormItem>
  </UiFormField>
</template>
