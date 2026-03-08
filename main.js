// ------------------- ESCENA INICIO -------------------
class Inicio extends Phaser.Scene {

constructor(){
super("Inicio");
}

preload(){

this.load.image("fondoInicio","fondoInicio.jpg");
this.load.image("boton","boton.png");

}

create(){


let fondo=this.add.image(450,300,"fondoInicio");
fondo.setDisplaySize(900,600);

let boton=this.add.image(600,75,"boton")
.setScale(0.3)
.setInteractive();




this.add.text(100,40,"COMIENZA TOCANDO EL BOTON",{
fontSize:"28px",
color:"#ffff00"
});

boton.on("pointerdown",()=>{

this.scene.start("Juego");

});

}

}



// ------------------- ESCENA JUEGO -------------------
class Juego extends Phaser.Scene {

constructor(){
super("Juego");
}

preload(){

this.load.image("raspado","raspado.jpg");
this.load.image("brush","brush.png");

this.load.image("2D","2D.jpg");
this.load.image("noodle","noodle.jpg");
this.load.image("vinilo","vinilo.jpg");
this.load.image("russel","russel.jpg");

}

create(){

this.premios=["2D","noodle","vinilo","russel"];

this.resultados=[];
this.tarjetas=[];
this.descubiertas=0;


// contador circular
this.grafica=this.add.graphics();

this.textoPorcentaje=this.add.text(430,70,"0%",{
fontSize:"28px",
color:"#ffffff"
});


let posiciones=[200,450,700];

for(let i=0;i<3;i++){

let premio=Phaser.Utils.Array.GetRandom(this.premios);

this.resultados.push(premio);

this.add.image(posiciones[i],350,premio).setDisplaySize(200,200);  // Cambiado para evitar sobresalir

let rt = this.add.renderTexture(
posiciones[i],
350,
200,
200
);

// Eliminado el draw redundante: rt.draw("raspado",100,100); 

let capa = this.add.image(100,100,"raspado");
capa.setDisplaySize(200,200);

rt.draw(capa);
capa.destroy();

//let tarjeta=this.add.image(posiciones[i],350,rt);

this.tarjetas.push({
rt: rt,
img: rt,
porcentaje: 0,
descubierta: false
});

}


// raspar
this.input.on("pointermove",(pointer)=>{

if(pointer.isDown){

this.tarjetas.forEach(t=>{

if(t.descubierta) return;

let localX=pointer.x-(t.img.x-100);
let localY=pointer.y-(t.img.y-100);

if(localX>0 && localX<200 && localY>0 && localY<200){

t.rt.erase("brush",localX,localY);

t.porcentaje+=0.5;

this.actualizarCirculo(t.porcentaje);

if(t.porcentaje>90){

t.descubierta=true;
t.img.destroy();

this.descubiertas++;

if(this.descubiertas===3){

this.verificarPremio();

}

}

}

});

}

});

}



// contador circular
actualizarCirculo(p){

this.grafica.clear();

this.grafica.lineStyle(10,0x00ff00);

this.grafica.beginPath();

this.grafica.arc(
450,
80,
40,
Phaser.Math.DegToRad(270),
Phaser.Math.DegToRad(270 + p*3.6),
false
);

this.grafica.strokePath();

this.textoPorcentaje.setText(Math.floor(p)+"%");

}



// verificar premios
verificarPremio(){

let mensaje="";

if(
this.resultados[0]===this.resultados[1] &&
this.resultados[1]===this.resultados[2]
){

mensaje="🎉 GANASTE 🎉";

}else{

mensaje="No te rindas, sigue avanzando";

}

this.add.text(100,150,mensaje,{
fontSize:"40px",
color:"#ffff00"
});

this.botonReiniciar();

}



// boton reiniciar
botonReiniciar(){

let boton=this.add.text(300,520,"INTENTALO DE NUEVO",{
fontSize:"32px",
backgroundColor:"#0058aa",
padding:10
})
.setInteractive();

boton.on("pointerdown",()=>{

this.scene.restart();

});

}

}



// ------------------- CONFIGURACION -------------------
const config={

type:Phaser.AUTO,

width:900,
height:600,

scale:{
mode:Phaser.Scale.FIT,
autoCenter:Phaser.Scale.CENTER_BOTH
},

parent:"game",

scene:[Inicio,Juego]

};

const game = new Phaser.Game(config);