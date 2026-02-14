import { useEffect, useState } from "react";
import { getSocket } from "../lib/socket";

export const useSocket = () => {
  const [socket, setSocket] = useState(getSocket());
  useEffect(() => {
    const s = getSocket();
    setSocket(s);
    return () => {
      s.disconnect();
    };
  }, []);
  return socket;
};
