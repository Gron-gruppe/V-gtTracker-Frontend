app.component('meal-graph', 
{
  template:
/*html*/`

<div class="container mt-5">
  <div class="card mx-auto p-4 shadow" style="max-width: 400px;">
    <button @click="RenderWeeklyChart">Uge</button>
    <button @click="RenderMonthlyChart">måned</button>
  </div>
</div>


  `,
  data(){return{
    calories: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31],
    dates: ['1/12','2/12','3/12','4/12','5/12','6/12','7/12','8/12','9/12','10/12','11/12','12/12','13/12','14/12','15/12','16/12','17/12','18/12','19/12','20/12','21/12','22/12','23/12','24/12','25/12','26/12','27/12','28/12','29/12','30/12','31/12'],
    chartId:''



  }},
  methods: {
    RenderWeeklyChart()
    {
      var datesWeekly = []
      var caloriesWeekly = []
      
      for (let index = 0; index < 7; index++) {
        const element = this.calories[index];
        caloriesWeekly.push(element)
      }

      for (let index = 0; index < 7; index++) {
        const element = this.dates[index];
        datesWeekly.push(element)
      }  
     
      if(this.chartId  != 'chart')
      {
        this.chartId = 'chart'
          var options = {
          chart: { id: this.chartId, type: 'bar' },
          series: [{ name: 'calories', data: caloriesWeekly }],
          xaxis: { categories: datesWeekly }}

        var chart = new window.ApexCharts(document.querySelector('#chart'), options)
        console.log(this.chartId)
        chart.render()
      }
      else
      {
        ApexCharts.exec('chart', 'updateOptions', {
          series:[{
            name: 'calories', data: caloriesWeekly
          }],
          xaxis: {
            categories: datesWeekly
          }
        }, true, true);
      }

    },

    RenderMonthlyChart(){
        var options = {
      chart: { id: this.chartId, type: 'bar' },
      series: [{ name: 'Revenue', data: this.calories }],
      xaxis: { categories: this.dates }
    }
    if(this.chartId != 'chart')
    {
      this.chartId = 'chart'
      var chart = new window.ApexCharts(document.querySelector('#chart'), options)
      chart.render()
    }
    else
      {
        ApexCharts.exec('chart', 'updateOptions', {
          series:[{
            name: 'calories', data: this.calories
          }],
          xaxis: {
            categories: this.dates
          }
        }, true, true);
      }
  }

  }
})

