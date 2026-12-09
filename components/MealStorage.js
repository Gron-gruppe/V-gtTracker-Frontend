const MealStorage = {
    toBody(name, items) {
        return {
            name: name.trim(),
            date: new Date().toISOString(),

            mealItems: items.map(i => ({
                name: String(i.name ?? ''),
                grams: Number(i.grams ?? 0),
                kcal: Number(i.kcal ?? 0),
                protein: Number(i.protein ?? 0),
                carbs: Number(i.carbs ?? 0),
                fat: Number(i.fat ?? 0)
            }))
        }
    },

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
}