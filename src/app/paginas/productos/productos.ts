
import { Component } from '@angular/core';
import { Producto } from '../../../models/producto';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-productos',
  imports: [CommonModule],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class Productos {
Productos: Producto[]=[
  {id: 1,
  nombre:"Shampoo",
  categoria: "producto Capilar",
  precio: 2500,
  stock: 5,
  descripcion: "Este shampoo tiene una fórmula con poderosos ingredientes que se absorben y actúan rápidamente, nutre el cabello desde la raíz hasta las puntas para hacerlo 5 veces más fuerte y brillante durante todo el día",
  disponibilidad: true,
  imagen: "assets/shampoo1.webp"
  },
  
  {
  id: 2,
  nombre:"Acondicionador",
  categoria: "producto Capilar",
  precio: 3000,
  stock: 3,
  descripcion: "Acondicionador con ingredientes nutritivos que controlan el frizz. Decile adiós al frizz con Elvive Dream Liso.",
  disponibilidad: true,
  imagen:"assets/acondicionador1.webp"
},

{
  
  id: 3,
  nombre:"Aceite",
  categoria: "producto Capilar",
  precio: 5000,
  stock: 4,
  descripcion: "tratamiento en aceite que brinda un cuidado extra, aporta nutrición y suavidad para el pelo seco.",
  disponibilidad: true,
  imagen:"assets/aceite1.avif"
},

{
id: 4,
  nombre:"Fijador",
  categoria: "producto Capilar",
  precio: 4500,
  stock: 6,
  descripcion: "Fijador en aerosol que sirve para mantener un peinado en su lugar por más tiempo, dar un acabado en particular, modelar, fijar el volumen, aplacar el frizz y potenciar el brillo.",
  disponibilidad: true,
  imagen:"assets/fijador1.webp"
},

{
  id: 5,
  nombre:"Serum",
  categoria: "producto Capilar",
  precio: 3000,
  stock: 2,
  descripcion: "Diseñado especialmente para quienes buscan rutinas completas de cuidado capilar, este sérum te brinda 100 horas de suavidad en tan solo 1 minuto. ",
  disponibilidad: true,
  imagen:"assets/serum1.webp"
},

{
  id: 6,
  nombre:"Mascarilla",
  categoria: "producto Capilar",
  precio: 7200,
  stock: 10,
  descripcion: "tratamiento capilar intensivo, diseñado para nutrir profundamente tu pelo, dejándolo suave, manejable y con un brillo espectacular.",
  disponibilidad: true,
  imagen:"assets/mascarilla1.webp"
},

  
]
}
