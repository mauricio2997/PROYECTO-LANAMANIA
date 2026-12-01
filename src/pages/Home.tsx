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
import heroAlpaca from '../assets/hero-alpaca.jpg'

function Home() {
  const destacados = products.slice(0, 3)

  return (
    <>
        <Box
          bgImage={`linear-gradient(rgba(0, 0, 0, 0.50), rgba(0, 0, 0, 0.50)), url(${heroAlpaca})`}
          bgSize="cover"
          bgPosition="center"
          bgRepeat="no-repeat"
          color="white"
          py={{ base: 20, md: 32 }}
        >
        <Container maxW="container.xl">
          <VStack spacing={6} textAlign="center">
            <Text
              color="orange.200"
              fontWeight="bold"
              letterSpacing="widest"
            >
              LANAMANIA
            </Text>

            <Heading
              size="2xl"
              maxW="800px"
            >
              Lanas para darle vida a tus ideas
            </Heading>

            <Text
              fontSize="xl"
              maxW="650px"
              color="whiteAlpha.900"
            >
              Descubre fibras, colores y texturas para crear tu próximo
              proyecto de tejido.
            </Text>

            <Button
              as={RouterLink}
              to="/productos"
              colorScheme="orange"
              size="lg"
            >
              Explorar productos
            </Button>
          </VStack>
        </Container>
      </Box>

      <Container maxW="container.xl" py={16}>
        <Heading textAlign="center" mb={10}>
          Productos destacados
        </Heading>

        <SimpleGrid
          columns={{ base: 1, md: 3 }}
          spacing={8}
        >
          {destacados.map((product) => (
            <Box
              key={product.id}
              borderWidth="1px"
              borderRadius="xl"
              overflow="hidden"
              transition="0.2s"
              _hover={{
                transform: 'translateY(-5px)',
                shadow: 'lg'
              }}
            >
              <Image
                src={product.imagen}
                alt={product.nombre}
                width="100%"
                height="260px"
                objectFit="contain"
                p={4}
              />

              <Box p={6}>
                <Heading size="md" mb={2}>
                  {product.nombre}
                </Heading>

                <Text color="gray.500" mb={3}>
                  {product.composicion}
                </Text>

                <Text
                  fontSize="xl"
                  fontWeight="bold"
                  mb={5}
                >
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
              </Box>
            </Box>
          ))}
        </SimpleGrid>

        <Box textAlign="center" mt={10}>
          <Button
            as={RouterLink}
            to="/productos"
            variant="outline"
            colorScheme="orange"
          >
            Ver todos los productos
          </Button>
        </Box>
      </Container>
    </>
  )
}

export default Home