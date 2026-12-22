import { HStack, Image, List, Spinner, Text, Button } from "@chakra-ui/react";
import useGenres from "../hooks/useGenres";
import getCrappedImageURL from "../services/image-url";
import { Genre } from "../hooks/useGenres";

interface Props {
  onSelectGenre: (genre: Genre) => void;
  selectedGenre: Genre | null;
}

const GenreList = ({ onSelectGenre, selectedGenre }: Props) => {
  const { data: genres, isLoading, error } = useGenres();

  if (isLoading) return <Spinner />;

  if (error) return null;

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
            <Button onClick={() => onSelectGenre(genre)} fontWeight={ genre.id === selectedGenre?.id ? "bold" : "normal"} fontSize="md" variant="ghost" borderRadius={8}>
              {genre.name}
            </Button>
          </HStack>
        </List.Item>
      ))}
    </List.Root>
  );
};

export default GenreList;
