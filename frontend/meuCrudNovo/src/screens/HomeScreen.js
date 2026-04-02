import React, { useEffect, useState, useCallback } from "react";
import { View, Text, FlatList, Button, TextInput } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import styles from "../styles/styles";
import { getPeople, deletePerson } from "../servers/peopleCrud";

export default function HomeScreen({ navigation }) {

  const [people, setPeople] = useState([]);
  const [search, setSearch] = useState('  ');
  const [all, setAll] = useState([]);

  async function loadPeople() {
    const data = await getPeople();
    setPeople(data);
    setAll(data);
  }

  const handleSearch = (text) => {
    setSearch(text);

    if (text.trim() === '') {
    setPeople(all);
    return;
    }

    const filtered = all.filter((item) => {
    const nomeCompleto = `${item.firstName} ${item.lastName}`.toLowerCase();
    return nomeCompleto.includes(text.toLowerCase());
    });

    setPeople(filtered);
};
useFocusEffect(
  useCallback(() => {
      setSearch('');
      loadPeople();
  }, [])
)
/*
  useEffect(() => {
    setSearch(''); tirar o useeffect pq o não atualiza na hora 
    loadPeople();
  }, []);
  */
/*
  const filteredPeople = people.filter((item) =>
    item.firstName.toLowerCase().includes(search.toLowerCase())
  );
*/
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pessoas</Text>

      <TextInput
        placeholder="Buscar pessoa..."
        value={search}
        onChangeText={handleSearch}
        style={{ backgroundColor: "#fff", marginBottom: 10, padding: 8 }}
      />

      <Button
        title="Adicionar Pessoa"
        onPress={() => navigation.navigate("AddEdit")}
      />

      <FlatList
        data={people}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <CardPersonal
            item={item}
            navigation={navigation}
            refresh={loadPeople}
          />
        )}
      />
    </View>
  );
}

function CardPersonal({ item, navigation, refresh }) {
  return (
    <View style={styles.card}>
      <View>
        <Text style={styles.name}>
          {item.firstName} {item.lastName}
        </Text>
        <Text style={styles.email}>{item.email}</Text>
        <Text>{item.phone}</Text>
      </View>

      <View>
        <Button
          title="Editar"
          onPress={() => navigation.navigate("AddEdit", { person: item })}
        />
        <Button
          title="Deletar"
          onPress={async () => {
            await deletePerson(item.id);
            refresh();
          }}
        />
      </View>
    </View>
  );
}