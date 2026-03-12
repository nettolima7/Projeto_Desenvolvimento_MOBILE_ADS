import React, {useState} from "react";
//useState -> guardar e atualziar os dados na tela
import{
  SafeAreaView, //para evitar que o conteúdo
  // seja sobreposto pela barra de status
  View, //organizar os elementos na tela
  Text, //exibir texto na tela
  TextInput,//campo para digitar texto
  TouchableOpacity,//botão clicável
  FlatList,//exibir uma lista de itens
}from "react-native"
type Tarefa = {
  id: string;
  nome: string;
  concluida: boolean;
};
export default function HomeScreen() {
  const [tarefa, setTarefa] = useState("");
 const [tarefas, setTarefas] =useState<Tarefa[]>([]);
 //criar a função cadastrar
 const addTarefa = () =>{
  const newTarefa = tarefa.trim();
  //impede que o usuário add tarefa vazia
    if (!newTarefa) return;
    setTarefas([
      {
        id: String(Date.now()),       
      nome: newTarefa,
      concluida: false,
      //add nova tarefa sempre ao topo da lista
       ...tarefas,
      }
    ]);
    //limpar o campo de texto
    setTarefa("");
 };
 const markTarefa = (id: string) =>{
  setTarefas(tarefas.map(item =>
    item.id === id ? {...item, concluida: 
      !item.concluida} : item
  )
);
 }
}