import {
  Box,
  Container,
  Heading,
  Text,
  VStack
} from '@chakra-ui/react'

function About() {
  return (
    <Container maxW="container.lg" py={12}>
      <Box borderWidth="1px" borderRadius="lg" p={8}>
        <VStack spacing={5} align="start">
          <Heading>Sobre LANAMANIA</Heading>

          <Text fontSize="lg">
            En LANAMANIA encontrarás una selección de lanas y fibras, totalmente
            pensadas para dar vida a tus proyectos de tejido.
          </Text>

          <Text color="gray.600">
            Nuestro catálogo incluye fibras de alpaca, algodón y mezclas
            premium, con diferentes colores y texturas para cada tipo
            de proyecto.
          </Text>

          <Text color="gray.600">
            Queremos qu tu elección de la lana perfecta sea tan sencillo como
            empezar a crear.
          </Text>
        </VStack>
      </Box>
    </Container>
  )
}

export default About