import { useState } from "react";
import { Image, Text, View } from "react-native";

import { styles } from "./styles";

type Props = {
  nome: string;
  siglaPartido: string;
  siglaUf: string;
  urlFoto?: string;
};

function getIniciais(nome: string): string {
  const partes = nome.trim().split(/\s+/).filter(Boolean);
  if (partes.length === 0) return "?";
  if (partes.length === 1) return partes[0].slice(0, 2).toUpperCase();
  return `${partes[0][0]}${partes[partes.length - 1][0]}`.toUpperCase();
}

export function Card({ nome, siglaPartido, siglaUf, urlFoto }: Props) {
  const [erroImagem, setErroImagem] = useState(false);
  const mostrarFoto = Boolean(urlFoto) && !erroImagem;

  return (
    <View style={styles.container}>
      {mostrarFoto ? (
        <Image
          source={{ uri: urlFoto }}
          style={styles.foto}
          resizeMode="cover"
          onError={() => setErroImagem(true)}
          accessibilityLabel={`Foto de ${nome}`}
        />
      ) : (
        <View style={styles.fotoPlaceholder} accessibilityLabel={`Iniciais de ${nome}`}>
          <Text style={styles.iniciais}>{getIniciais(nome)}</Text>
        </View>
      )}

      <View style={styles.info}>
        <Text style={styles.nome} numberOfLines={2}>
          {nome}
        </Text>
        <View style={styles.meta}>
          <View style={styles.badge}>
            <Text style={styles.badgeTexto}>{siglaPartido}</Text>
          </View>
          <Text style={styles.uf}>{siglaUf}</Text>
        </View>
      </View>
    </View>
  );
}
