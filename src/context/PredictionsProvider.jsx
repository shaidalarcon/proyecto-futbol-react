import React, { useState } from "react";
import { PredictionsContext } from "./PredictionsContext";

const PredictionsProvider = ({ children }) => {
  const [predictions, setPredictions] = useState([]);

  const addPrediction = (newPrediction) => {
    setPredictions((prev) => [...prev, { ...newPrediction, id: Date.now() }]);
  };

  const removePrediction = (id) => {
    setPredictions((prev) => prev.filter((pred) => pred.id !== id));
  };
  
  return (
    <PredictionsContext.Provider 
      value={{ predictions, addPrediction, removePrediction }}
    >
      {children}
    </PredictionsContext.Provider>
  );
};

export default PredictionsProvider;
