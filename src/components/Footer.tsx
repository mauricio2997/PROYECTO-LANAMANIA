import { Box, Container, Text, VStack } from '@chakra-ui/react'

function Footer() {
  return (
    <Box bg="gray.900" color="white" mt={12} py={8}>
      <Container maxW="container.xl">
        <VStack spacing={2}>
          <Text fontWeight="bold">
            LANAMANIA
          </Text>

          <Text fontSize="sm" color="gray.400">
            Lanas y fibras para tus proyectos de tejido.
          </Text>

          <Text fontSize="sm" color="gray.400">
            © 2026 LANAMANIA
          </Text>
        </VStack>
      </Container>
    </Box>
  )
}

export default Footer