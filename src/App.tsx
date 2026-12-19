import { Grid, GridItem, Show } from "@chakra-ui/react";

function App() {
  return (
    <Grid
      templateAreas={{ base: `"nav" "main"`, lg: `"nav nav" "aside main"` }}
    >
      <GridItem area="nav" bg="blue">
        Navigation
      </GridItem>
      <GridItem area="aside" bg="green" hideBelow="lg">
        Sidebar
      </GridItem>

      <GridItem area="main" bg="red">
        Main Content
      </GridItem>
    </Grid>
  );
}

export default App;
