import { Easing } from "react-native";

/**
 * The one easing curve for the interface's motion: what enters, settles or answers a tap starts
 * quickly and slows to rest, without overshooting. Only the level bars (`Eq`) keep ease-in-out,
 * since they swing up and down for as long as a recitation plays.
 */
export const ease = Easing.bezier(0.22, 1, 0.36, 1);
