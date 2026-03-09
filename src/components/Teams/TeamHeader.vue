<script setup>
import { useTeamStore } from '@/stores/TeamStores.js'
import AddMember from './AddMember.vue'
let team = useTeamStore()
</script>
<template>
  <header class="flex justify-between">
    <div>
      <AddMember></AddMember>
    </div>
    <div>
      <div class="inline-flex items-center text-3xl relative">
        <!-- <img src="/smiley.png" alt="" class="mr-2" /> -->
        <h3>{{ team.name }}</h3>
        <div
          class="bg-green-400 w-5 h-5 text-xs text-white rounded-full flex justify-center items-center absolute -right-4 -top-2"
        >
          {{ team.members.length }}
        </div>
      </div>
    </div>
  </header>
</template>
