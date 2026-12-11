import { breakpoints } from "@libs/globals";
import { useMediaQuery } from "@mantine/hooks";

/**
 * Hook to calculate whether the user is on a mobile device based on screen width.
 */
const useIsMobile = (): boolean => {
  return useMediaQuery(`(max-width: ${breakpoints.md}px)`, false, {
    getInitialValueInEffect: false,
  });
};
export default useIsMobile;
