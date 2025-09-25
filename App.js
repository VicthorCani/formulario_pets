// App.js
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { MaskedTextInput } from "react-native-mask-text";

export default function App() {
  // Estados da primeira seção
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [celular, setCelular] = useState("");
  const [nascimento, setNascimento] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmSenha, setConfirmSenha] = useState("");

  // Estados da segunda seção
  const [especie, setEspecie] = useState("");
  const [sexo, setSexo] = useState("");
  const [idade, setIdade] = useState("");
  const [porte, setPorte] = useState("");

  // Validação
  const isFormValid = () => {
    return (
      nome.trim() &&
      email.includes("@") &&
      celular.length === 15 &&
      nascimento.length === 10 &&
      senha.length >= 6 &&
      senha === confirmSenha &&
      especie &&
      sexo &&
      idade &&
      porte
    );
  };

  const handleSubmit = () => {
    if (!isFormValid()) {
      Alert.alert("Atenção", "Por favor, preencha todos os campos corretamente!");
      return;
    }
    Alert.alert("Sucesso!", "Cadastro realizado com sucesso! 🐾");
  };

  // Componente de botão de seleção
  const BotaoSelecao = ({ label, value, selected, onPress, icon }) => (
    <TouchableOpacity
      style={[
        styles.botaoSelecao,
        selected === value && styles.botaoSelecaoAtivo,
      ]}
      onPress={() => onPress(value)}
    >
      {icon && <Ionicons name={icon} size={16} color={selected === value ? "#fff" : "#7E57C2"} style={styles.icon} />}
      <Text style={[
        styles.textoSelecao,
        selected === value && styles.textoSelecaoAtivo,
      ]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView 
        style={styles.scrollView} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <Ionicons name="paw" size={32} color="#7E57C2" />
          <Text style={styles.tituloPrincipal}>Adoção Responsável</Text>
          <Text style={styles.subtitulo}>Preencha seus dados e preferências</Text>
        </View>

        {/* Seção Dados Pessoais */}
        <View style={styles.secao}>
          <View style={styles.cabecalhoSecao}>
            <Ionicons name="person-outline" size={20} color="#7E57C2" />
            <Text style={styles.tituloSecao}>Seus Dados</Text>
          </View>
          
          <TextInput
            style={styles.input}
            placeholder="Nome Completo"
            placeholderTextColor="#999"
            value={nome}
            onChangeText={setNome}
          />

          <TextInput
            style={styles.input}
            placeholder="E-mail"
            placeholderTextColor="#999"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />

          <MaskedTextInput
            mask="(99) 99999-9999"
            style={styles.input}
            placeholder="Celular"
            placeholderTextColor="#999"
            keyboardType="numeric"
            value={celular}
            onChangeText={setCelular}
          />

          <MaskedTextInput
            mask="99/99/9999"
            style={styles.input}
            placeholder="Data de Nascimento"
            placeholderTextColor="#999"
            keyboardType="numeric"
            value={nascimento}
            onChangeText={setNascimento}
          />

          <TextInput
            style={styles.input}
            placeholder="Senha"
            placeholderTextColor="#999"
            secureTextEntry
            value={senha}
            onChangeText={setSenha}
          />

          <TextInput
            style={styles.input}
            placeholder="Confirmar Senha"
            placeholderTextColor="#999"
            secureTextEntry
            value={confirmSenha}
            onChangeText={setConfirmSenha}
          />
        </View>

        {/* Seção Preferências */}
        <View style={styles.secao}>
          <View style={styles.cabecalhoSecao}>
            <Ionicons name="heart-outline" size={20} color="#7E57C2" />
            <Text style={styles.tituloSecao}>Preferências para Adoção</Text>
          </View>

          <Text style={styles.label}>Espécie</Text>
          <View style={styles.linhaBotoes}>
            <BotaoSelecao
              label="Cachorro"
              value="Cachorro"
              selected={especie}
              onPress={setEspecie}
              icon="paw-outline"
            />
            <BotaoSelecao
              label="Gato"
              value="Gato"
              selected={especie}
              onPress={setEspecie}
              icon="logo-octocat"
            />
          </View>

          <Text style={styles.label}>Sexo</Text>
          <View style={styles.linhaBotoes}>
            <BotaoSelecao
              label="Macho"
              value="Macho"
              selected={sexo}
              onPress={setSexo}
            />
            <BotaoSelecao
              label="Fêmea"
              value="Fêmea"
              selected={sexo}
              onPress={setSexo}
            />
          </View>

          <Text style={styles.label}>Idade</Text>
          <View style={styles.linhaBotoes}>
            <BotaoSelecao
              label="Filhote"
              value="Filhote"
              selected={idade}
              onPress={setIdade}
            />
            <BotaoSelecao
              label="Adulto"
              value="Adulto"
              selected={idade}
              onPress={setIdade}
            />
            <BotaoSelecao
              label="Idoso"
              value="Idoso"
              selected={idade}
              onPress={setIdade}
            />
          </View>

          <Text style={styles.label}>Porte</Text>
          <View style={styles.linhaBotoes}>
            <BotaoSelecao
              label="Pequeno"
              value="Pequeno"
              selected={porte}
              onPress={setPorte}
            />
            <BotaoSelecao
              label="Médio"
              value="Médio"
              selected={porte}
              onPress={setPorte}
            />
            <BotaoSelecao
              label="Grande"
              value="Grande"
              selected={porte}
              onPress={setPorte}
            />
          </View>
        </View>

        {/* Botão de Envio */}
        <TouchableOpacity
          style={[styles.botaoEnvio, !isFormValid() && styles.botaoDesabilitado]}
          disabled={!isFormValid()}
          onPress={handleSubmit}
        >
          <Ionicons name="paw" size={22} color="#fff" />
          <Text style={styles.botaoTexto}>Quero Adotar!</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 40,
  },
  header: {
    alignItems: "center",
    marginBottom: 32,
    marginTop: 20,
  },
  tituloPrincipal: {
    fontSize: 28,
    fontWeight: "700",
    color: "#333",
    marginTop: 12,
    marginBottom: 8,
  },
  subtitulo: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
  },
  secao: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  cabecalhoSecao: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  tituloSecao: {
    fontSize: 20,
    fontWeight: "600",
    color: "#333",
    marginLeft: 10,
  },
  input: {
    borderWidth: 1.5,
    borderColor: "#E1E5E9",
    borderRadius: 12,
    padding: 16,
    marginVertical: 6,
    fontSize: 16,
    backgroundColor: "#FCFCFC",
    color: "#333",
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#444",
    marginVertical: 12,
    marginBottom: 16,
  },
  linhaBotoes: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 8,
  },
  botaoSelecao: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "#E1E5E9",
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 18,
    marginRight: 12,
    marginBottom: 12,
    backgroundColor: "#FCFCFC",
  },
  botaoSelecaoAtivo: {
    backgroundColor: "#7E57C2",
    borderColor: "#7E57C2",
  },
  textoSelecao: {
    color: "#666",
    fontWeight: "500",
    fontSize: 14,
  },
  textoSelecaoAtivo: {
    color: "#fff",
    fontWeight: "600",
  },
  icon: {
    marginRight: 6,
  },
  botaoEnvio: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#7E57C2",
    padding: 18,
    borderRadius: 14,
    marginTop: 16,
    shadowColor: "#7E57C2",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  botaoDesabilitado: {
    backgroundColor: "#CCC",
    shadowOpacity: 0,
    elevation: 0,
  },
  botaoTexto: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    marginLeft: 10,
  },
});