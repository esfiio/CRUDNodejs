import { Router } from 'express';

const TareasRouter = Router();

const tareas = [
    {
        id: 1,
        titulo: "tarea 1",
        completada: false
    }
]

//contador para darle un id nuevo a cada tarea que se cree
let siguienteId = 2;

// GET /tareas -> obtener todas las tareas
TareasRouter.get("/", (req, res) => {
    //res
    //status para modificar el status code de la respuesta
    //json para enviar informacion en el body de la respuesta en formato json
    res.status(200).json(tareas)
});

// GET /tareas/:id -> obtener una sola tarea
TareasRouter.get("/:id", (req, res) => {
    //obtener el id de la ruta
    const id = req.params.id;

    //VALIDACIONES
    //el id debe ser un numero (ej. /tareas/abc no es valido)
    if (isNaN(id)) {
        return res.status(400).json({ error: "El id debe ser un numero" })
    }

    //buscar la tarea
    const tarea = tareas.find(tarea => tarea.id === parseInt(id));

    if (!tarea) {
        return res.status(404).json({ error: "Tarea no encontrada" })
    }

    res.status(200).json(tarea)
});

// POST /tareas -> crear una tarea nueva
TareasRouter.post("/", (req, res) => {
    //obtener la informacion del body de la peticion
    const { titulo } = req.body;

    //VALIDACIONES
    if (titulo === undefined) {
        return res.status(400).json({ error: "El titulo es obligatorio" })
    }

    //typeof dice de que tipo es una variable ("string", "number", "boolean"...)
    if (typeof titulo !== "string") {
        return res.status(400).json({ error: "El titulo debe ser texto" })
    }

    if (titulo.trim() === "") {
        return res.status(400).json({ error: "El titulo no puede estar vacio" })
    }

    //LÓGICA
    //armar la tarea nueva (toda tarea nueva empieza sin completar)
    const nuevaTarea = {
        id: siguienteId,
        titulo: titulo,
        completada: false
    }

    //preparar el id para la siguiente tarea
    siguienteId++;

    //push agrega un elemento al final del arreglo
    tareas.push(nuevaTarea);

    //mandar respuesta (201 = creado)
    res.status(201).json({ message: "Tarea creada correctamente", tarea: nuevaTarea })
});

// /:  -> esto quiere decir que por medio de la ruta se va a recibir informacion, en este caso el id de la tarea que se quiere modificar
TareasRouter.patch("/:id", (req, res) => {
    //obtener el id de la ruta
    const id = req.params.id;

    //obtener la informaciion del body de la peticion
    //usamos algo llamado destructuracion de objetos
    const{ titulo, completada } = req.body;

    //VALIDACIONES
    if ( titulo === undefined ){
        return res.status(400).json({error: "El titulo es obligatorio"})
    }

    if ( typeof titulo !== "string" ){
        return res.status(400).json({error: "El titulo debe ser texto"})
    }

    if ( titulo.trim() === "" ){
        return res.status(400).json({error: "El titulo no puede estar vacio"})
    }

    if (completada === undefined){
        return res.status(400).json({error: "Completada es un campo obligatorio"})
    }

    if (typeof completada !== "boolean"){
        return res.status(400).json({error: "Completada debe ser true o false"})
    }

    if( id === undefined ){
        return res.status(400).json({error: "El id es un campo obligatorio"})
    }

    if ( isNaN(id) ){
        return res.status(400).json({error: "El id debe ser un numero"})
    }

    //LÓGICA
    // find es para encontrar un elemento especifico
    // dentro de un arreglo
    const tarea =tareas.find(tarea => tarea.id === parseInt(id));

    if ( !tarea){
        return res.status(404).json({error: "Tarea no encontrada"})
    }

    tarea.titulo = titulo
    tarea.completada = completada

    //mandar respuesta
    res.json({message: "Tarea actualizada ccorrectamente"})
})

// DELETE /tareas/:id -> eliminar una tarea
TareasRouter.delete("/:id", (req, res) => {
    //obtener el id de la ruta
    const id = req.params.id;

    //VALIDACIONES
    if (isNaN(id)) {
        return res.status(400).json({ error: "El id debe ser un numero" })
    }

    //findIndex es como find, pero en lugar de regresar la tarea
    //regresa su posicion en el arreglo (o -1 si no la encuentra)
    const posicion = tareas.findIndex(tarea => tarea.id === parseInt(id));

    if (posicion === -1) {
        return res.status(404).json({ error: "Tarea no encontrada" })
    }

    //splice quita elementos del arreglo: (desde que posicion, cuantos)
    tareas.splice(posicion, 1);

    //mandar respuesta
    res.status(200).json({ message: "Tarea eliminada correctamente" })
});

export default TareasRouter;
