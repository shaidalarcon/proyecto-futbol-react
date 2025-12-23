import React, { useState, useContext } from "react";
import { Box, Heading, Text, Input, Select, Button, VStack, HStack, Card, CardBody, IconButton, useToast } from "@chakra-ui/react";
import { DeleteIcon } from "@chakra-ui/icons";
import { PredictionsContext } from "../context/PredictionsContext";

const Predictions = () => {
  const { predictions, addPrediction, removePrediction } = useContext(PredictionsContext);
  const toast = useToast();

  const [matchName, setMatchName] = useState("");
  const [winner, setWinner] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!matchName || !winner) {
      toast({
        title: "Error",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    addPrediction({ matchName, winner });

    setMatchName("");
    setWinner("");

    toast({
      title: "Predicción guardada",
      status: "success",
      duration: 2000,
      isClosable: true,
    });
  };

  return (
    <Box p={6} maxW="800px" mx="auto">
      <Heading as="h2" size="xl" mb={4} textAlign="center">
        Mis Predicciones
      </Heading>
      <Text fontSize="md" mb={8} textAlign="center">
        Guarda tus pronósticos para los próximos partidos.
      </Text>

      <Box
        as="form"
        onSubmit={handleSubmit}
        p={6}
        borderWidth="1px"
        borderRadius="lg"
        mb={10}
        bg="gray.50"
      >
        <VStack spacing={4}>
          <Box w="full">
            <Text mb={2} fontWeight="bold">Partido (Local vs Visitante)</Text>
            <Input
              placeholder="Ej: Real Madrid vs Barcelona"
              value={matchName}
              onChange={(e) => setMatchName(e.target.value)}
              bg="white"
            />
          </Box>
          <Box w="full">
            <Text mb={2} fontWeight="bold">Tu Ganador</Text>
            <Select
              placeholder="Selecciona ganador"
              value={winner}
              onChange={(e) => setWinner(e.target.value)}
              bg="white"
            >
              <option value="Local">Local</option>
              <option value="Visitante">Visitante</option>
              <option value="Empate">Empate</option>
            </Select>
          </Box>
          <Button type="submit" colorScheme="green" width="full">
            Guardar Predicción
          </Button>
        </VStack>
      </Box>

      <Heading as="h3" size="md" mb={4}>
        Historial ({predictions.length})
      </Heading>
      
      {predictions.length === 0 ? (
        <Text color="gray.500">No hay predicciones guardadas aún.</Text>
      ) : (
        <VStack spacing={3} align="stretch">
          {predictions.map((pred) => (
            <Card key={pred.id} variant="outline">
              <CardBody>
                <HStack justify="space-between">
                  <Box>
                    <Text fontWeight="bold">{pred.matchName}</Text>
                    <Text fontSize="sm">Pronóstico: {pred.winner}</Text>
                  </Box>
                  <IconButton
                    icon={<DeleteIcon />}
                    colorScheme="red"
                    size="sm"
                    onClick={() => removePrediction(pred.id)}
                    aria-label="Borrar predicción"
                  />
                </HStack>
              </CardBody>
            </Card>
          ))}
        </VStack>
      )}
    </Box>
  );
};

export default Predictions;
