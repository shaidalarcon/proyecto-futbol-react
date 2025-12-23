import React from "react";
import { Link as RouterLink } from "react-router-dom";
import { Box, Flex, Heading, Link } from "@chakra-ui/react";

const Navbar = () => {
  return (
    <Flex
      as="nav"
      align="center"
      justify="space-between"
      p={4}
      bg="blue.600"
      color="white"
    >
      <Heading
        as={RouterLink}
        to="/"
        size="md"
        cursor="pointer"
        _hover={{ color: "gray.200" }}
      >
          ⚽ Proyecto Fútbol React
      </Heading>
      
      <Box>
        <Link as={RouterLink} to="/" mr={4}>
          Inicio
        </Link>
        <Link as={RouterLink} to="/teams" mr={4}>
          Equipos
        </Link>
        <Link as={RouterLink} to="/predictions">
          Predicciones
        </Link>
      </Box>
    </Flex>
  );
};

export default Navbar;
