import { useState } from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";
import { StatusBar } from "expo-status-bar";

import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { api } from "@/services/api";
import { styles } from "./styles";

type Deputado = {
  id: number;
  nome: string;
  siglaPartido: string;
  siglaUf: string;
  urlFoto: string;
};

export default function Deputados() {
  const [deputados, setDeputados] = useState<Deputado[]>([]);
  const [carregando, setCarregando] = useState(false);
  const [mensagem, setMensagem] = useState("Toque no botão para consultar a API.");

  async function consultarDeputados() {
    setCarregando(true);
    setMensagem("Consultando a API...");

    try {
      const resposta = await api.get<{ dados: Deputado[] }>("/deputados", {
        params: {
          pagina: 1,
          itens: 20,
          ordem: "ASC",
          ordenarPor: "nome",
        },
      });

      const lista = resposta.data.dados;
      setDeputados(lista);
      setMensagem(`Consulta concluída: ${lista.length} deputados recebidos.`);
    } catch (erro) {
      console.error("Erro ao consultar deputados:", erro);
      setDeputados([]);
      setMensagem("Não foi possível consultar a API. Verifique a conexão e tente novamente.");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <Text style={styles.titulo}>Deputados</Text>
      <Text style={styles.descricao}>Câmara dos Deputados — consulta com Axios</Text>

      <Button
        title={carregando ? "Consultando..." : "Consultar API"}
        onPress={consultarDeputados}
        disabled={carregando}
      />

      <Text style={styles.mensagem}>{mensagem}</Text>

      <FlatList
        data={deputados}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <Card
            nome={item.nome}
            siglaPartido={item.siglaPartido}
            siglaUf={item.siglaUf}
            urlFoto={item.urlFoto}
          />
        )}
        contentContainerStyle={
          deputados.length === 0 ? styles.listaVaziaContainer : styles.listaConteudo
        }
        ItemSeparatorComponent={() => <View style={styles.separador} />}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          carregando ? (
            <View style={styles.vazio}>
              <ActivityIndicator size="large" color="#2c46B1" />
              <Text style={styles.vazioTexto}>Carregando deputados...</Text>
            </View>
          ) : (
            <View style={styles.vazio}>
              <Text style={styles.vazioTexto}>Nenhum deputado carregado ainda.</Text>
            </View>
          )
        }
      />
    </View>
  );
}
