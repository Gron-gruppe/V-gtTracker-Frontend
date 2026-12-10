app.component('meal-graph', {
  template: /*html*/`
  <div id="chart"></div>
    <div class="container mt-5">
      <div class="card mx-auto p-4 shadow" style="max-width: 4000px;">
        <div class="mb-3">
          <button class="vt-btn btn-secondary" @click="renderChart('week')">Uge</button>
          <button class="vt-btn btn-secondary" @click="renderChart('month')">Måned</button>
          <button class="vt-btn btn-secondary" @click="renderChart('Year')">År</button>
        </div>

        <!-- Her kommer grafen ind -->
        <div ref="chart"></div>
      </div>
    </div>
  `,
  data() {
    return {
      calories: Array.from({ length: 31 }, (_, i) => i + 1),
      dates: Array.from({ length: 31 }, (_, i) => `${i + 1}/12`),
      dailyCalorieGoal: [],
      caloriesPerMonth:[],
      months:[],
      monthlyCalorieGoal:[],
      chart: null
    }
  },
  methods: {
    renderChart(period) {
        

        if(period == 'week')
        {
        count = 7
        series = [{ name: 'calories', data: this.calories.slice(0, count) }]
        categories = this.dates.slice(0, count)
        }
        else if (period == 'month') {
        count = this.dates.count
        series = [{ name: 'calories', data: this.calories.slice(0, count) }]
        categories = this.dates.slice(0, count)
        }
        else{
            count = this.caloriesPerMonth.length
            series = [{ name: 'calories', data: this.caloriesPerMonth.slice(0, count) }]
            categories = this.months.slice(0,count)
        }



      if (!this.chart) {
        this.chart = new window.ApexCharts(this.$refs.chart, {
          chart: { type: 'bar', height: 300 },
          colors:['#88AD4D'],
          series,
          xaxis: { categories }
        })
        this.chart.render()
      } 
      else {
        this.chart.updateOptions({ series, xaxis: { categories } })
      }
    }
  },
  mounted() {
    this.GetData()
    this.renderChart('week') // vis en graf med det samme
  },
  beforeUnmount() {
    if (this.chart) this.chart.destroy()
  },
  GetData(){
    axios.get()
    .then(response =>{
        this.calories = response.data.calories
        this.dates = response.data.dates
        this.dailyCalorieGoal = response.data.dailycaloriegoal
        this.caloriesPerMonth = response.data.months
        this.months = response.data.months
        this.monthlyCalorieGoal = response.data.monthlyCalorieGoal
    })
  }
})