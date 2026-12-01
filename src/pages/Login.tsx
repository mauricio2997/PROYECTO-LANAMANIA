import { useState } from 'react'
import {
  Box,
  Button,
  Container,
  FormControl,
  FormLabel,
  Heading,
  Input,
  Text,
  VStack
} from '@chakra-ui/react'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem('usuario') !== null
  )

  const handleLogin = () => {
    if (email === '' || password === '') {
      return
    }

    localStorage.setItem('usuario', email)
    setIsLoggedIn(true)
  }

  const handleLogout = () => {
    localStorage.removeItem('usuario')
    setIsLoggedIn(false)
    setEmail('')
    setPassword('')
  }

  if (isLoggedIn) {
    return (
      <Container maxW="md" py={10}>
        <VStack spacing={5}>
          <Heading>Sesión iniciada</Heading>

          <Text>
            Bienvenido, {localStorage.getItem('usuario')}
          </Text>

          <Button colorScheme="red" onClick={handleLogout}>
            Cerrar sesión
          </Button>
        </VStack>
      </Container>
    )
  }

  return (
    <Container maxW="md" py={10}>
      <Box borderWidth="1px" borderRadius="lg" p={8}>
        <VStack spacing={5}>
          <Heading>Iniciar sesión</Heading>

          <FormControl>
            <FormLabel>Correo electrónico</FormLabel>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="correo@ejemplo.com"
            />
          </FormControl>

          <FormControl>
            <FormLabel>Contraseña</FormLabel>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Contraseña"
            />
          </FormControl>

          <Button
            colorScheme="orange"
            width="100%"
            onClick={handleLogin}
          >
            Ingresar
          </Button>
        </VStack>
      </Box>
    </Container>
  )
}

export default Login