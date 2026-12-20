import { Box } from "@chakra-ui/react";
import React from "react";

interface Props {
  children: React.ReactNode;
}

const GameCardContainer = ({ children }: Props) => {
  return (
    <Box border="10px" overflow="hidden" borderRadius="10px">
      {children}
    </Box>
  );
};

export default GameCardContainer;
