let api_key = "da043c8215ef7e0e0cd205b4de787fc4";
let city_location = "Karad ";

let city = document.querySelector(".city");
let date = document.querySelector(".date");
let temp = document.querySelector(".temp");
let condition = document.querySelector(".condition");
let search = document.querySelector(".search");
let form = document.querySelector(`form`);
let img = document.querySelector("#condition-img");
let wind = document.querySelector("#wind");
let humidity = document.querySelector("#humidity");
let visibility = document.querySelector("#visibility");
let pressure = document.querySelector("#pressure");
let loader=document.querySelector(".loader")
let errorEI=document.querySelector("#error")

form.addEventListener(`submit`, searchfor);

const getData = async (targetlocation) => {
  try{
    loader.style.display="block";
    errorEI.classList.remove("show");

    let URL = `http://api.weatherapi.com/v1/current.json?key=3898870423464295a2662842261001&q=${targetlocation}&aqi=no`;

  let response = await fetch(URL);
  if(!response.ok) throw new Error("City not found");
  let data = await response.json();
  console.log(data);

  let locname = data.location.name;
  let currtemp = data.current.temp_c;
  let time = data.location.localtime;
  let condition_m = data.current.condition.text;
  let icon = data.current.condition.icon;
  let wind_speed = data.current.wind_mph;
  let humidity_h = data.current.humidity;
  let visibility_v = data.current.vis_miles;
  let pressure_p = data.current.pressure_in;
  update(
    locname,
    currtemp,
    time,
    condition_m,
    icon,
    wind_speed,
    humidity_h,
    visibility_v,
    pressure_p
  );
  }catch(error){
    errorEI.innerText=error.message;
    errorEI.classList.add("show");
  }finally{
    loader.style.display="none"
  }
};

function update(
  locname,
  currtemp,
  time,
  condition_m,
  icon,
  wind_speed,
  humidity_h,
  visibility_v,
  pressure_p
) {
  let sdate = time.split(" ")[0];
  let stime = time.split(" ")[1];
  let currentDay = getDayName(new Date(sdate).getDay());

  city.innerText = locname;
  date.innerText = `${sdate} ${currentDay} ${stime}`;
  condition.innerText = condition_m;
  temp.innerHTML=`${currtemp}<span class="c">°C</span>`;
  wind.innerHTML = `${wind_speed} <span class="mph">mph</span>`;
  humidity.innerHTML = `${humidity_h} <span class="per">%</span>`;
  visibility.innerHTML = `${visibility_v} <span class="mi">mi</span>`;
  pressure.innerHTML = `${pressure_p} <span class="in">in</span>`;
  img.src = icon.replace("64*64,128*128");
};

function searchfor(e) {
  e.preventDefault();
  city_location = search.value;
  getData(city_location);
};

function getDayName(number) {
  switch (number) {
    case 0:
      return `Sunday`;
    case 1:
      return `Monday`;
    case 2:
      return `Tuesday`;
    case 3:
      return `Wednseday`;
    case 4:
      return `Thursday`;
    case 5:
      return `Friday`;
    case 6:
      return `Saturday`;
  }
  console.log(number);
};
