import React from "react";
import { Box, Text, Link } from "@chakra-ui/react";

const Footer = () => {
  return (
    <Box 
      as="footer" 
      bg="blue.600" 
      color="white" 
      py={4} 
      textAlign="center" 
      mt={10}
    >
      <Text fontSize="sm">
        © {new Date().getFullYear()} Proyecto Fútbol React. 
        Desarrollado por Shaida Alarcón.
      </Text>
      <Text fontSize="xs" mt={1} opacity={0.8}>
        Datos proporcionados por <Link href="https://sportmonks.com" isExternal textDecoration="underline">SportMonks API</Link>
      </Text>
    </Box>
  );
};

export default Footer;