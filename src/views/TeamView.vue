<script setup>
// import team from '@/team.json'
import TeamHeader from '@/components/Teams/TeamHeader.vue'
import TeamMembers from '@/components/Teams/TeamMembers.vue'
import { useTeamStore } from '@/stores/TeamStores.js'

let team = useTeamStore()
team.fill()
</script>

<template>
  <TeamHeader></TeamHeader>
  <div class="place-self-center flex flex-col gap-y-3">
    <TeamMembers></TeamMembers>
  </div>
</template>
