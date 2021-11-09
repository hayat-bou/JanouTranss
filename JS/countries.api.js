// COUNTRIES REST API V2
const countries_list = document.getElementById('countries_list');
const code_list = document.getElementById('code_areas_list');
(async function() {
    const URL_API = 'https://restcountries.eu/rest/v2/all';
    await fetch(URL_API).then(response => response.json())
    .then(payload => {
        if(payload) {
            payload.map(country => {
                //console.log([country.name,country.flag]);
                const option = document.createElement('option');
                const option2 = document.createElement('option');
                //const span = document.createElement('span');
                const img = document.createElement('img');
                const label = document.createElement('h3');
                const numberCode = document.createElement('h3');
                img.src = country.flag;
                img.setAttribute('class', 'img-fluid');
                img.setAttribute('width', '100px');
                img.setAttribute('height', '100px');
                label.setAttribute('class', 'country_label');
                label.innerText = country.name;
                /*span.setAttribute('class', 'country_parts');
                span.append(img)
                span.append(label);*/
                option.setAttribute('value', country.name);
                option.append(label);
                option.append(img);
                numberCode.innerText = `+${country.callingCodes[0]}`;
                option2.setAttribute('value', country.callingCodes[0]);
                option2.append(numberCode);
                code_list.append(option2);
                countries_list.append(option);
                //console.log(country.name, country.callingCodes[0])
            })
        }
    })
})();