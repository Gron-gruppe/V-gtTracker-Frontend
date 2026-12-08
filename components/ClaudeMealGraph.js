app.component('meal-graph', {
  template: /*html*/`
    <div class="container mt-5">
      <div class="card mx-auto p-4 shadow" style="max-width: 4000px;">
        <div class="mb-3">
          <button class="btn btn-primary me-2" @click="renderChart('week')">Uge</button>
          <button class="btn btn-secondary" @click="renderChart('month')">Måned</button>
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
      chart: null
    }
  },
  methods: {
    renderChart(period) {
      const count = period === 'week' ? 7 : this.calories.length
      const series = [{ name: 'calories', data: this.calories.slice(0, count) }]
      const categories = this.dates.slice(0, count)

      if (!this.chart) {
        this.chart = new window.ApexCharts(this.$refs.chart, {
          chart: { type: 'bar', height: 300 },
          series,
          xaxis: { categories }
        })
        this.chart.render()
      } else {
        this.chart.updateOptions({ series, xaxis: { categories } })
      }
    }
  },
  mounted() {
    this.renderChart('week') // vis en graf med det samme
  },
  beforeUnmount() {
    if (this.chart) this.chart.destroy()
  }
})