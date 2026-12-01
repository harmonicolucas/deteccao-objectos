# Algoritmo

1. A grelha guarda um inteiro por celula. Zero e fundo. Cada cor e um objecto.
2. `componentes.js` percorre a grelha e faz uma busca em profundidade de 4 vizinhos. So junta celulas da mesma cor que se tocam pelo lado, nao pela diagonal.
3. De cada grupo saem a caixa (minimo e maximo em x e y) e o numero de celulas.
4. O classificador olha para o preenchimento `celulas / (largura * altura)` e para a razao largura/altura.

| Rotulo | Regra |
| --- | --- |
| quadrado | preenchimento >= 0,9 e razao entre 0,8 e 1,25 |
| rectangulo | preenchimento >= 0,9 e razao fora desse intervalo |
| circulo | preenchimento entre 0,55 e 0,9 e razao quase quadrada |
| outro | o resto |

Um circulo desenhado dentro da sua caixa ocupa cerca de 0,78 da area. Por isso fica abaixo de 0,9 e acima de 0,55.

Cores diferentes que se tocam nao se fundem. A mesma cor partida por uma celula vazia conta como dois objectos.
