import DeviceInfo from 'react-native-device-info';

/**
 * Custom hook that retrieves the current application version.
 *
 * @returns The application version string obtained from DeviceInfo
 *
 */
const useVersion = (): string => {
  return `${DeviceInfo.getVersion()}`;
};

export default useVersion;
