import React from "react";
import { Link as RouterLink } from "react-router-dom";
import { Box, Button, Heading, Text } from "@chakra-ui/react";

const Home = () => {
  return (
    <Box textAlign="center" mt={10}>
      <Heading as="h1" size="2xl" mb={4}>
        ⚽ Bienvenido a Proyecto Fútbol React
      </Heading>
      <Text fontSize="lg" mb={6}>
        Consulta equipos, estadísticas y haz tus predicciones.
      </Text>
      <Button as={RouterLink} to="/teams" colorScheme="blue" size="lg">
        Ver Equipos
      </Button>
    </Box>
  );
}

export default Home;
