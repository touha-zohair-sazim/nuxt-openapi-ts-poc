<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import { Button } from '~/features/shared/components/ui/button';
import { cn } from '~/features/shared/utils/css';
import { useSidebar } from './utils';

const props = defineProps<{
  class?: HTMLAttributes['class'];
}>();

const { toggleSidebar } = useSidebar();
</script>

<template>
  <Button
    data-sidebar="trigger"
    data-slot="sidebar-trigger"
    variant="ghost"
    size="icon"
    :class="cn('h-7 w-7', props.class)"
    @click="toggleSidebar"
  >
    <Icon name="ph:sidebar-simple" />
    <span class="sr-only">Toggle Sidebar</span>
  </Button>
</template>
