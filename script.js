document.querySelector('#pesquisar').addEventListener('click', async (event) => {
    event.preventDefault();

    const cityName = document.getElementById("city-name").value;

    if (!cityName) {
        return showAlert("Por favor, insira o nome de uma cidade.");
    }

    const apiKey = '1194520ff78cc88eae7bcbfd28a46a4e';
    const apiurl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(cityName)}&appid=${apiKey}&units=metric&lang=pt_br`;

    try {
        const result = await fetch(apiurl);
        const json = await result.json();

        if (json.cod === 200) {
            // Monta a hierarquia cidade → estado → país
            let locationName = json.name;
            if(json.sys.state) { // se existir estado
                locationName += ` - ${json.sys.state}`;
            } else if(json.sys.country) { // se não, país
                locationName += ` - ${json.sys.country}`;
            }

            showInfo({
                city: locationName,
                temp: json.main.temp,
                temp_min: json.main.temp_min,
                temp_max: json.main.temp_max,
                description: json.weather[0].description,
                temp_icon: json.weather[0].icon,
                windSpeed: json.wind.speed,
                humidity: json.main.humidity
            });
        } else {
            showAlert("Cidade não encontrada.");
        }

    } catch (err) {
        showAlert("");
        console.error(err);
    }
});

function showInfo(data) {
    showAlert("");

    const tempDiv = document.getElementById("temperature");
    tempDiv.classList.add('show');

    // Atualiza valores
    document.getElementById("title").innerText = data.city;
    document.getElementById("temp").innerText = `${Math.round(data.temp)}°C`;
    document.getElementById("desc").innerText = data.description;
    document.getElementById("temp-max-value").innerText = `Máxima: ${Math.round(data.temp_max)}°C`;
    document.getElementById("temp-min-value").innerText = `Mínima: ${Math.round(data.temp_min)}°C`;
    document.getElementById("humidity-level").innerText = `Umidade: ${data.humidity}%`;
    document.getElementById("wind-speed").innerText = `Vento: ${data.windSpeed} km/h`;

    // Ícone baseado na temperatura
    const iconImg = document.getElementById("weather-icon");
    const temp = data.temp;
    const iconCode = data.temp_icon;
    iconImg.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    iconImg.alt = data.description;

    // Fundo da div de temperatura
    const now = new Date();
    const hours = now.getHours();
    if(temp >= 27){
        tempDiv.style.background = "linear-gradient(to right, #ff7e5f, #feb47b)"; // laranja gradiente
    } else if(hours >= 6 && hours <= 18) {
        tempDiv.style.background = "linear-gradient(to right, #6a11cb, #2575fc)"; // azul dia
    } else {
        tempDiv.style.background = "linear-gradient(to right, #0f2027, #203a43)"; // azul noite
    }
}

function showAlert(msg) {
    document.getElementById("alert").innerHTML = msg;
}