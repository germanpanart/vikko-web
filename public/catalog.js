const SABORES={
"Dulces de leche":["Dulce de leche","Dulce de leche c/ nueces","Dulce de leche granizado","Dulce de leche Kirschen","Súper dulce de leche","Dulce de leche c/ merengue"],
"Chocolates":["Chocolate","Choco amargo","Choco c/ almendras","Choco blanco dulce","Choco Dubai","Choco Ferrero Rocher","Choco suizo","Chocolate blanco c/ tofi","Chocolate marroc","Chocolate Kirschen"],
"Cremas":["Americana","Americana Reyna","Alfajor blanco c/ dulce de leche","Alfajor rastafari","Cheesecake c/ maracuyá","Chocotorta","Crema de almendras","Crema del cielo","Crema arco iris","Crema Oreo c/ dulce de leche","Oreo","Flan c/ dulce de leche","Frutos del bosque","Granizado","Mantecol c/ dulce de leche","Mascarpone c/ frutos del bosque","Menta granizada","Pistacchio","Tiramisú","Tramontana","Sambayón","Vainilla"],
"Frutales a la crema":["Banana split","Coco split","Frutilla a la crema","Cereza a la crema","Banana","Capuchino","Quinotos al whisky","Crema rusa"],
"Naturales al agua":["Ananá frutado","Durazno frutado","Frutilla frutada","Frambuesa","Limón","Limón patagónico"]
};
// loc:1 = solo en el local (no se puede pedir con envío)
// t:'sab' elige sabores (max), t:'var' elige una variante, sin t: directo
const CATALOGO=[
{cat:"Helado artesanal",items:[
 {id:"kg1",n:"1 kg",p:18000,t:"sab",max:4},
 {id:"kg12",n:"1/2 kg",p:10000,t:"sab",max:3},
 {id:"kg14",n:"1/4 kg",p:6000,t:"sab",max:3},
 {id:"kg18",n:"1/8 kg",p:5000,t:"sab",max:2},
 {id:"cs",loc:1,n:"Cono simple",p:2500,t:"sab",max:2},
 {id:"cd",loc:1,n:"Cono doble",p:3500,t:"sab",max:3},
 {id:"vc",n:"Vaso chico",p:3200,t:"sab",max:2},
 {id:"vm",n:"Vaso mediano",p:4500,t:"sab",max:3},
 {id:"cu",loc:1,n:"Cucurucho",p:5000,t:"sab",max:3}]},
{cat:"Palitos y bombones",items:[
 {id:"pa",n:"Palito de agua",p:500,t:"var",v:["Ananá","Limón","Naranja","Uva"]},
 {id:"pc",n:"Palito crema",p:1100,t:"var",v:["Americana/Frutilla","Choco/Dulce de leche","Choco/Vainilla"]},
 {id:"pg",n:"Palito granizado",p:1200},
 {id:"joy",n:"Joy",p:1300,t:"var",v:["Americana/Dulce de leche","Americana/Frutilla","Choco/Vainilla"]},
 {id:"cuo",n:"Cuore",p:1900,t:"var",v:["Blanco","Negro"]},
 {id:"bb",n:"Bombón",p:1300,t:"var",v:["Americana","Dulce de leche"]},
 {id:"bc",n:"Bombón crocante",p:1400},
 {id:"max",n:"Max",p:2300,t:"var",v:["Choco c/ avellanas","Dulce de leche","Frutos rojos"]},
 {id:"flow",n:"Cono Flow",p:2700,t:"var",v:["Americana","Chocolate","Dulce de leche"]},
 {id:"tac",n:"Tacita 125 g",p:3000}]},
{cat:"Potes y baldes",items:[
 {id:"p750c",n:"Pote 750 clásico",p:8900,t:"var",v:["Americana","Frutilla","Chocolate","Limón","Dulce de leche"]},
 {id:"p750p",n:"Pote 750 premium",p:9700,t:"var",v:["Crema granizada","Crema cookies","Tramontana","Menta granizada","Mascarpone c/ frutos rojos","Dulce de leche granizado","Mantecol","Choco c/ avellanas","Banana split"]},
 {id:"b3",n:"Balde 3 litros",p:20000},
 {id:"b5",n:"Balde 5 litros",p:0,enc:1}]},
{cat:"Postres",items:[
 {id:"alm",n:"Almendrado",p:2700},
 {id:"besc",n:"Bombón escocés",p:3500},
 {id:"bsui",n:"Bombón suizo",p:2700},
 {id:"tri",n:"Tricolor",p:2300}]},
{cat:"Tortas (8 a 10 porciones)",items:[
 {id:"tfr",n:"Torta Fragola",p:27000},
 {id:"tor",n:"Torta Oreo",p:27000},
 {id:"tti",n:"Torta Tiramisú",p:27000},
 {id:"tta",n:"Torta Tartufo",p:27000},
 {id:"tch",n:"Chocotorta",p:27000}]}
];
const $p=n=>n?$m(n):"A consultar";
const $m=n=>"$"+Math.round(n).toLocaleString("es-AR");
