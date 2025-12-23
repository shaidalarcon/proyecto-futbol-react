import React from "react";
import { Box, Heading, Text, Spinner, SimpleGrid } from "@chakra-ui/react";
import useFetchData from "../hooks/useFetchData";
import CardTeam from "../components/CardTeam";

const Teams = () => {
  const { data, loading, error } = useFetchData(
    "http://localhost:3001/api/teams"
  );

  if (loading) 
   return (
    <Box textAlign="center" mt={10}>
      <Spinner size="xl" color="blue.500"/>
    </Box>
  );
  
  if (error) 
    return (
      <Box textAlign="center" mt={10}>
        <Text color="red.500">Error cargando equipos: {error}</Text>
      </Box>
    );

  return (
    <Box p={6}>
      <Heading as="h2" size="xl" mb={6} textAlign="center">
        Equipos: Liga Escocesa
      </Heading>
      <SimpleGrid columns={[1, 2, 3, 4]} spacing={6}>
        {data?.data?.map((team) => (
          <CardTeam key={team.id} team={team} />
        ))}
      </SimpleGrid>
    </Box>
  );
};

export default Teams;
