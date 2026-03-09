<script setup>
import { useTeamStore } from '@/stores/TeamStores.js'
let team = useTeamStore()
</script>

<template>
  <footer class="mt-12 bg-gray-100 py-4 text-center">
    <h5 class="font-semibold text-lg">{{ team.members.length }} - {{ team.spots }} Member Team</h5>
  </footer>
</template>
