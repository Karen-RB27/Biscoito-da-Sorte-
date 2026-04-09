import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { Alert, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';


export default function HomeScreen() {
  const [textoFrase, setTextoFrase] = useState('');
  const [img, setImg] = useState(require('../../src/biscoito.png'));
  const [botaoHabilitado, setBotaoHabilitado] = useState(true);

  const frases = [
    'Siga os bons e aprenda com eles.',
    'O bom-senso vale mais do que muito conhecimento.',
    'O riso é a menor distância entre duas pessoas.',
    'Deixe de lado as preocupações e seja feliz.',
    'Realize o óbvio, pense no improvável e conquiste o impossível.',
    'Acredite em milagres, mas não dependa deles.',
    'A maior barreira para o sucesso é o medo do fracasso.',
    'A juventude não é uma época da vida, é um estado de espírito.',
    'Siga os bons e aprenda com eles.',
    'Lamentar aquilo que não temos é desperdiçar aquilo que já possuímos.',
    'Sua visão se tornará clara apenas quando você puder olhar dentro de seu coração.',
    'Quem olha para fora sonha; quem olha para dentro acorda.',
    'Pare de procurar eternamente; a felicidade está bem ao seu lado.',
    'O futuro pertence àqueles que acreditam na beleza de seus sonhos.',
    'Você precisa fazer aquilo que pensa que não é capaz de fazer.',
    'Uma iniciativa mal-sucedida não significa o final de tudo. Sempre existe uma nova oportunidade.',
    'Os defeitos são mais fortes quando o amor é fraco.',
    'Muitas das grandes realizações do mundo foram feitas por homens cansados e desanimados que continuaram trabalhando.',
    'O insucesso é apenas uma oportunidade para recomeçar de novo com mais inteligência.',
    'Inspiração vem dos outros. Motivação vem de dentro de nós.',
  
  ];


  const TEMPO_BISCOITO = 6 * 60 * 60 * 1000; // 6 horas em milissegundos

 
  useEffect(() => {
    async function checarBiscoito() {
      const timestamp = await AsyncStorage.getItem('ultimoBiscoito');
      if (timestamp) {
        const ultimo = parseInt(timestamp);
        const agora = Date.now();
        if (agora - ultimo < TEMPO_BISCOITO) {
          setBotaoHabilitado(false);
          const horasRestantes = Math.ceil((TEMPO_BISCOITO - (agora - ultimo)) / (1000 * 60 * 60));
          Alert.alert('Biscoito bloqueado', `Você só poderá abrir outro biscoito em ${horasRestantes} hora(s).`);
        }
      }
    }
    checarBiscoito();
  }, []);


 async function quebraBiscoito() {
    if (!botaoHabilitado) return; // verifica se pode abrir

    const numeroAleatorio = Math.floor(Math.random() * frases.length);
    setTextoFrase(' "' + frases[numeroAleatorio] + '" ');
    setImg(require('../../src/biscoitoAberto.png'));

    setBotaoHabilitado(false); // desabilita o botão
    await AsyncStorage.setItem('ultimoBiscoito', Date.now().toString()); // salva horário
  }

  return (
    <View style={styles.container}>
      <Image source={img} style={styles.img} />
      <Text style={styles.textoFrase}>{textoFrase}</Text>

      <TouchableOpacity
        style={[styles.botao, { opacity: botaoHabilitado ? 1 : 0.5 }]}
        onPress={quebraBiscoito}
        disabled={!botaoHabilitado}
      >
        <View style={styles.btnArea}>
          <Text style={styles.btnTexto}>Quebrar Biscoito</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  img: {
    width: 250,
    height: 250,
  },
  textoFrase: {
    fontSize: 20,
    color: '#dd7b22',
    margin: 30,
    fontStyle: 'italic',
    textAlign: 'center'
  },
  botao: {
    width: 230,
    height: 50,
    borderWidth: 2,
    borderColor: '#dd7b22',
    borderRadius: 25
  },
  btnArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  btnTexto: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#dd7b22'
  }
});