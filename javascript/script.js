const selectTabs=document.querySelectorAll(".select")
const clothesCategories=document.querySelectorAll(".clothes-items")
const signupTab=document.getElementById('signupTab')
const loginTab=document.getElementById('loginTab')
const signupForm=document.getElementById('signupForm')
const loginForm=document.getElementById('loginForm')

console.log(clothesCategories)
console.log(selectTabs)

// signupTab.addEventListener("click",()=>{
//   signupForm.classList.remove('hidden');
//   loginForm.classList.add('hidden');
//   signupTab.classList.remove('active');
//   loginTab.classList.remove('active')
// });
// // loginTab.addEventListener("click",()=>{
// //   loginForm.classList.remove('hidden');
// //   signupForm.classList.add('hidden');
// //   loginTab.classList.add('active');
// //   signupTab.classList.remove('active')

// })
// const password=document.getElementById('password');
// const confirmPassword=document.getElementById('confirm_password');
// const errormessage=document.getElementById('error-message');

// signupForm.addEventListener('submit',function(event){
//   if(password.value!==confirmPassword.value){
//     event.preventDefault();
//     errormessage.textContent="password do not match!"
//   }else {
//     errormessage.textContent="";
//     alert("signUp successful!")
//   }
// })
// loginForm.addEventListener('submit' ,function(event){
//      event.preventDefault();
//      alert("logIn successful!");
// });



for(let tab of selectTabs){
  if(tab.textContent.toLowerCase()==="hot days"){
    tab.classList.add("active")
  }
}
for(let category of clothesCategories){
  if(category.classList.contains("hotday")){
    category.style.display="flex"
  } else{
         category.style.display="none"
  }

  for(let tab of selectTabs){
    tab.addEventListener("click",()=>{
      for(let tab of selectTabs){
        if(tab.classList.contains("active")){
          tab.classList.remove("active")
        }
      }
      tab.classList.add("active")

      const tabName=tab.textContent.toLowerCase()
      console.log(tabName)
      if(tabName==="hot days"){
        for(let category of clothesCategories){
          if(category.classList.contains("hotday")){
            category.style.display="flex"
          }else{
            category.style.display="none"
          }
        }
      }
      else if(tabName==="warm days"){
        for(let category of clothesCategories){
          if(category.classList.contains("warmday")){
            category.style.display="flex"
          }else{
            category.style.display="none"
          }
        }
      }
      else if(tabName==="chill days"){
        for(let category of clothesCategories){
          if(category.classList.contains("chillday")){
            category.style.display="flex"
          }else{
            category.style.display="none"
          }
        }
      }
      else if(tabName==="cold days"){
        for(let category of clothesCategories){
          if(category.classList.contains("coldday")){
            category.style.display="flex"
          }else{
            category.style.display="none"
          }
        }
      }
    })
  }
}const apiKey="4a04fea1d2b8477ab3591216250309"
function getWeather() {
  const city = document.getElementById("cityInput").value;
  if (!city) return alert("Please enter a city name.");
  const url = `https://api.weatherapi.com/v1/current.json?key=4a04fea1d2b8477ab3591216250309&q=${city}&aqi=no`;
console.log(url)
  fetch(url)
    .then(response => {https://api.weatherapi.com/v1/current.json?key=4a04fea1d2b8477ab3591216250309&q=${city}&aqi=no

      if (!response.ok) throw new Error("City not found");
      return response.json();
    })
    .then(data => {
      console.log(data)
      const temp = data.current.temp_c;
      const condition = data.current.condition.text;

      document.getElementById("temperature").innerText = `Temperature:${temp}°C`;
      document.getElementById("condition").innerText = `Condition:${condition}`;
      // document.getElementById("outfit").innerText = suggestOutfit(temp, condition);
      document.getElementById("weatherResult").classList.remove("hidden");
    })
    .catch(error => {
      alert("Error: " + error.message);"//cdn.weatherapi.com/weather/64x64/day/143.png"
    });
}

function suggestOutfit(temp, condition) {
  if (temp >= 30) {
    return "Outfit: It's hot! Wear light clothes, shorts, and stay hydrated.";
  } else if (temp >= 20) {
    return "Outfit: Warm weather. T-shirts, jeans or a dress should be fine.";
  } else if (temp >= 10) {
    return "Outfit: A bit chilly. Wear a jacket or sweater.";
  } else if (temp >= 0) {
    return "Outfit: Cold weather! Wear a coat, scarf, and warm boots.";
  } else {
    return "Outfit: Freezing! Bundle up with layers, gloves, and a winter hat.";
  }
}
