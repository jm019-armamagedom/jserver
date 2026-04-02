import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#836FFF"
  },

  title: {
    fontSize: 22,
    textAlign: "center",
    marginBottom: 20,
    fontWeight: "bold"
  },

  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5
  },

  name: {
    fontSize: 16,
    fontWeight: "bold"
  },

  email: {
    fontSize: 12,
    color: "gray"
  },

  button: {
    padding: 10,
    backgroundColor: "#cae1ff",
    borderRadius: 5,
    marginTop: 5
  }
});