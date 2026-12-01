import { Box, Button, Container, Heading, Text, VStack } from '@chakra-ui/react'
import { Link as RouterLink } from 'react-router-dom'

function Home() {
  return (
    <Box>
      <Box bg="orange.50" py={24}>
        <Container maxW="container.xl">
          <VStack spacing={6} align="start">
            <Heading size="2xl">
              Encuentra la lana para tu próximo proyecto
            </Heading>

            <Text fontSize="xl" maxW="600px" color="gray.455">
              Descubre nuestra selección de lanas y fibras para crear
              proyectos únicos y a tu medida.
            </Text>

            <Button
              as={RouterLink}
              to="/productos"
              colorScheme="orange"
              size="lg"
            >
              Ver productos
            </Button>
          </VStack>
        </Container>
      </Box>
    </Box>
  )
}

export default Home