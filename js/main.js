const app = Vue.createApp({
    data() {
        return {
            intro: 'VægtTracker',
            barcode: '',
            weight: 0.0,
            caloriesPer100g: 0.0,
            protein: 0.0,
            fat: 0.0,
            carbohydrate: 0.0,
            productInfo: null,
            totalKcal: 0.0,
            totalFat: 0.0,
            totalProtein: 0.0,
            totalCarbohydrate: 0.0,
            meal: [],
            mealName: '',
            savedMeals: [],
            isLoggedIn: !!sessionStorage.getItem('jwtToken'),
            confirmShow: false,
            confirmMessage: '',
            pendingDelete: null,
            editingId: null,
            LoggedIn: false,
            todayCalories: 0,
            showGoalForm: false,
        }
    },
    methods: {
        myMethod(){

    },
        recieveBarcode(barcodeId){
        this.barcode = barcodeId
        console.log(this.barcode)
    },
        mymethod() {
        },
        updateWeight(newWeight) {
            console.log('Weight updated:', newWeight);
            // You can perform additional actions here, such as updating the UI or making API calls.
            this.weight = newWeight;
        },
        updateproductInfo(ingredient) {
            console.log('Product info updated:', ingredient);
            // You can perform additional actions here, such as updating the UI or making API calls.
            this.productInfo = ingredient
            this.caloriesPer100g = ingredient.caloriesPer100g
            this.protein = ingredient.proteinPer100g
            this.fat = ingredient.fedtPer100g
            this.carbohydrate = ingredient.kulhydratPer100g
        },
        updateTotalKcal(newTotalKcal) {
            console.log('Total Kcal updated:', newTotalKcal);
            this.totalKcal = newTotalKcal;
        },
        updateTotalFat(newTotalFat) {
            console.log('Total Fat updated:', newTotalFat);
            this.totalFat = newTotalFat;
        },
        updateTotalProtein(newTotalProtein) {
            console.log('Total Protein updated:', newTotalProtein);
            this.totalProtein = newTotalProtein;
        },
        updateTotalCarbohydrate(newTotalCarbohydrate) {
            console.log('Total Carbohydrate updated:', newTotalCarbohydrate);
            this.totalCarbohydrate = newTotalCarbohydrate;
        },
        addToMeal() {
           if (!this.productInfo || this.weight <= 0) return

           this.meal.push({
             name: this.productInfo.name,
             grams: Number(this.weight),
             kcal: Number(this.totalKcal),
             fat: Number(this.totalFat),
             protein: Number(this.totalProtein),
             carbs: Number(this.totalCarbohydrate)
        })
          },
saveMeal() {
    if (!MealApi.isLoggedIn()) { alert('Log ind for at gemme måltider'); return }
    if (!this.mealName.trim() || this.meal.length === 0) return

    const body = MealStorage.toBody(this.mealName, this.meal)
    const request = this.editingId !== null
        ? MealApi.update(this.editingId, body)
        : MealApi.create(body)

    request.then(() => {
        this.mealName = ''
        this.meal = []
        this.editingId = null
         this.gettodayCalories()
        alert('Måltidet er gemt')
    }).catch(err => {
        console.error('Kunne ikke gemme:', err)
        alert('Måltidet kunne ikke gemmes')
    })

},
        removeIngredient(index) {
            const item = this.meal[index]
            if (!item) return
            this.confirmMessage = 'Vil du slette "' + item.name + '" fra tallerkenen?'
            this.pendingDelete = { type: 'ingredient', index: index }
            this.confirmShow = true
        },
        deleteSavedMeal(index) {
            const saved = this.savedMeals[index]
            if (!saved) return
            this.confirmMessage = 'Vil du slette måltidet "' + saved.name + '"?'
            this.pendingDelete = { type: 'meal', index: index }
            this.confirmShow = true
        },
        confirmDelete() {
            if (this.pendingDelete) {
                if (this.pendingDelete.type === 'ingredient') {
                    this.meal.splice(this.pendingDelete.index, 1)
                } else {
                    this.savedMeals.splice(this.pendingDelete.index, 1)
                }
            }
            this.cancelDelete()
        },
        cancelDelete() {
            this.confirmShow = false
            this.pendingDelete = null
            this.confirmMessage = ''
        },
editSavedMeal(id) {
    const saved = this.savedMeals.find(m => m.id === id)

    if (!saved) {
        console.error('Kunne ikke finde måltid med id:', id)
        return
    }

    this.mealName = saved.name
    this.meal = (saved.mealItems || []).map(item => ({
        id: item.id,
        mealId: item.mealId,
        name: item.name,
        grams: Number(item.grams),
        kcal: Number(item.kcal),
        protein: Number(item.protein),
        carbs: Number(item.carbs),
        fat: Number(item.fat)
    }))

    this.editingId = saved.id
},
cancelEdit() {
    this.mealName = ''
    this.meal = []
    this.editingId = null
},
updateGrams({ index, grams }) {
    const item = this.meal[index]
    const factor = grams / item.grams

    item.grams = grams
    item.kcal *= factor
    item.protein *= factor
    item.carbs *= factor
    item.fat *= factor
}
    
    },
    computed: {
        myComputed() {
            return ''
        },
        SumPlate() {
            return this.meal.reduce((sum, item) => {
                return {
                    grams: sum.grams + item.grams,
                    kcal: sum.kcal + item.kcal,
                    fat: sum.fat + item.fat,
                    protein: sum.protein + item.protein,
                    carbs: sum.carbs + item.carbs
                }
            }, { grams: 0, kcal: 0, fat: 0, protein: 0, carbs: 0 })
        }
    },

    created() {
    const editId = new URLSearchParams(location.search).get('edit')
    if (this.isLoggedIn && editId) {
        MealApi.getAll().then(list => {
            this.savedMeals = list
            this.editSavedMeal(Number(editId))
        })
    }
},
});
app.config.globalProperties.$GoToPage = function (pagename) {
        return window.location.href=pagename
};
app.config.globalProperties.$LoginSucces = function(){
    if(sessionStorage.getItem('jwtToken')!=null){
        this.LoggedIn = true
         console.log(sessionStorage.getItem('jwtToken'))
    }
    
   
};
