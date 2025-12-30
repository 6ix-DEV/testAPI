window.addEventListener("load", (event) => {

    console.log("La page est complètement chargée");

    const readApi = document.getElementById("readapi");

    console.log(readapi);

    readApi.addEventListener('click', async (event)=>{

        //const axios = require ('axios') ; // importation Axiox
        const respond = axios.get ("http://127.0.0.1:8000/api/posts") ; 

        console.log('event', event);
    })


});
