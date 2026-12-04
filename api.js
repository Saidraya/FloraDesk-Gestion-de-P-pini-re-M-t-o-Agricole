export async function Coordinates(ville, msg_error){
    try{
        const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${ville}&count=1&language=fr&countryCode=MA`)
        if(!res.ok){
            throw new Error(`HTTP, ${res.status}`);
        }
    
        const firs_data = await res.json();
    if (!firs_data.results || firs_data.results.length === 0) {
    msg_error.textContent = "Ville introuvable";
    msg_error.classList.remove("hidden");
    msg_error.classList.add("text-red-500");
    throw new Error("Ville introuvable");
}
    msg_error.textContent = "";
    msg_error.classList.add("hidden");
        return {latitude:firs_data.results[0].latitude, longitude:firs_data.results[0].longitude}

    }
    catch(error){
         console.log(error);
         return null
    }
}
export async function meteo(ville, msg_error){
    try{
        const data = await Coordinates(ville, msg_error)
             if (!data) {
    throw new Error("Coordonnées introuvables");
}
        const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${data.latitude}&longitude=${data.longitude}&current=temperature_2m,wind_speed_10m,precipitation,snowfall&timezone=auto`)
        if(!res.ok){
            throw new Error(`HTTP, ${res.status}`);
        }
        const met = await res.json();
   
        return met;
    }
    catch(error){
        console.log(error)
        return null;
    }
}
export async function get_data(){
    try{
    const responce = await fetch("./plantes.json")
    if(!responce.ok){
        throw  new Error(`HTTP ERROR ${responce.status}`)     
    }
     const data = await responce.json();
     return data
    }
    catch(error){
        console.log(error);
    }
}