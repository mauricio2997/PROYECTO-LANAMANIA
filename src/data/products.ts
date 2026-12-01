import andinaImg from '../assets/products/andina.jpg'
import algodonImg from '../assets/products/algodon.jpg'
import babyImg from '../assets/products/baby.jpg'
import sedaImg from '../assets/products/seda.jpg'

export interface Product {
  id: number
  nombre: string
  precio: number
  composicion: string
  descripcion: string
  colores: number
  imagen: string
}

export const products: Product[] = [
  {
    id: 1,
    nombre: 'Alpaca Andina',
    precio: 24,
    composicion: '60% Alpaca - 40% Lana',
    descripcion: 'Una lana suave y cálida, ideal para prendas de invierno.',
    colores: 12,
    imagen: andinaImg
  },
  {
    id: 2,
    nombre: 'Algodón Natural',
    precio: 20,
    composicion: '100% Algodón',
    descripcion: 'Fibra ligera y fresca para proyectos de primavera y verano.',
    colores: 10,
    imagen: algodonImg
  },
  {
    id: 3,
    nombre: 'Baby Alpaca',
    precio: 32,
    composicion: '100% Baby Alpaca',
    descripcion: 'Fibra muy suave para prendas cómodas y abrigadoras.',
    colores: 8,
    imagen: babyImg
  },
  {
    id: 4,
    nombre: 'Alpaca & Seda',
    precio: 38,
    composicion: '80% Alpaca - 20% Seda',
    descripcion: 'Una mezcla suave y ligera para proyectos especiales.',
    colores: 6,
    imagen: sedaImg
  }
]