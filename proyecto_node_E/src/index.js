console.log('Hello word')
console.log('Hola extra')
console.log("bandamax")

/*
npm init -y                  Crear el proyecto
npm install express cors dotenv
configuramos el package.json ( typejs  - module)
creamos el comando de dev para iniciar nuestro servidor
creamos la carpeta src con el archivo index.js

*/ 

import app from "./app.js"
import "dotenv/config";

//Arrancar el servidor
//si no existe el .env (por ejemplo al clonar el repo), usa el puerto 3000
app.listen(process.env.PORT || 3000 ,()=>{
    console.log("Is running")
})