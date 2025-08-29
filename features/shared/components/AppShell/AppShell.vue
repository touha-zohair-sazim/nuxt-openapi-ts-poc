<script lang="ts" setup>
import { navItems } from './AppShell.helpers';
</script>

<template>
  <UiSidebarProvider
    :style="{
      '--sidebar-width': '19.125rem',
    }"
  >
    <AppSidebar :nav-items="navItems" />
    <UiScrollArea class="max-h-screen w-full">
      <slot />
    </UiScrollArea>
  </UiSidebarProvider>
</template>
