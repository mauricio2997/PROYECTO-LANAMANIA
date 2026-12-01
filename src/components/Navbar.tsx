import { Box, Flex, Heading, HStack, Link as ChakraLink } from '@chakra-ui/react'
import { Link as RouterLink } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'

function Navbar() {
    const items = useCartStore((state) => state.items)

    const cantidadTotal = items.reduce(
    (total, item) => total + item.cantidad,
  0
    )
  return (
        <Box
        bg="gray.900"
        color="white"
        px={{ base: 4, md: 8 }}
        py={4}
        >
        <Flex
            align="center"
            justify="space-between"
            direction={{ base: 'column', md: 'row' }}
            gap={4}
        >
        
        <Heading size="md">
          LANAMANIA
        </Heading>

        <HStack
        spacing={{ base: 3, md: 6 }}
        flexWrap="wrap"
        justify="center"
        >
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
            Carrito ({cantidadTotal})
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
