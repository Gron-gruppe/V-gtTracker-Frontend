app.component('Historik', {
  emits: ['today-calories-updated'],

  data() {
    return {
      savedMeals: [],
      isLoggedIn: MealApi.isLoggedIn(),
      confirmShow: false,
      confirmMessage: '',
      pendingId: null
    };
  },

  created() {
    if (this.isLoggedIn) {
      this.loadMeals();
    }
  },

  methods: {
    loadMeals() {
      MealApi.getAll().then(list => {
        this.savedMeals = Array.isArray(list) ? list : [];

        const today = new Date();

        const isToday = value => {
          if (!value) return false;

          const date = new Date(value);

          return date.getFullYear() === today.getFullYear()
            && date.getMonth() === today.getMonth()
            && date.getDate() === today.getDate();
        };

        const todayCalories = this.savedMeals
          .filter(meal => isToday(meal.date ?? meal.Date))
          .reduce((total, meal) => {
            const items = meal.items ?? meal.Items ?? [];

            const mealCalories = items.reduce((sum, item) => {
              return sum + Number(item.kcal ?? item.Kcal ?? 0);
            }, 0);

            return total + mealCalories;
          }, 0);

        this.$emit('today-calories-updated', todayCalories);
      });
    },

    deleteSavedMeal(id) {
      const saved = this.savedMeals.find(meal => meal.id === id);

      if (!saved) return;

      this.confirmMessage = 'Vil du slette måltidet "' + saved.name + '"?';
      this.pendingId = id;
      this.confirmShow = true;
    },

    confirmDelete() {
    if (this.pendingId === null) return

    const id = this.pendingId

    MealApi.remove(id)
        .then(() => {
            this.cancelDelete()
            return this.loadMeals()
        })
        .catch(error => {
            console.error('Kunne ikke slette måltidet:', error)
            console.error('Status:', error.response?.status)
            console.error('Backend-svar:', error.response?.data)

            alert('Måltidet kunne ikke slettes')
            this.cancelDelete()
        })
    },

    cancelDelete() {
      this.confirmShow = false;
      this.pendingId = null;
      this.confirmMessage = '';
    },

    editSavedMeal(id) {
      window.location.href = 'calculator.html?edit=' + id
    },
    reuseMeal(id) {
      const saved = this.savedMeals.find(m => m.id === id)
      if (!saved) return
      const body = MealStorage.toBody(
    saved.name,
    saved.mealItems || []
  )

      MealApi.create(body).then(() => {
        this.loadMeals()
      }).catch(err => { 
        console.error('Kunne ikke genbruge måltidet:', err)
        alert('Måltidet kunne ikke genbruges')
      })
    }
  },

  template: /*html*/ `
    <div>
      <p v-if="!isLoggedIn" class="text-center">
        Log ind for at se dine måltider.
      </p>

    <saved-meals v-else
                 :saved-meals="savedMeals"
                 @delete-meal="deleteSavedMeal"
                 @edit-meal="editSavedMeal"
                 @reuse-meal="reuseMeal"></saved-meals>

      <confirm-modal
        :show="confirmShow"
        title="Bekræft sletning"
        :message="confirmMessage"
        @confirm="confirmDelete"
        @cancel="cancelDelete"
      ></confirm-modal>
    </div>
  `
});