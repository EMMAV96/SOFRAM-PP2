// Guía para los tres ejes de una misma grabación.
const reports = [
  ['Consultas', 'Buscar por criterio, aplicar filtros y revisar los registros recuperados y su cantidad.'],
  ['Listados', 'Identificar las columnas, el criterio de orden y las unidades de cada medida.'],
  ['Reportes estadísticos', 'Interpretar el gráfico de un indicador de gestión y explicar qué decisión puede orientar.']
];

const slides = [
  {title:'SOFRAM',sub:'Sistema de gestión integral para residencias de adultos mayores',center:true,body:'Cuidar con profesionalismo, registrar con precisión.',extra:'Práctica Profesionalizante II · Analista en Sistemas · 2026',note:'Presentar el proyecto y anticipar el recorrido desde el ingreso de un residente hasta su seguimiento.'},
  {title:'Introducción y dominio del negocio',body:'En una residencia de adultos mayores, el cuidado diario depende de la coordinación entre áreas.',cards:[
    ['Admisión','El equipo reúne los datos necesarios para identificar a cada residente al ingresar.'],
    ['Atención integral','Profesionales de salud y de actividades aportan distintas perspectivas sobre una misma persona.'],
    ['Coordinación','Para dar continuidad al cuidado, cada área necesita consultar información organizada y actualizada.']
  ],note:'Seguir el recorrido de una persona desde su admisión. Identificar quién registra los datos y quién los necesita después. Destacar el análisis de actores y procesos.'},
  {title:'Problemática',body:'¿Qué dificultades aparecen cuando los equipos trabajan con registros separados?',cards:[
    ['Información dispersa','Los registros manuales en distintos soportes obligan a reunir datos de varias fuentes.'],
    ['Datos desactualizados','Cuando existen varias copias, cuesta saber cuál refleja el último cambio.'],
    ['Poca trazabilidad','Si el equipo pierde la secuencia de cambios, resulta difícil reconstruir lo ocurrido y coordinar el seguimiento.']
  ],note:'Plantear como ejemplo dos versiones de una ficha. Preguntar cuál consultaría el profesional. Vincular el problema con los requisitos de actualización y trazabilidad.'},
  {title:'Propuesta de valor',body:'SOFRAM propone reunir el trabajo de las distintas áreas en una plataforma web.',cards:[
    ['Centralizar','Digitalizar los registros para consultar los datos del residente desde un mismo lugar.'],
    ['Controlar el acceso','Organizar las tareas por perfil para proteger la información que utiliza cada profesional.'],
    ['Dar seguimiento','Relacionar los registros de atención y las consultas para orientar decisiones del equipo.']
  ],note:'Retomar cada dificultad y asociarla con una decisión de diseño. Distinguir los beneficios esperados de los resultados medidos.'},
  {title:'Producto mínimo viable',body:'El MVP es una primera versión funcional que permite evaluar los procesos esenciales con sus usuarios.',cards:[
    ['Acceso web','El recorrido comienza con el ingreso al sistema y la identificación del usuario.'],
    ['Trabajo por roles','Administración y admisión permiten explicar cómo se organizan las responsabilidades.'],
    ['Demostración','El recorrido continúa con la atención médica y la planificación de actividades.']
  ],note:'Delimitar el alcance de esta versión. En cada demostración identificar el rol, la operación y el resultado observable.'},
  {title:'Seguridad y autenticación',file:'Seguridad y Autenticacion.mp4',points:[
    ['Inicio de sesión','Identificación del usuario'],['Autenticación','Comprobación de identidad'],['Autorización','Funciones según el rol'],['Protección','Acceso a la información']
  ],note:'Seguir el inicio de sesión hasta el panel. Diferenciar identidad y permisos. Señalar qué funciones se ven. Un menú por sí solo no demuestra restricciones internas.'},
  {title:'Gestión administrativa',file:'SuperAdmin.mp4',points:[
    ['Administración','Usuarios y personal'],['Operaciones','Alta, baja y modificación'],['Validación','Datos del formulario'],['Consulta','Búsqueda y filtros']
  ],note:'Explicar cómo se mantienen los registros del equipo. Identificar las operaciones de ABM visibles y detenerse en los mensajes de validación. Contrastar el resultado con la consulta posterior.'},
  {title:'Roles y admisión',file:'Admision.mp4',points:[
    ['Responsable','Rol de admisión'],['Ingreso','Datos personales del residente'],['Registro','Información para el alta'],['Consistencia','Datos para las demás áreas']
  ],note:'Describir quién registra el ingreso y qué información reutilizarán las otras áreas. Revisar validaciones y resultado del alta. Para acreditar una transacción se debe verificar que los cambios se confirmen o reviertan juntos.'},
  {title:'Gestión médica',file:'Medico.mp4',points:[
    ['Panel profesional','Selección del residente'],['Consulta','Información disponible'],['Registro clínico','Datos de la atención'],['Seguimiento','Historial y continuidad']
  ],note:'Explicar cómo se retoma una atención anterior. Diferenciar consultar y registrar. Si se ve el historial, ubicar la nueva entrada sin leer datos sensibles.'},
  {title:'Gestión de planificación de actividades',file:'terapista.mp4',points:[
    ['Planificación','Organización del trabajo'],['Registro','Actividad prevista'],['Participación','Residentes involucrados'],['Seguimiento','Consulta de lo registrado']
  ],note:'Relacionar la planificación profesional con la participación de los residentes. Distinguir una actividad programada de una realizada. Verificar en pantalla qué datos se pueden consultar.'},
  {title:'Consultas, listados y reportes estadísticos',file:'Reportes.mp4',note:'Comenzar por el tablero y explicar qué representa el gráfico circular. Mostrar el criterio elegido y el PDF obtenido. En la tabla, identificar columnas, orden y unidades si corresponden. Mencionar el total solo si está visible.'},
  {title:'Conclusiones del proyecto',body:'La práctica integró el análisis del negocio, el diseño del sistema y el desarrollo de una versión funcional.',cards:[
    ['Del análisis al diseño','Las necesidades de los equipos orientaron la definición de roles y procesos.'],
    ['Procesos compartidos','Conectar admisión y seguimiento exige proteger el acceso y mantener la integridad de los datos.'],
    ['Próximos pasos','Evaluar el MVP con profesionales y priorizar mejoras a partir de su experiencia.']
  ],note:'Recuperar una decisión de diseño y la necesidad que la motivó. Sintetizar el aprendizaje de la carrera y proponer pruebas de integridad y validación con usuarios.'},
  {title:'SOFRAM',center:true,sub:'Tecnología al servicio del cuidado',body:'Cuidar con profesionalismo, registrar con precisión.',extra:'Gracias por su atención',note:'Volver al propósito del proyecto, agradecer al tribunal y abrir el espacio de preguntas.'}
];
