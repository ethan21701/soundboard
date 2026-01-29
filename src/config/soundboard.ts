/*
 * =============================================
 *   HOW TO ADD A FRIEND TO THE SOUNDBOARD
 * =============================================
 *
 * 1. Add their photo to:    public/photos/  (any format: .png, .jpg, .webp, .svg)
 * 2. Add a sound file to:   public/sounds/  (any format: .mp3, .wav, .ogg)
 * 3. Add an entry to the SOUNDBOARD_CONFIG array below:
 *
 *    {
 *      name: "Their Name",
 *      photo: "/photos/their-photo.jpg",
 *      sound: "/sounds/their-sound.mp3",
 *      color: "#ff00ff",  // pick any hex color for their glow effect
 *    },
 *
 * 4. Save the file. The dev server hot-reloads. Done.
 *
 * TIPS:
 * - Square photos work best (they get cropped to a circle)
 * - Short sounds (under 3 seconds) are the funniest
 * - You can reuse any of the built-in sounds from public/sounds/
 * - You can assign the same sound to multiple friends
 */

export interface SoundButtonConfig {
  /** Display name (shown under the photo) */
  name: string;
  /** Path to photo in public/ — e.g. "/photos/jake.png" */
  photo: string;
  /** Path to sound in public/ — e.g. "/sounds/vine-boom.mp3" */
  sound: string;
  /** Accent color for the glow/border effect (any valid CSS hex color) */
  color?: string;
}

export const SOUNDBOARD_CONFIG: SoundButtonConfig[] = [
  {
    name: "Friend 1",
    photo: "/photos/friend-1.jpeg",
    sound: "/sounds/vine-boom.mp3",
    color: "#ff00ff",
  },
  {
    name: "Friend 2",
    photo: "/photos/friend-2.jpeg",
    sound: "/sounds/bruh.mp3",
    color: "#00ffff",
  },
  {
    name: "Friend 3",
    photo: "/photos/friend-3.jpeg",
    sound: "/sounds/sus.mp3",
    color: "#ff6600",
  },
  {
    name: "Friend 4",
    photo: "/photos/friend-4.jpeg",
    sound: "/sounds/emotional-damage.mp3",
    color: "#ffff00",
  },
  {
    name: "Friend 5",
    photo: "/photos/friend-5.jpeg",
    sound: "/sounds/wombo-combo.mp3",
    color: "#00ff00",
  },
  {
    name: "Friend 6",
    photo: "/photos/friend-6.jpeg",
    sound: "/sounds/among-us.mp3",
    color: "#ff0066",
  },
  {
    name: "Friend 7",
    photo: "/photos/friend-7.jpeg",
    sound: "/sounds/taco-bell.mp3",
    color: "#6600ff",
  },
  {
    name: "Friend 8",
    photo: "/photos/friend-8.jpeg",
    sound: "/sounds/anime-wow.mp3",
    color: "#ff3300",
  },
  {
    name: "Friend 9",
    photo: "/photos/friend-9.jpeg",
    sound: "/sounds/fart-meme.mp3",
    color: "#00ff99",
  },
  {
    name: "Friend 10",
    photo: "/photos/friend-10.jpeg",
    sound: "/sounds/metal-pipe.mp3",
    color: "#ff9900",
  },
  {
    name: "Friend 11",
    photo: "/photos/friend-11.jpeg",
    sound: "/sounds/yeet.mp3",
    color: "#cc00ff",
  },
  {
    name: "Friend 12",
    photo: "/photos/friend-12.jpeg",
    sound: "/sounds/mimimimi.mp3",
    color: "#00ccff",
  },
  {
    name: "Friend 13",
    photo: "/photos/friend-13.jpeg",
    sound: "/sounds/oh-no.mp3",
    color: "#ff0099",
  },
  {
    name: "Friend 14",
    photo: "/photos/friend-14.jpeg",
    sound: "/sounds/what-da-dog-doin.mp3",
    color: "#33ff00",
  },
  {
    name: "Friend 15",
    photo: "/photos/friend-15.jpeg",
    sound: "/sounds/baby-laughing.mp3",
    color: "#ffcc00",
  },
];
