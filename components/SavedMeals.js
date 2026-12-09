app.component('SavedMeals', {
  props: {
    savedMeals: { type: Array, required: true }
  },
  emits: ['delete-meal', 'edit-meal', 'reuse-meal'],

  computed: {
    groups() {
      const groups = []
      this.savedMeals.forEach(meal => {
        let label = 'Tidligere'
        if (meal.date) {
          const d = new Date(meal.date)
          const weekday = d.toLocaleDateString('da-DK', { weekday: 'long' })
          label = weekday.charAt(0).toUpperCase() + weekday.slice(1) +
                  ' ' + d.getDate() + '-' + (d.getMonth() + 1)
        }
        let group = groups.find(g => g.label === label)
        if (!group) {
          group = { label: label, meals: [] }
          groups.push(group)
        }
        group.meals.push(meal)
      })
      return groups
    }
  },

  methods: {
    totals(meal) {
    return (meal.mealItems || []).reduce((s, i) => ({
        kcal: s.kcal + Number(i.kcal),
        protein: s.protein + Number(i.protein),
        carbs: s.carbs + Number(i.carbs),
        fat: s.fat + Number(i.fat)
      }), {
        kcal: 0,
        protein: 0,
        carbs: 0,
        fat: 0
      })
    }
  },

  template: /*html*/ `
  <div class="hist-panel">
    <h4 class="hist-title">Måltid/Historik</h4>

    <p v-if="!savedMeals.length" class="text-center text-muted">Ingen gemte måltider endnu</p>

    <div v-for="group in groups" :key="group.label" class="hist-day-box">
      <h3 class="hist-day">{{ group.label }}</h3>

      <template v-for="(meal, i) in group.meals" :key="meal.id">
        <div class="hist-meal">

          <div class="hist-name-col">
            <div class="hist-name">{{ meal.name }}</div>
            <div class="hist-actions">
            <button class="btn-reuse" @click="$emit('reuse-meal', meal.id)">Brug igen</button>
            <div class="hist-actions-row">
            <button class="btn-edit" @click="$emit('edit-meal', meal.id)">Rediger</button>
            <button class="btn-delete" @click="$emit('delete-meal', meal.id)">Slet</button>
            </div>
          </div>
        </div>

          <div class="hist-card">
            <h6>Ingredienser</h6>
            <div class="hist-row" v-for="(item, n) in meal.mealItems" :key="item.id">
              <span>{{ item.name }}</span>
              <span>{{ Number(item.grams).toFixed(0) }}g</span>
            </div>
          </div>

<div class="hist-card">
  <h6>Næringsinformation</h6>
  <div class="hist-row">
    <span>Kalorier</span>
    <span>{{ totals(meal).kcal.toFixed(0) }}</span>
  </div>
  <div class="hist-row">
    <span>Protein</span>
    <span>{{ totals(meal).protein.toFixed(1) }}g</span>
  </div>
  <div class="hist-row">
    <span>Kulhydrat</span>
    <span>{{ totals(meal).carbs.toFixed(1) }}g</span>
  </div>
  <div class="hist-row">
    <span>Fedt</span>
    <span>{{ totals(meal).fat.toFixed(1) }}g</span>
  </div>
</div>

        </div>
        <hr class="hist-sep" v-if="i < group.meals.length - 1">
      </template>
    </div>
  </div>
  `
})