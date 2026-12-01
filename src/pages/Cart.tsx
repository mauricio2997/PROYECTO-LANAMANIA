import {
  Box,
  Button,
  Container,
  Heading,
  Image,
  Text,
  VStack
} from '@chakra-ui/react'
import { useCartStore } from '../store/cartStore'

function Cart() {
  const items = useCartStore((state) => state.items)
  const removeFromCart = useCartStore((state) => state.removeFromCart)
  const total = items.reduce(
  (acumulador, item) => acumulador + item.precio * item.cantidad,
  0
)

  return (
    <Container maxW="container.lg" py={10}>
      <Heading mb={8}>Mi carrito</Heading>

      {items.length === 0 ? (
        <Text>Tu carrito está vacío.</Text>
      ) : (
        <VStack spacing={5} align="stretch">
          {items.map((item) => (
            <Box
              key={item.id}
              borderWidth="1px"
              borderRadius="lg"
              p={5}
            >
              <Image
                src={item.imagen}
                alt={item.nombre}
                width="120px"
                height="120px"
                objectFit="contain"
                mb={4}
              />
              <Box
                borderTopWidth="1px"
                pt={5}
                mt={5}
              >
                <Heading size="md">
                  Total: S/ {total.toFixed(2)}
                </Heading>
              </Box>  
              <Heading size="md">
                {item.nombre}
              </Heading>

              <Text>
                Precio: S/ {item.precio.toFixed(2)}
              </Text>

              <Text>
                Cantidad: {item.cantidad}
              </Text>

              <Text fontWeight="bold">
                Subtotal: S/ {(item.precio * item.cantidad).toFixed(2)}
              </Text>

              <Text fontWeight="bold">
                Subtotal: S/ {(item.precio * item.cantidad).toFixed(2)}
              </Text>

              <Button
                colorScheme="red"
                mt={3}
                onClick={() => removeFromCart(item.id)}
              >
                Eliminar
              </Button>
            </Box>
          ))}
        </VStack>
      )}
    </Container>
  )
}

export default Cart