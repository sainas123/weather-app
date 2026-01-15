document.addEventListener('DOMContentLoaded', function(){
    let input= document.getElementById('city-input')
    let weatherbutton=document.getElementById('get-weather-btn')
    let weatherinfo= document.getElementById('weather-info')
    let citynamedisplay= document.getElementById('city-name')
    let tempdisplay= document.getElementById('temperature')
    let discriptiondisplay= document.getElementById('description')
    let errormessage =document.getElementById('error-message')
    let aqiinfo=document.getElementById('aqi')

    let API_KEY ='bc9eb402f730b73dc8e7d4378a0f89a3';

    weatherbutton.addEventListener('click', async function(){
        errormessage.classList.add('hidden') 

        let cityname=input.value.trim()
        if(!cityname){
            return;
        }

        try {
            let weatherdata=await fetchweatherdata(cityname)
            
            displayweatherinfo(weatherdata)   
        } catch (error) {
            showerror()
        }

    })
    
    async function fetchweatherdata(cityname){

        const url= `https://api.openweathermap.org/data/2.5/weather?q=${cityname}&appid=${API_KEY}&units=metric`;
        let response = await fetch(url)

        // console.log(typeof response)
        // console.log("response" ,response)
        if (!response.ok){
            throw new Error ("city not found");
        }

        const data = await response.json() //convert the response to a json
        //response.json() converts that JSON text into a normal JavaScript object you can use

        return data

    }

    async function fetchaqiinfo(lat, lon){

        

        const aqi_url= `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`

        let aqi_response = await fetch(aqi_url)
        if(!aqi_response.ok){
            throw new Error ("aqi data not found")
        }

        const aqi_data= await aqi_response.json()
        return aqi_data


    }

    async function displayweatherinfo(data){

        console.log(data)

        const {name, main, weather, coord}=data

        citynamedisplay.textContent=name //the input we are putting in the text bar is a city name which will be stored as 'name' in the 'data' object
        //we are settig the 'citynamedisplay' html tag as the name of the city from the api data

        //unlock display
        weatherinfo.classList.remove('hidden')
        errormessage.classList.add('hidden')

        //for temperature
        tempdisplay.textContent=`temperature: ${main.temp}` //main is an object

        //for discription
        discriptiondisplay.textContent=`weather: ${weather[0].description}`

        //for aqi
        const aqi_data=await fetchaqiinfo(coord.lat,coord.lon)
        console.log(aqi_data)
        const aqi = aqi_data.list[0].main.aqi
        
        aqi_array=["good", "fair","moderate","poor","very poor"]

        aqiinfo.textContent=`AQI: ${aqi_array[aqi]}`|| "unknown"
        
    }

    function showerror(){
        errormessage.classList.remove('hidden')
        weatherinfo.classList.add('hidden')

    }

})