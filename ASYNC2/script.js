function $(str){
    return document.getElementById(str);
}

function kereses(){
    let keresett = $('input-zene').value;
    keresett = keresett.trim();
    keresesett = keresett.replaceAll(' ','+');

    const url = `https://itunes.apple.com/search?term=${keresesett}&media=music&limit=200`;

    fetch(url)
    .then(response => response.json())
    .then(datas => {
        const results = datas.results;
        $('zenek').innerHTML = '';
        for(let i=0; i<results.length; i++){
            newTableRow(
                results[i].artistName,
                results[i].trackName,
                results[i].releaseDate.substring(0,4),
                results[i].primaryGenreName
            );
        }
    })
    .catch(error => console.error('Hiba a lekérés során:', error))
}

function newTableRow(eloado, cim, ev, tipus){
    let tr = document.createElement('tr');
    let tdEloado = document.createElement('td');
    let tdCim = document.createElement('td');
    let tdEv = document.createElement('td');
    let tdTipus = document.createElement('td');

    tdEloado.innerHTML = eloado;
    tdCim.innerHTML = cim;
    tdEv.innerHTML = ev;
    tdTipus.innerHTML = tipus;

    tr.appendChild(tdEloado);
    tr.appendChild(tdCim);
    tr.appendChild(tdEv);
    tr.appendChild(tdTipus);

    $('zenek').appendChild(tr);
}


$('btn-keres').addEventListener('click',kereses);
$('input-zene').addEventListener('keypress', event =>{
    if(event.key === "Enter"){
        kereses();
    }
});
