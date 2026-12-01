import {
  Box,
  Button,
  Container,
  Heading,
  Image,
  SimpleGrid,
  Text,
  VStack
} from '@chakra-ui/react'
import { Link as RouterLink } from 'react-router-dom'
import { products } from '../data/products'

function Products() {
  return (
    <Container maxW="container.xl" py={10}>
      <Heading mb={8}>Nuestros productos</Heading>

      <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={6}>
        {products.map((product) => (
          <Box
            key={product.id}
            borderWidth="1px"
            borderRadius="lg"
            p={5}
          >
            <VStack align="start" spacing={3}>
              <Image
              src={product.imagen}
              alt={product.nombre}
              width="100%"
              height="220px"
              objectFit="contain"
              borderRadius="md"
              />

              <Heading size="md">
                {product.nombre}
              </Heading>

              <Text color="gray.600">
                {product.composicion}
              </Text>

              <Text>
                {product.colores} colores disponibles
              </Text>

              <Text fontSize="xl" fontWeight="bold">
                S/ {product.precio.toFixed(2)}
              </Text>

              <Button
                as={RouterLink}
                to={`/productos/${product.id}`}
                colorScheme="orange"
                width="100%"
              >
                Ver producto
              </Button>
            </VStack>
          </Box>
        ))}
      </SimpleGrid>
    </Container>
  )
}

export default Products