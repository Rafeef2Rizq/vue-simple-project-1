import { defineStore } from 'pinia'

export let useTeamStore = defineStore('team', {
  state() {
    return {
      name: '',
      spots: 0,
      members: [],
    }
  },
  getters: {
    spotsRemaining(state) {
      return state.spots - state.members.length
    },
  },
  actions: {
    fill() {
      import('@/team.json').then((data) => {
        this.$state = data.default
      })
    },
    grow(spots) {
      this.spots = spots
    },
  },
})
