# Capítulo 4: Perturbación Espectral Moderada e Invariancia Modular

## 4.1 Perturbación Espectral Simétrica
Sobre el espacio de Hilbert $\mathcal{H}_0 = L^2(J, dx)$ con $J = (0, \infty)$, definimos el operador de involución modular $S: \mathcal{H}_0 \to \mathcal{H}_0$ mediante $(S\varphi)(x) = \frac{1}{x} \varphi\left(\frac{1}{x}\right)$. 
Definimos un potencial real medible $V: J \to \mathbb{R}$ invariante bajo la involución $S$, es decir, $V\left(\frac{1}{x}\right) = V(x)$ casi en todas partes, tal que el operador de multiplicación $M_V \varphi(x) = V(x)\varphi(x)$ es simétrico y Kato-relativamente acotado con respecto al generador de dilataciones $D = \overline{D_0}$ con cota de Kato $a < 1$.

### Teorema 4.1 (Autoadjunticidad Espectral del Operador Perturbado)
Sea $H = D + M_V$ el operador suma definido sobre el dominio $\mathcal{D}(H) = \mathcal{D}(D) \subset \mathcal{H}_0$. Entonces $H$ es un operador autoadjunto sobre $\mathcal{H}_0$. Además, $H$ conmuta con la anti-involución unitaria $J_S = S \circ K$, donde $K$ es el operador de conjugación compleja $(K\varphi)(x) = \overline{\varphi(x)}$, garantizando que el espectro $\sigma(H) \subset \mathbb{R}$ es puramente real.

#### Demostración
Puesto que $D$ es autoadjunto por el Teorema 3.1 y $M_V$ es un operador simétrico que cumple $\|M_V \varphi\| \le a \|D \varphi\| + b \|\varphi\|$ para todo $\varphi \in \mathcal{D}(D)$ con constante de Kato $a < 1$ y $b > 0$, el Teorema de Kato-Rellich implica de forma inmediata que $H = D + M_V$ es autoadjunto en $\mathcal{D}(H) = \mathcal{D}(D)$ y fuertemente clausurable.

Para verificar la conmutatividad con $J_S$, consideremos $\varphi \in C_c^\infty(J)$. Aplicando $S$ a la acción de $D_0$:
$$(S D_0 \varphi)(x) = \frac{1}{x} \left[ i \left( y \frac{d\varphi}{dy}(y) + \frac{1}{2} \varphi(y) \right) \right]_{y = 1/x} = \frac{i}{x} \left( \frac{1}{x} \varphi'\left(\frac{1}{x}\right) + \frac{1}{2} \varphi\left(\frac{1}{x}\right) \right).$$
Por otro lado, diferenciando $(S\varphi)(x) = \frac{1}{x}\varphi\left(\frac{1}{x}\right)$ y aplicando $D_0$:
$$(D_0 S \varphi)(x) = i \left( x \frac{d}{dx}\left[\frac{1}{x}\varphi\left(\frac{1}{x}\right)\right] + \frac{1}{2}\frac{1}{x}\varphi\left(\frac{1}{x}\right) \right) = -i \left( \frac{1}{x^2}\varphi'\left(\frac{1}{x}\right) + \frac{1}{2x}\varphi\left(\frac{1}{x}\right) \right) = -(S D_0 \varphi)(x).$$
Por tanto, $S D_0 = - D_0 S$. La conjugación compleja $K$ satisface $K D_0 = - D_0 K$ por el factor imaginario $i$. Componiendo ambas operaciones se obtiene:
$$J_S D_0 \varphi = (S K) D_0 \varphi = S (-D_0 K \varphi) = D_0 (S K \varphi) = D_0 J_S \varphi.$$
Asimismo, como $V(x) \in \mathbb{R}$ y $V(1/x) = V(x)$, se verifica $J_S M_V = M_V J_S$. Por densidad del dominio $\mathcal{D}(D)$, se concluye que $J_S H = H J_S$, asegurando la invariancia espectral sobre $\mathbb{R}$. ◼