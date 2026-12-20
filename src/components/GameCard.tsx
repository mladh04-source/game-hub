import { Card, Text, Image, Heading } from "@chakra-ui/react";
import type { Game } from "../hooks/useGames";
import PlatformIconList from "./PlatformIconList";

interface Props {
  game: Game;
}

const GameCard = ({ game }: Props) => {
  return (
    <Card.Root border="10px" overflow="hidden" borderRadius="10px">
      <Image src={game.background_image} alt={game.name} />
      <Card.Body>
        <Heading fontSize="xl">{game.name}</Heading>
        <PlatformIconList platforms={game.parent_platforms.map((p) => p.platform)} />
      </Card.Body>
    </Card.Root>
  );
};

export default GameCard;
