import './styles.css'
import { Chart } from 'chart.js/auto' // A complete build of chart.js - not advised for production, but okay for our purposes
import { csvParse } from 'd3' // A single exported module from d3 for reading csv files

async function loadAndChartData() {
  const response = await fetch('/data/police_shootings_wide.csv')
	const csvText = await response.text()
	const data = csvParse(csvText)
	
  const ctx = document.getElementById('chart')
	console.log(ctx)
  new Chart(
    ctx, 
    {
      type: 'line',
      data: { // the object containing the data driving the graphic
        labels: data.map(d => d.Year), // The values of all our observations. Map is extracting all the values of each row object from the data array. See https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map
				datasets: [{ // Array: one object per dataset plotted
					label: 'Fatal Police Shootings in the US', // The title (legend label) of the variable in question 
					data: data.map(d => d['Fatal police shootings (US)']), // The value of 'Fatal police shootings (US)' for each year, in the same order as the `labels` object above thihs in the nested hierarchy. 
					borderColor: 'red', // line color :)
					fill: false // Do not fill in the bottom of the line
				},
      { // Array: one object per dataset plotted
					label: 'Fatal Police Shootings in the Canada', // The title (legend label) of the variable in question 
					data: data.map(d => d['Fatal police shootings (Canada)']), // The value of 'Fatal police shootings (US)' for each year, in the same order as the `labels` object above thihs in the nested hierarchy. 
					borderColor: 'blue', // line color :)
					fill: false // Do not fill in the bottom of the line
				}]
      }
    } 
  )
}

loadAndChartData()
Chart.defaults.color = 'white' // sets default font color

  new Chart(
    ctx, 
    {
      type: 'line',
      data: {
        labels: data.map(d => d.Year),
				datasets: [{
					label: 'Fatal Police Shootings in the US',
					data: data.map(d => d['Fatal police shootings (US)']),
					borderColor: 'red',
					fill: false
				}]
      },
			options: {
				plugins: { // how we access our legend
          legend: {
						labels: {
							font: { // bigger font for legend
								size: 16,
								weight: 'bold'
							}
						}
					}
				},
				responsive: true,
				scales: { // where our axis options live
					y: {
						beginAtZero: true,
						title: {
							display: true,
							text: 'Number of Incidents',
							font: {
								size: 16,
								weight: 'bold'
							}
						}
					},
					x: {
						title: {
							display: true,
							text: 'Year',
							font: {
								size: 16,
								weight: 'bold'
							}
						}
					}
				}
			}
    } 
  )
   new Chart(
ctx,
{ 
	type: 'bar'
	const config = {
  data: data,
  options: {
    scales: {
      y: {
        beginAtZero: true
      }
    }
  },
};
}

   )