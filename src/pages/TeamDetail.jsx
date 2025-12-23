import React from "react";
import { useParams, Link as RouterLink } from "react-router-dom";
import { Box, Heading, Text, Image, Spinner, Button, VStack, Container, Badge, Divider } from "@chakra-ui/react";
import { ArrowBackIcon } from "@chakra-ui/icons";
import useFetchData from "../hooks/useFetchData";

const TeamDetail = () => {
  const { id } = useParams();
  
  const { data, loading, error } = useFetchData(
    `http://localhost:3001/api/teams/${id}`
  );

  const team = data?.data;

  if (loading)
    return (
      <Box textAlign="center" mt={20}>
        <Spinner size="xl" color="blue.500" />
      </Box>
    );

  if (error || !team)
    return (
      <Box textAlign="center" mt={20}>
        <Text color="red.500" mb={4}>
          No se pudo cargar la información del equipo.
        </Text>
        <Button as={RouterLink} to="/teams" variant="outline">
          Volver a la lista
        </Button>
      </Box>
    );

  return (
    <Container maxW="container.md" py={10}>
      <Button 
        as={RouterLink} 
        to="/teams" 
        mb={6} 
        leftIcon={<ArrowBackIcon />} 
        variant="ghost"
      >
        Volver a Equipos
      </Button>

      <Box 
        borderWidth="1px" 
        borderRadius="xl" 
        overflow="hidden" 
        shadow="lg" 
        bg="white" 
        p={8} 
        textAlign="center"
      >
        <VStack spacing={6}>
          <Image
            src={team.image_path}
            alt={team.name}
            boxSize="150px"
            objectFit="contain"
            fallbackSrc="https://via.placeholder.com/150"
          />
          
          <Box>
            <Heading as="h1" size="2xl" mb={2}>
              {team.name}
            </Heading>
            <Badge colorScheme="blue" fontSize="1em" p={2} borderRadius="md">
              Código: {team.short_code || "N/A"}
            </Badge>
          </Box>

          <Divider />

          <Box textAlign="left" w="full">
            <Heading as="h3" size="md" mb={4}>
              Información del Club
            </Heading>
            <Text fontSize="lg" mb={2}>
              <strong>Fundado en:</strong> {team.founded || "Dato no disponible"}
            </Text>
            <Text fontSize="lg" mb={2}>
              <strong>País (ID):</strong> {team.country_id}
            </Text>
            <Text fontSize="lg">
              <strong>Estadio:</strong> {team.venue?.name || `ID: ${team.venue_id || "Desconocido"}`}
            </Text>
          </Box>
        </VStack>
      </Box>
    </Container>
  );
};

export default TeamDetail;