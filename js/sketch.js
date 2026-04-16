// Varaibles de paleta de colores
const colorFondo = ["#01060D", "#384e56", "#3F0518", "#0E1826"];
const colorHoras = ["#EB59B2"];
const colorSectoresMinutos = ["#2ED8C3", "#3A86FF", "#FFD166", "#F28C40"];
const colorSectoresSegundos = ["#A7E04B", "#FF4D4D", "#8C59D9", "#7FE0FF"];

// Variable de fuente de letra
let fuenteNeue;

// Variables para los elementos UI
let contenedorCamposAlarma;
let inputHoras;
let inputMinuto;
let inputSegundo;
let inputInterruptor;
let botonApagarAlarma;

let alarmaActivada = false; // Variable para la gestión de acciones de la alarma.
let sonidoAlarma; // Variable que contendrá el sonido de la alarma cuando se active.

async function setup() {
	createCanvas(300, 300); // Creación del canvas a pantalla completa
	angleMode(DEGREES); // Cambia el sistema de unidades utilizado para medir ángulos a grados.

	// Carga la fuente de letra. Al usar la versión 2 de p5js, hay que cargarla en esta función de manera asincrona 
	// dada la obsolecencia de la función preload.
	fuenteNeue = await loadFont("./fuentes/BebasNeue-Regular.ttf");
	sonidoAlarma = await loadSound('./sonidos/freesound_community-bedside-clock-alarm-95792.mp3');
	generarInterfaz();
	// Recuperamos los valores de la alarma que estén almacenados en el navegador.
	comprobarYAsignarValoresStore();
}

function draw() {
	// Quitamos todos los bordes para cualquier figura o texto que se vaya a pintar.
	noStroke();
	// Lectura y asignación en variables de las distintas unidades de tiempo
	let hora = hour();
	let minutos = minute();
	let segundos = second();
	// Llamada a la función que obtiene el color de fondo en función de la hora actual y lo establce
	let colorBackground = obtenerColorFondo(hora);
	background(colorBackground);
	// Llamada a la función que se encargará de pintar el anillo de los segundos
	pintarUnidadDeTiempo(60, 0.5, 0.4, segundos, colorSectoresSegundos, 1);
	// Llamada a la función que se encargará de pintar el anillo de los minutos
	pintarUnidadDeTiempo(60, 0.35, -0.2, minutos, colorSectoresMinutos, 0);
	// Cálculo de horas de 24 a 12. En caso de de las 12 de la noche, a ser 0, se establece como 12 igualmente.
	let hora12 = hora % 12;
	hora12 = (hora12 == 0) ? 12 : hora12;
	// Llamada a la función que se encargará de pintar el anillo de las horas
	pintarUnidadDeTiempo(12, 0.2, 0.1, hora12, colorHoras, 2);
	// Llamada a la función que escribe por pantalla el nombre de la aplicación.
	pintarTítuloExtension();
	// Llamada a la función que comprueba si la alarma debe activarse.
	controlActivacionAlarma(hora, minutos, segundos);
	if(alarmaActivada){
		// Si la alarma se ha activado, llamamos a la función que pinta el aviso por pantalla integrado al mandala.
		pintarSenalAlarma();
		// Ocultamos todos los campos de entrada e iterruptor.
		contenedorCamposAlarma.hide();
		// Mostramos un botón par que el usuario pueda desactivar la alarma.
		botonApagarAlarma.show();
	}
}

// Función que se encarga de dibujar cada unidad de tiempo como un anillo radial
function pintarUnidadDeTiempo(numFiguras, porcentajeRadio, velocidadRotacion, unidadTiempoEnCurso, paletaColores, figura) {
	// Cálculo de la separación angular entre cada una de las figuras del anillo.
	let anguloEntrePuntos = 360 / numFiguras;
	// Cálculo del radio del anillo. Usamos la función min() para obtener el lado más corto del canvas y 
	// que no se salga de la imagen.Lo multiplicamos por un valor de tamaño relativo para separa los distintos anillos.
	let radio = min(width / 2, height / 2) * porcentajeRadio;
	// Comenzamos un grupo de dibujo propio para el anillo
	push();
	// Trasladamos el sistema de coordenadas al centro del canvas
	translate(width / 2, height / 2);
	// Aplicamos una rotación continua en función del parametro 
	// de la velocidad de rotación
	rotate(frameCount * velocidadRotacion);
	// Recorremos un bucle limitado al número de figuras posibles
	for (let i = 0; i < numFiguras; i++) {
		// Dibujamos tantas figuras como unidades de tiempo estén en curso en cada momento.
		if (i < unidadTiempoEnCurso) {
			// Cálculo de ángulos y coordenadas para posicionar la figura.
			let angulo = i * anguloEntrePuntos;
			let x = cos(angulo) * radio;
			let y = sin(angulo) * radio;
			// Obtenemos el color de relleno y pintamos la figura con dicho color.
			let colorForma = paletaColores[floor(i / (numFiguras / paletaColores.length))];
			fill(colorForma);
			pintarFigura(figura, x, y, angulo);
		}
	}
	// Finalizamos el grupo de dibujo.
	pop();
}

// Función para obtener el color de fondo del cavas respecto a la hora en curso.
function obtenerColorFondo(hora) {
	// Por defecto asignamos el color del periodo de la noche (18:00h - 23:59h)
	let fondo = colorFondo[3];
	// Asignamos el color del periodo de madrugada (00:00h - 05:59h)
	if (hora <= 5) {
		fondo = colorFondo[0];
	}
	// Asignamos el color del periodo de mañana (06:00h - 11:59h)
	else if (hora <= 11) {
		fondo = colorFondo[1];
	}
	// Asignamos el color del periodo de tarde (12:00h - 17:59h)
	else if (hora <= 17) {
		fondo = colorFondo[2];
	}
	return fondo;
}

// Función que pinta la figura en las coordenadas y con el ángulo indicado.
function pintarFigura(figura, x, y, angulo) {
	// Definición de valor constante para el tamaño de las figuras.
	const tamano = 6;
	// Comenzamos un grupo de dibujo propio para la figura.
	push();
	// Trasladamos el sistema de coordenadas a la posición de coordenadas indicada por parametro. 
	translate(x, y);
	// Rotamos para que la figura quede alineada.
	rotate(angulo);
	switch (figura) {
		// Pintamos un círculo
		case 0: circle(0, 0, tamano); break;
		case 1:
			// Centramos la posción donde irá el cuadrado.
			rectMode(CENTER);
			// Pintamos un cuadrado.
			rect(0, 0, tamano, tamano);
			break;
		// Pintamos el cuadrado de tal manera que una punta mire hacia fuera y las dos otras dos 
		// en línea al perímetro que se forma.
		case 2: triangle(tamano / 1.5, 0, -tamano / 1.5, -tamano / 1.5, -tamano / 1.5, tamano / 1.5); break;
	}
	// Finalizamos el grupo de dibujo.
	pop();
}

// Función que dibuja el título de la aplicación por pantalla.
function pintarTítuloExtension() {
	textFont(fuenteNeue);
	fill(255);
	textSize(18);
	textAlign(LEFT, BOTTOM);
	text("Alarma Creativa", 100, 45);
}

// Función que crear todos los elementos UI en la aplicación.
function generarInterfaz(){
	// Creación de un elemento formulario que contendrá todos los campos de entrada.
	contenedorCamposAlarma = createElement('form').class("formulario-alarma");
	// Creación de un contenedor para el label y el input de las horas.
	let grupoCampoHora = createElement('div').class("grupo-input");
	// Creación de un elemento label para la hora.
	let labelHoras = createElement('label', 'Hora').attribute('for', 'hora');
	// Creación de un elemento input de tipo number para que el usuario pueda indicar la hora de la alarma.
	inputHoras = createInput('', 'number').id('hora').attribute('name', 'hora')
						// Añadimos valores mínimos y máximos si el usuario usa las flechas del input.
						.attribute('min', '0').attribute('max', '23');
	// Asignamos el input y el label como hijos del contenedor de la hora.
	grupoCampoHora.child(labelHoras);
	grupoCampoHora.child(inputHoras);
	// Creación de un contenedor para el label y el input de los minutos.
	let grupoCampoMinuto = createElement('div').class("grupo-input");
	// Creación de un elemento label para los minutos.
	let labelMinuto = createElement('label', 'Minutos').attribute('for', 'minutos');
	// Creación de un elemento input de tipo number para que el usuario pueda indicar los minutos de la alarma.
	inputMinuto = createInput('', 'number').id('minutos').attribute('name', 'minutos')
						// Añadimos valores mínimos y máximos si el usuario usa las flechas del input.
						.attribute('min', '0').attribute('max', '59'); 
	// Asignamos el input y el label como hijos del contenedor de los minutos.
	grupoCampoMinuto.child(labelMinuto);
	grupoCampoMinuto.child(inputMinuto);
	// Creación de un contenedor para el label y el input de los minutos.
	let grupoCampoSegundo = createElement('div').class("grupo-input");
	// Creación de un elemento label para los segundos.
	let labelSegundo = createElement('label', 'Segundos').attribute('for', 'segundos');
	// Creación de un elemento input de tipo number para que el usuario pueda indicar los segundos de la alarma.
	inputSegundo = createInput('', 'number').id('segundos').attribute('name', 'segundos')
						// Añadimos valores mínimos y máximos si el usuario usa las flechas del input.
						.attribute('min', '0').attribute('max', '59');
	// Asignamos el input y el label como hijos del contenedor de los segundos.
	grupoCampoSegundo.child(labelSegundo);
	grupoCampoSegundo.child(inputSegundo);
	// Creación de un contenedor para el interruptor que activa o desactiva la alarma.
	let grupoCampoInterruptor = createElement('div').class("grupo-input"); 
	// Creación de un elemento checkbox con una clase de estilos para que tenga ese aspecto de interruptor.
	inputInterruptor = createCheckbox().class('switch');
	// Creación de un elemento span para añadirlo como parte del interruptor.
	let spanInterruptor = createSpan('').class('slider round');
	// Asignamos los distintos elementos como hijos de sus padres.
	inputInterruptor.child(spanInterruptor);
	grupoCampoInterruptor.child(inputInterruptor)
	contenedorCamposAlarma.child(grupoCampoHora);
	contenedorCamposAlarma.child(grupoCampoMinuto);
	contenedorCamposAlarma.child(grupoCampoSegundo);
	contenedorCamposAlarma.child(grupoCampoInterruptor);
	// Creación de un elemento botón para que tenga la función de desactivar la alarma cuando ésta se activa.
	botonApagarAlarma = createButton('Desactivar alarma');
	// Lo dejamos en oculto.
	botonApagarAlarma.hide();
	// Aignamos la función de desactivar la alarma cuando el usuario presione el botón. 
	botonApagarAlarma.mousePressed(desactivarAlarma);
	// Cuando alguno de los campos del formulario cambien, se ejecutará la función que actualiza los valores almacenados en el navegador.
	inputHoras.changed(actualizarInformacionFormularioAlerta);
	inputMinuto.changed(actualizarInformacionFormularioAlerta);
	inputSegundo.changed(actualizarInformacionFormularioAlerta);
	inputInterruptor.changed(actualizarInformacionFormularioAlerta);
}

// Función que gestiona el almacenamiento de la información de la aplicación en el navegador.
function actualizarInformacionFormularioAlerta(){
	// Validamos los campos que ha establecido el usuario manualmente. Si alguno de ellos se sale de rango, se pondrá a 0 si este es negativo
	// o al máximo permitido si el valor es superior.
	inputHoras.value(establecerTiemposValidos(inputHoras.value(), 23));
	inputMinuto.value(establecerTiemposValidos(inputMinuto.value(), 59));
	inputSegundo.value(establecerTiemposValidos(inputSegundo.value(), 59));
	// Almacenamos los valores en el navegador.
	storeItem('hora', inputHoras.value());
	storeItem('minutos', inputMinuto.value());
	storeItem('segundos', inputSegundo.value());
	storeItem('activada', inputInterruptor.checked());
}

// Función que se encarga de recuperar los valores almacenados en el navegador. 
function comprobarYAsignarValoresStore(){
	inputHoras.value(obtenerValorStoreOValorPorDefecto('hora'));
	inputMinuto.value(obtenerValorStoreOValorPorDefecto('minutos'));
	inputSegundo.value(obtenerValorStoreOValorPorDefecto('segundos'));
	inputInterruptor.checked(obtenerValorStoreOValorPorDefecto('activada'));
}

// Función que comprueba si el valor introducido es correcto para evitar incoherencias.
function establecerTiemposValidos(valor, maximo){
	// Si el valor excede el máximo, pondremos el máximo valor permitido.
	if(valor > maximo){
		valor = maximo;
	}
	// Si el valor es negativo, podremos 0 como valor.
	else if(valor < 0){
		valor = 0;
	}
	return valor;
}

// Recuperamos los valores almacenados en el navegador. Si alguno es undefined, devolveremos por defecto 0.
function obtenerValorStoreOValorPorDefecto(variableStore){
	return (getItem(variableStore)) ? getItem(variableStore) : 0;
}

// Función que muestra por pantalla el aviso de la alarma.
function pintarSenalAlarma(){
	// Aplicamos el efecto cada medio segundo aproximadamente.
	if(frameCount % 60 < 30){
		push();
		fill('#FFD166');
		circle(width / 2, height / 2, 15);
		strokeWeight(3);
		noFill();
		stroke('#FFB703');
		circle(width / 2, height / 2, 83);
		stroke('#FB8500');
		circle(width / 2, height / 2, 127);
		stroke('#E63946');
		circle(width / 2, height / 2, 173);
		pop();
	}
}

// Función que comprueba si la alarma debe activarse
function controlActivacionAlarma(hora, minutos, segundos){
	// Si el usuario ha activado la alarma y las horas, minutos y segundos coinciden, activamos la alarma.
	if(inputInterruptor.checked() && hora == inputHoras.value() && minutos == inputMinuto.value() && segundos == inputSegundo.value()){
		alarmaActivada = true;
		// Comprobamos que el sonido se ha cargado y si no se está ejecutando. 
		// Si esta condición se cumple, activamos el sonido. Lo hacemos en este punto para que 
		// no se esté comprobando continuamente en el bucle draw.
		if (sonidoAlarma && !sonidoAlarma.isPlaying()) {
			sonidoAlarma.loop(true);
			sonidoAlarma.play();
		}
	}
}

// Función que desactiva la alarma. Se ejecuta como un callback de la función asignada al botón.
function desactivarAlarma(){
	alarmaActivada = false;
	botonApagarAlarma.hide(); // Ocultamos el botón de desactivación de la alarma.
	// Mostramos el formulario de nuevo. Lo hacemos así y no con la función show porque en los estilos lo tengo definido como display: flex. 
	// Con display: block se desajusta visualmente el formulario.
	contenedorCamposAlarma.style('display', 'flex');
	// Paramos la música.
	sonidoAlarma.stop();
}