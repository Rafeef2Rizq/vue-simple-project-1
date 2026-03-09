<script setup>
import Modal from '@/components/Modal.vue'
import TeamFooter from '@/components/Teams/TeamFooter.vue'
import { useTeamStore } from '@/stores/TeamStores.js'
let team = useTeamStore()

import { ref } from 'vue'

const showModal = ref(false)
</script>
<template>
  <button
    class="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded disabled:bg-gray-400"
    :disabled="!team.spotsRemaining"
    @click="showModal = true"
  >
    Add Member ({{ team.spotsRemaining }} Spots Left)
  </button>

  <TeamFooter />
  <teleport to="body">
    <Modal :show="showModal" @close="showModal = false">
      <template #header>Override the header</template>
      <template #content>
        <form action="">
          <div class="flex flex-col gap-y-3">
            <input type="text" placeholder="Enter something..." />
            <button
              type="submit"
              class="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded"
            >
              Submit
            </button>
          </div>
        </form>
      </template>
    </Modal>
  </teleport>
</template>
