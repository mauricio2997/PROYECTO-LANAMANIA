import { Box, Flex, Heading, HStack, Link as ChakraLink } from '@chakra-ui/react'
import { Link as RouterLink } from 'react-router-dom'

function Navbar() {
  return (
    <Box bg="gray.900" color="white" px={8} py={4}>
      <Flex align="center" justify="space-between">
        
        <Heading size="md">
          LANAMANIA
        </Heading>

        <HStack spacing={6}>
          <ChakraLink as={RouterLink} to="/">
            Inicio
          </ChakraLink>

          <ChakraLink as={RouterLink} to="/productos">
            Productos
          </ChakraLink>

          <ChakraLink as={RouterLink} to="/nosotros">
            Nosotros
          </ChakraLink>

          <ChakraLink as={RouterLink} to="/carrito">
            Carrito
          </ChakraLink>

          <ChakraLink as={RouterLink} to="/login">
            Iniciar sesión
          </ChakraLink>
        </HStack>

      </Flex>
    </Box>
  )
}

export default Navbar
