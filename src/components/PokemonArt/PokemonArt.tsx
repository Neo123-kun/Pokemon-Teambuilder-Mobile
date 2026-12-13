import { Image, type ImageStyle } from 'expo-image';
import { useState } from 'react';
import type { StyleProp } from 'react-native';
import { artworkUrl, spriteUrl } from '../../services/pokeapi';

type Props = {
  id: number;
  variant?: 'sprite' | 'artwork';
  style?: StyleProp<ImageStyle>;
};

export default function PokemonArt({ id, variant = 'sprite', style }: Props) {
  const [artworkFailed, setArtworkFailed] = useState(false);
  const useArtwork = variant === 'artwork' && !artworkFailed;

  return (
    <Image
      source={{ uri: useArtwork ? artworkUrl(id) : spriteUrl(id) }}
      style={style}
      contentFit="contain"
      transition={150}
      onError={() => {
        if (useArtwork) setArtworkFailed(true);
      }}
    />
  );
}