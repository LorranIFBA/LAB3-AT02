import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    padding: 12,
    gap: 14,
  },
  foto: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#E4E8F0",
  },
  fotoPlaceholder: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#E4E8F0",
    alignItems: "center",
    justifyContent: "center",
  },
  iniciais: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2c46B1",
  },
  info: {
    flex: 1,
    gap: 6,
  },
  nome: {
    fontSize: 16,
    fontWeight: "700",
    color: "#202C50",
  },
  meta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  badge: {
    backgroundColor: "#E9EEF9",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  badgeTexto: {
    fontSize: 12,
    fontWeight: "700",
    color: "#2c46B1",
  },
  uf: {
    fontSize: 13,
    fontWeight: "600",
    color: "#526078",
  },
});
