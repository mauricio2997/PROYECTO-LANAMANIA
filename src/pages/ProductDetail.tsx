import { Box, Button, Container, Heading, Image, Text, VStack } from '@chakra-ui/react'
import { Link as RouterLink, useParams } from 'react-router-dom'
import { products } from '../data/products'
import { useCartStore } from '../store/cartStore'


function ProductDetail() {
  const { id } = useParams()
  const addToCart = useCartStore((state) => state.addToCart)
  const product = products.find(
    (product) => product.id === Number(id)
  )

  if (!product) {
    return (
      <Container py={10}>
        <Heading>Producto no encontrado</Heading>

        <Button
          as={RouterLink}
          to="/productos"
          colorScheme="orange"
          mt={6}
        >
          Volver a productos
        </Button>
      </Container>
    )
  }

  return (
    <Container maxW="container.lg" py={10}>
      <Box borderWidth="1px" borderRadius="lg" p={8}>
        <VStack align="start" spacing={4}>

          <Image
          src={product.imagen}
          alt={product.nombre}
          width="100%"
          maxHeight="400px"
          objectFit="contain"
          borderRadius="md"
          />

          <Heading>{product.nombre}</Heading>

          <Text color="gray.600">
            {product.composicion}
          </Text>

          <Text>
            {product.descripcion}
          </Text>

          <Text>
            {product.colores} colores disponibles
          </Text>

          <Text fontSize="2xl" fontWeight="bold">
            S/ {product.precio.toFixed(2)}
          </Text>

          <Button
          colorScheme="orange"
          onClick={() => addToCart(product)}
          >
          Agregar al carrito
         </Button>

          <Button
            as={RouterLink}
            to="/productos"
            variant="outline"
          >
            Volver a productos
          </Button>
        </VStack>
      </Box>
    </Container>
  )
}

export default ProductDetail