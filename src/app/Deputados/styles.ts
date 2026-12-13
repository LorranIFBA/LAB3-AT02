import { Platform, StatusBar, StyleSheet } from "react-native";

const topoSegura = Platform.OS === "android" ? (StatusBar.currentHeight ?? 24) + 16 : 62;

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F2F4F8",
    paddingTop: topoSegura,
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  titulo: {
    fontSize: 26,
    fontWeight: "700",
    color: "#202C50",
  },
  descricao: {
    fontSize: 15,
    color: "#526078",
    marginTop: 8,
    marginBottom: 24,
  },
  mensagem: {
    fontSize: 15,
    color: "#202C50",
    marginVertical: 16,
  },
  listaConteudo: {
    paddingBottom: 16,
  },
  listaVaziaContainer: {
    flexGrow: 1,
    justifyContent: "center",
  },
  separador: {
    height: 12,
  },
  vazio: {
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    gap: 12,
  },
  vazioTexto: {
    fontSize: 14,
    color: "#526078",
    textAlign: "center",
  },
});
