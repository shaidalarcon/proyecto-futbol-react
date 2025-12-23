import React from "react";
import { Box, Image, Text, Button, VStack } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";

const CardTeam = ({ team }) => {
  return (
    <Box
      borderWidth="1px"
      borderRadius="lg"
      overflow="hidden"
      p={4}
      textAlign="center"
      shadow="md"
      _hover={{ boxShadow: "xl", transform: "scale(1.02)", transition: "0.2s" }}
    >
      <VStack spacing={4}>
        <Image
          src={team.image_path}
          alt={team.name}
          boxSize="100px"
          objectFit="contain"
          fallbackSrc="https://via.placeholder.com/100?text=No+Logo"
        />
        <Text fontWeight="bold" fontSize="lg">
          {team.name}
        </Text>
        <Text fontSize="sm" color="gray.500">
          Fundado: {team.founded || "N/A"}
        </Text>
        <Button
          as={RouterLink}
          to={`/teams/${team.id}`}
          colorScheme="blue"
          size="sm"
          width="full"
        >
          Ver Detalles
        </Button>
      </VStack>
    </Box>
  );
};

export default CardTeam;
