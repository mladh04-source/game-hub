import { HStack, Switch } from "@chakra-ui/react";
import { useState } from "react";

const ColorModeSwitch = () => {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <HStack>
      <Switch.Root
        checked={darkMode}
        colorPalette="green"
        onCheckedChange={({ checked }) => {
          setDarkMode(checked);
          document.documentElement.classList.toggle("dark", checked);
          document.documentElement.classList.toggle("light", !checked);
        }}
      >
        <Switch.HiddenInput />
        <Switch.Control />
        <Switch.Label>Dark Mode</Switch.Label>
      </Switch.Root>
    </HStack>
  );
};

export default ColorModeSwitch;
