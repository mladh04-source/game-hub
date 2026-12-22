
import { Button, Menu, Portal } from "@chakra-ui/react";
import usePlatforms from "../hooks/usePlatforms";
import { Platform } from "../hooks/usePlatforms";

interface Props {
  onselectPlatform: (platform: Platform) => void;
  selectedPlatform: Platform | null;
}

const PlatformSelector = ({ onselectPlatform, selectedPlatform }: Props) => {
  const { data, error } = usePlatforms();

  if (error) return null;

  return (
    <Menu.Root>
      <Menu.Trigger asChild>
        <Button variant="outline" fontSize="md" fontWeight="normal" borderRadius={8} marginBottom={4}>
          {selectedPlatform?.name || "Platforms"}
        </Button>
      </Menu.Trigger>

      <Portal>
        <Menu.Positioner>
          <Menu.Content>
            {data.map(platform => (
              <Menu.Item onClick={ () => onselectPlatform(platform) } key={platform.id} value={platform.slug}>
                {platform.name}
              </Menu.Item>
            ))}
            </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  );
};

export default PlatformSelector;
