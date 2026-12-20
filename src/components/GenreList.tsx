import { HStack, Image, List, Text } from "@chakra-ui/react";
import useGenres from "../hooks/useGenres";
import getCrappedImageURL from "../services/image-url";

const GenreList = () => {
  const { data: genres } = useGenres();
  return (
    <List.Root>
      {genres.map((genre) => (
        <List.Item key={genre.id} paddingY="5px">
          <HStack>
            <Image
              boxSize="32px"
              borderRadius={8}
              src={getCrappedImageURL(genre.image_background)}
            />
            <Text fontSize="md">{genre.name}</Text>
          </HStack>
        </List.Item>
      ))}
    </List.Root>
  );
};

export default GenreList;
